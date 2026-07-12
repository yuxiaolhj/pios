import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { persistenceMode } from './persistence.config';

@Injectable()
export class DatabaseHealthService implements OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });

  async check(): Promise<boolean> {
    if (persistenceMode() !== 'postgres') return true;
    const result = await this.pool.query('SELECT 1 AS ok');
    return result.rows[0]?.ok === 1;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
