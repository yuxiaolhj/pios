import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { DesignBrief, DesignPackage } from './design-handoff.types';
import { DesignHandoffPort } from './design-handoff.port';

@Injectable()
export class PostgresDesignHandoffRepository implements DesignHandoffPort, OnModuleDestroy {
  private closed = false;

  constructor(private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL })) {}

  async onModuleDestroy() {
    if (this.closed) return;
    this.closed = true;
    await this.pool.end();
  }

  async createPackage(input: {
    workspaceId: string;
    projectId: string;
    sourceVersionIds: string[];
    intendedDesignerId: string;
    scope: string;
    protectedContent?: unknown;
    actorId: string;
  }): Promise<DesignPackage> {
    const sourceVersions = await this.pool.query<{ count: number }>(
      `SELECT COUNT(*)::int AS count
       FROM package_versions pv
       INNER JOIN packages pkg ON pkg.id = pv.package_id
       INNER JOIN projects prj ON prj.id = pkg.project_id
       WHERE pv.id = ANY($1::uuid[])
         AND pv.status = 'frozen'
         AND pkg.project_id = $2
         AND prj.workspace_id = $3`,
      [input.sourceVersionIds, input.projectId, input.workspaceId],
    );
    if (Number(sourceVersions.rows[0]?.count ?? 0) !== input.sourceVersionIds.length) {
      throw new Error('DESIGN_SOURCE_VERSION_NOT_FROZEN_OR_OUT_OF_SCOPE');
    }

    const result = await this.pool.query<DesignPackage>(
      'INSERT INTO design_packages (workspace_id, project_id, source_version_ids, intended_designer_id, scope, protected_content, created_by) VALUES ($1, $2, $3::jsonb, $4, $5, $6::jsonb, $7) RETURNING id, workspace_id AS "workspaceId", project_id AS "projectId", source_version_ids AS "sourceVersionIds", intended_designer_id AS "intendedDesignerId", scope, protected_content AS "protectedContent", status, created_at AS "createdAt", created_by AS "createdBy"',
      [
        input.workspaceId,
        input.projectId,
        JSON.stringify(input.sourceVersionIds),
        input.intendedDesignerId,
        input.scope,
        input.protectedContent == null ? null : JSON.stringify(input.protectedContent),
        input.actorId,
      ],
    );
    return result.rows[0];
  }

  async createBrief(input: {
    packageId: string;
    sourceVersionIds: string[];
    originalContent: unknown;
    derivedSummary: string;
    openQuestions?: string[];
    actorId: string;
  }): Promise<DesignBrief> {
    const result = await this.pool.query<DesignBrief>(
      'INSERT INTO design_briefs (design_package_id, source_version_ids, original_content, derived_summary, open_questions, created_by) VALUES ($1, $2::jsonb, $3::jsonb, $4, $5::jsonb, $6) RETURNING id, design_package_id AS "designPackageId", source_version_ids AS "sourceVersionIds", original_content AS "originalContent", derived_summary AS "derivedSummary", open_questions AS "openQuestions", ai_generated AS "aiGenerated", status, created_at AS "createdAt", created_by AS "createdBy"',
      [
        input.packageId,
        JSON.stringify(input.sourceVersionIds),
        JSON.stringify(input.originalContent),
        input.derivedSummary,
        JSON.stringify(input.openQuestions ?? []),
        input.actorId,
      ],
    );
    return result.rows[0];
  }

  async getPackage(input: {
    workspaceId: string;
    projectId: string;
    packageId: string;
  }): Promise<DesignPackage | null> {
    const result = await this.pool.query<DesignPackage>(
      'SELECT id, workspace_id AS "workspaceId", project_id AS "projectId", source_version_ids AS "sourceVersionIds", intended_designer_id AS "intendedDesignerId", scope, protected_content AS "protectedContent", status, created_at AS "createdAt", created_by AS "createdBy" FROM design_packages WHERE id = $1 AND workspace_id = $2 AND project_id = $3',
      [input.packageId, input.workspaceId, input.projectId],
    );
    return result.rows[0] ?? null;
  }

  async getPackageForWorkspace(input: {
    workspaceId: string;
    packageId: string;
  }): Promise<DesignPackage | null> {
    const result = await this.pool.query<DesignPackage>(
      'SELECT id, workspace_id AS "workspaceId", project_id AS "projectId", source_version_ids AS "sourceVersionIds", intended_designer_id AS "intendedDesignerId", scope, protected_content AS "protectedContent", status, created_at AS "createdAt", created_by AS "createdBy" FROM design_packages WHERE id = $1 AND workspace_id = $2',
      [input.packageId, input.workspaceId],
    );
    return result.rows[0] ?? null;
  }

  async listBriefs(input: {
    workspaceId: string;
    projectId: string;
    packageId: string;
  }): Promise<DesignBrief[]> {
    const result = await this.pool.query<DesignBrief>(
      'SELECT b.id, b.design_package_id AS "designPackageId", b.source_version_ids AS "sourceVersionIds", b.original_content AS "originalContent", b.derived_summary AS "derivedSummary", b.open_questions AS "openQuestions", b.ai_generated AS "aiGenerated", b.status, b.created_at AS "createdAt", b.created_by AS "createdBy" FROM design_briefs b INNER JOIN design_packages p ON p.id = b.design_package_id WHERE b.design_package_id = $1 AND p.workspace_id = $2 AND p.project_id = $3 ORDER BY b.created_at ASC',
      [input.packageId, input.workspaceId, input.projectId],
    );
    return result.rows;
  }
}
