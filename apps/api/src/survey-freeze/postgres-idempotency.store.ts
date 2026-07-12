import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { IdempotencyRecord } from './idempotency.types';

@Injectable()
export class PostgresIdempotencyStore implements OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });

  async onModuleDestroy() {
    await this.pool.end();
  }

  async find(record: Pick<IdempotencyRecord, 'workspaceId' | 'actorId' | 'key'>) {
    const result = await this.pool.query<IdempotencyRecord>(
      'SELECT workspace_id AS "workspaceId", actor_id AS "actorId", idempotency_key AS "key", request_hash AS "requestHash", command_name AS "commandName", response_status AS "responseStatus", response_body AS "responseBody" FROM idempotency_keys WHERE workspace_id = $1 AND actor_id = $2 AND idempotency_key = $3',
      [record.workspaceId, record.actorId, record.key],
    );
    return result.rows[0] ?? null;
  }

  async save(record: IdempotencyRecord) {
    await this.pool.query(
      'INSERT INTO idempotency_keys (workspace_id, actor_id, idempotency_key, request_hash, command_name, response_status, response_body) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [record.workspaceId, record.actorId, record.key, record.requestHash, record.commandName, record.responseStatus, record.responseBody],
    );
  }
}
