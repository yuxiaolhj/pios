import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PostgresAssetRepository implements OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });

  async onModuleDestroy() {
    await this.pool.end();
  }

  async registerVersion(input: {
    assetId: string;
    workspaceId: string;
    assetClass: string;
    assetVersionId: string;
    storageKey: string;
    contentHash?: string;
    mimeType: string;
    byteSize?: number;
    actorId: string;
  }) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        'INSERT INTO digital_assets (id, workspace_id, asset_class, created_by) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING',
        [input.assetId, input.workspaceId, input.assetClass, input.actorId],
      );
      const existing = await client.query(
        'SELECT COALESCE(MAX(version_number), 0) + 1 AS next_version FROM asset_versions WHERE asset_id = $1 FOR UPDATE',
        [input.assetId],
      );
      const versionNumber = Number(existing.rows[0].next_version);
      const result = await client.query(
        'INSERT INTO asset_versions (id, asset_id, version_number, storage_key, content_hash, mime_type, byte_size, created_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, asset_id, version_number, storage_key, content_hash, mime_type, byte_size',
        [input.assetVersionId, input.assetId, versionNumber, input.storageKey, input.contentHash ?? null, input.mimeType, input.byteSize ?? null, input.actorId],
      );
      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async attachToVisit(visitId: string, assetVersionId: string) {
    await this.pool.query(
      'INSERT INTO visit_assets (visit_id, asset_version_id, role) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
      [visitId, assetVersionId, 'site_photo'],
    );
  }
}
