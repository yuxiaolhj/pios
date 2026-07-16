import { Inject, Injectable } from '@nestjs/common';
import type { CreateVisualizationJobInput, VisualizationJobRecord } from './postgres-visualization-job.repository';

export const VISUALIZATION_JOB_REPOSITORY = Symbol('VISUALIZATION_JOB_REPOSITORY');

export interface VisualizationJobRepository {
  create(input: CreateVisualizationJobInput): Promise<VisualizationJobRecord>;
  getById(input: { workspaceId: string; projectId: string; jobId: string }): Promise<VisualizationJobRecord | null>;
}

@Injectable()
export class VisualizationJobService {
  constructor(
    @Inject(VISUALIZATION_JOB_REPOSITORY)
    private readonly repository: VisualizationJobRepository,
  ) {}

  create(input: CreateVisualizationJobInput) {
    return this.repository.create(input);
  }

  getById(input: { workspaceId: string; projectId: string; jobId: string }) {
    return this.repository.getById(input);
  }
}
