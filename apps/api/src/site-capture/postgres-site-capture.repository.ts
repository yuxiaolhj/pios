import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PostgresSiteCaptureRepository implements OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });

  async onModuleDestroy() {
    await this.pool.end();
  }

  async addMeasurement(input: {
    visitId: string;
    targetRef: string;
    value: number;
    unit: string;
    method: string;
    confidence: string;
    actorId: string;
  }) {
    const result = await this.pool.query(
      'INSERT INTO visit_measurements (visit_id, target_ref, value, unit, method, confidence, created_by) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, visit_id AS "visitId", target_ref AS "targetRef", value, unit, method, confidence',
      [input.visitId, input.targetRef, input.value, input.unit, input.method, input.confidence, input.actorId],
    );
    return result.rows[0];
  }
}
