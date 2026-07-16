import type { CreateVisualizationJobInput, VisualizationJobRecord } from './postgres-visualization-job.repository';
import type { VisualizationJobRepository } from './visualization-job.service';

export class MemoryVisualizationJobRepository implements VisualizationJobRepository {
  private readonly records = new Map<string, VisualizationJobRecord>();

  async create(input: CreateVisualizationJobInput): Promise<VisualizationJobRecord> {
    const now = new Date().toISOString();
    const record: VisualizationJobRecord = {
      id: crypto.randomUUID(),
      workspaceId: input.workspaceId,
      projectId: input.projectId,
      status: 'draft',
      inputProvenance: input.inputProvenance,
      parameters: input.parameters ?? {},
      qualityGates: [],
      createdBy: input.createdBy,
      createdAt: now,
      updatedAt: now,
    };
    this.records.set(record.id, record);
    return record;
  }

  async getById(input: { workspaceId: string; projectId: string; jobId: string }) {
    const record = this.records.get(input.jobId);
    if (!record || record.workspaceId !== input.workspaceId || record.projectId !== input.projectId) {
      return null;
    }
    return record;
  }
}
