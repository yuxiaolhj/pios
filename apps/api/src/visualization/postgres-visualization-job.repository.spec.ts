import { PostgresVisualizationJobRepository } from './postgres-visualization-job.repository';
import type { VisualizationJobRecord } from './postgres-visualization-job.repository';

const record: VisualizationJobRecord = {
  id: 'job-1',
  workspaceId: 'workspace-1',
  projectId: 'project-1',
  status: 'draft',
  inputProvenance: { approvedDesignVersionId: 'design-v1' },
  parameters: {},
  qualityGates: [],
  createdBy: 'actor-1',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('PostgresVisualizationJobRepository', () => {
  it('creates a draft job with versioned provenance', async () => {
    const pool = { query: jest.fn().mockResolvedValue({ rows: [record], rowCount: 1 }) };
    const repository = new PostgresVisualizationJobRepository(pool);
    await expect(repository.create({
      workspaceId: 'workspace-1',
      projectId: 'project-1',
      inputProvenance: { approvedDesignVersionId: 'design-v1' },
      createdBy: 'actor-1',
    })).resolves.toEqual(record);
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO visualization_jobs'),
      expect.arrayContaining(['workspace-1', 'project-1', 'actor-1']),
    );
  });

  it('reads only a job within the authorized workspace and project', async () => {
    const pool = { query: jest.fn().mockResolvedValue({ rows: [record], rowCount: 1 }) };
    const repository = new PostgresVisualizationJobRepository(pool);
    await expect(repository.getById({
      workspaceId: 'workspace-1',
      projectId: 'project-1',
      jobId: 'job-1',
    })).resolves.toEqual(record);
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('WHERE id = $1 AND workspace_id = $2 AND project_id = $3'),
      ['job-1', 'workspace-1', 'project-1'],
    );
  });

  it('uses the domain state machine before updating PostgreSQL', async () => {
    const updated = { ...record, status: 'queued' as const };
    const pool = { query: jest.fn().mockResolvedValue({ rows: [updated], rowCount: 1 }) };
    const repository = new PostgresVisualizationJobRepository(pool);
    await expect(repository.transition(record, 'queued')).resolves.toEqual(updated);
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE visualization_jobs'),
      ['queued', 'job-1', 'workspace-1', 'project-1'],
    );
    await expect(repository.transition(record, 'approved')).rejects.toThrow(
      'INVALID_VISUALIZATION_JOB_TRANSITION:draft->approved',
    );
  });
});
