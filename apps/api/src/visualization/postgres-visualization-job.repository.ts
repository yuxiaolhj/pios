import { Pool } from 'pg';
import type { VisualizationJobState } from './visualization-job';
import { transitionVisualizationJob } from './visualization-job';

export type VisualizationJobRecord = {
  id: string;
  workspaceId: string;
  projectId: string;
  status: VisualizationJobState;
  inputProvenance: Record<string, unknown>;
  parameters: Record<string, unknown>;
  provider?: string;
  providerModel?: string;
  providerRequestId?: string;
  derivedAssetUri?: string;
  confidence?: number;
  qualityGates: unknown[];
  failure?: Record<string, unknown>;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateVisualizationJobInput = {
  workspaceId: string;
  projectId: string;
  inputProvenance: Record<string, unknown>;
  parameters?: Record<string, unknown>;
  createdBy: string;
};

type Queryable = Pick<Pool, 'query'>;

export class PostgresVisualizationJobRepository {
  constructor(private readonly pool: Queryable) {}

  async create(input: CreateVisualizationJobInput): Promise<VisualizationJobRecord> {
    const result = await this.pool.query<VisualizationJobRecord>(
      `INSERT INTO visualization_jobs
        (workspace_id, project_id, input_provenance, parameters, created_by)
       VALUES ($1, $2, $3::jsonb, $4::jsonb, $5)
       RETURNING id, workspace_id AS "workspaceId", project_id AS "projectId",
         status, input_provenance AS "inputProvenance",
         parameters, provider, provider_model AS "providerModel",
         provider_request_id AS "providerRequestId",
         derived_asset_uri AS "derivedAssetUri", confidence,
         quality_gates AS "qualityGates", failure,
         created_by AS "createdBy", created_at AS "createdAt",
         updated_at AS "updatedAt"`,
      [
        input.workspaceId,
        input.projectId,
        JSON.stringify(input.inputProvenance),
        JSON.stringify(input.parameters ?? {}),
        input.createdBy,
      ],
    );
    return result.rows[0];
  }

  async getById(input: {
    workspaceId: string;
    projectId: string;
    jobId: string;
  }): Promise<VisualizationJobRecord | null> {
    const result = await this.pool.query<VisualizationJobRecord>(
      `SELECT id, workspace_id AS "workspaceId", project_id AS "projectId",
        status, input_provenance AS "inputProvenance",
        parameters, provider, provider_model AS "providerModel",
        provider_request_id AS "providerRequestId",
        derived_asset_uri AS "derivedAssetUri", confidence,
        quality_gates AS "qualityGates", failure,
        created_by AS "createdBy", created_at AS "createdAt",
        updated_at AS "updatedAt"
       FROM visualization_jobs
       WHERE id = $1 AND workspace_id = $2 AND project_id = $3`,
      [input.jobId, input.workspaceId, input.projectId],
    );
    return result.rows[0] ?? null;
  }

  async transition(
    job: VisualizationJobRecord,
    next: VisualizationJobState,
  ): Promise<VisualizationJobRecord> {
    transitionVisualizationJob(job.status, next);
    const result = await this.pool.query<VisualizationJobRecord>(
      `UPDATE visualization_jobs
       SET status = $1, updated_at = now()
       WHERE id = $2 AND workspace_id = $3 AND project_id = $4
       RETURNING id, workspace_id AS "workspaceId", project_id AS "projectId",
         status, input_provenance AS "inputProvenance",
         parameters, provider, provider_model AS "providerModel",
         provider_request_id AS "providerRequestId",
         derived_asset_uri AS "derivedAssetUri", confidence,
         quality_gates AS "qualityGates", failure,
         created_by AS "createdBy", created_at AS "createdAt",
         updated_at AS "updatedAt"`,
      [next, job.id, job.workspaceId, job.projectId],
    );
    if (result.rowCount !== 1) throw new Error('VISUALIZATION_JOB_NOT_FOUND');
    return result.rows[0];
  }
}
