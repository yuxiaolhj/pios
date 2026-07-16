import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { randomUUID } from 'node:crypto';
import { validatePackageSnapshot } from './package-validation';
import type { SurveyFreezePort } from './survey-freeze.port';
import { FreezeRecord, PackageVersion, SurveyActivity, Visit } from './survey-freeze.types';

@Injectable()
export class PostgresSurveyFreezeRepository implements SurveyFreezePort, OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });
  async onModuleDestroy() { await this.pool.end(); }

  async createActivity(input: { projectId: string; purpose: string; ownerId: string; actorId?: string }): Promise<SurveyActivity> {
    const actorId = input.actorId ?? (() => { throw new Error('IDENTITY_CONTEXT_REQUIRED'); })();
    const result = await this.pool.query<SurveyActivity>(
      'INSERT INTO survey_activities (id, project_id, purpose, owner_id, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING id, project_id AS "projectId", purpose, status, owner_id AS "ownerId"',
      [randomUUID(), input.projectId, input.purpose, input.ownerId, actorId],
    );
    return result.rows[0];
  }

  async createVisit(input: { surveyActivityId: string; recorderId: string; occurredAt: string; notes?: string; actorId?: string }): Promise<Visit> {
    const actorId = input.actorId ?? (() => { throw new Error('IDENTITY_CONTEXT_REQUIRED'); })();
    const result = await this.pool.query<Visit>(
      'INSERT INTO visits (survey_activity_id, recorder_id, occurred_at, notes, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING id, survey_activity_id AS "surveyActivityId", recorder_id AS "recorderId", occurred_at AS "occurredAt", notes',
      [input.surveyActivityId, input.recorderId, input.occurredAt, input.notes ?? null, actorId],
    );
    return result.rows[0];
  }

  async createPackageVersion(input: { packageId: string; manifestHash: string; sourceSnapshot: Record<string, unknown>; actorId?: string }): Promise<PackageVersion> {
    const actorId = input.actorId ?? (() => { throw new Error('IDENTITY_CONTEXT_REQUIRED'); })();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT id FROM packages WHERE id = $1 FOR UPDATE', [input.packageId]);
      const result = await client.query<{ versionNumber: number }>('SELECT COALESCE(MAX(version_number), 0) + 1 AS "versionNumber" FROM package_versions WHERE package_id = $1', [input.packageId]);
      const versionNumber = Number(result.rows[0].versionNumber);
      const version = await client.query<PackageVersion>(
        'INSERT INTO package_versions (package_id, version_number, manifest_hash, source_snapshot, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING id, package_id AS "packageId", version_number AS "versionNumber", status, manifest_hash AS "manifestHash", source_snapshot AS "sourceSnapshot"',
        [input.packageId, versionNumber, input.manifestHash, input.sourceSnapshot, actorId],
      );
      await client.query('COMMIT');
      return version.rows[0];
    } catch (error) { await client.query('ROLLBACK'); throw error; }
    finally { client.release(); }
  }

  async submitPackageVersion(id: string): Promise<PackageVersion> {
    const result = await this.pool.query<PackageVersion>(
      'UPDATE package_versions SET status = $1, submitted_at = now() WHERE id = $2 AND status = $3 RETURNING id, package_id AS "packageId", version_number AS "versionNumber", status, manifest_hash AS "manifestHash", source_snapshot AS "sourceSnapshot"',
      ['review', id, 'draft'],
    );
    if (result.rowCount !== 1) throw new Error('INVALID_PACKAGE_VERSION_STATE');
    return result.rows[0];
  }

  async approvePackageVersion(id: string): Promise<PackageVersion> {
    const current = await this.pool.query<{ status: string; sourceSnapshot: Record<string, unknown> }>(
      'SELECT status, source_snapshot AS "sourceSnapshot" FROM package_versions WHERE id = $1', [id],
    );
    if (current.rowCount !== 1) throw new Error('PACKAGE_VERSION_NOT_FOUND');
    if (current.rows[0].status !== 'review') throw new Error('INVALID_PACKAGE_VERSION_STATE');
    const validation = validatePackageSnapshot(current.rows[0].sourceSnapshot);
    if (!validation.valid) throw new Error(validation.findings[0].code);
    const result = await this.pool.query<PackageVersion>(
      'UPDATE package_versions SET status = $1, approved_at = now() WHERE id = $2 AND status = $3 RETURNING id, package_id AS "packageId", version_number AS "versionNumber", status, manifest_hash AS "manifestHash", source_snapshot AS "sourceSnapshot"',
      ['approved', id, 'review'],
    );
    if (result.rowCount !== 1) throw new Error('INVALID_PACKAGE_VERSION_STATE');
    return result.rows[0];
  }

  async freezePackageVersion(id: string, actorId: string, reason: string): Promise<FreezeRecord> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const version = await client.query<{ status: string }>('SELECT status FROM package_versions WHERE id = $1 FOR UPDATE', [id]);
      if (version.rowCount !== 1 || version.rows[0].status !== 'approved') throw new Error('PACKAGE_VERSION_NOT_APPROVED');
      const existing = await client.query<FreezeRecord>('SELECT id, package_version_id AS "packageVersionId", actor_id AS "actorId", reason, frozen_at AS "frozenAt" FROM freezes WHERE package_version_id = $1', [id]);
      if (existing.rowCount === 1) { await client.query('COMMIT'); return existing.rows[0]; }
      await client.query('UPDATE package_versions SET status = $1, frozen_at = now(), frozen_by = $2 WHERE id = $3', ['frozen', actorId, id]);
      const created = await client.query<FreezeRecord>('INSERT INTO freezes (id, package_version_id, actor_id, reason) VALUES ($1, $2, $3, $4) RETURNING id, package_version_id AS "packageVersionId", actor_id AS "actorId", reason, frozen_at AS "frozenAt"', [randomUUID(), id, actorId, reason]);
      await client.query('COMMIT');
      return created.rows[0];
    } catch (error) { await client.query('ROLLBACK'); throw error; }
    finally { client.release(); }
  }
}
