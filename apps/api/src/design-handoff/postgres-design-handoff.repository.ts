import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { DesignBrief, DesignPackage } from './design-handoff.types';
import { DesignHandoffPort } from './design-handoff.port';

@Injectable()
export class PostgresDesignHandoffRepository implements DesignHandoffPort, OnModuleDestroy {
  private readonly pool = new Pool({ connectionString: process.env.DATABASE_URL });

  async onModuleDestroy() {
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
}
