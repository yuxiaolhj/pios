import { Module } from '@nestjs/common';
import { persistenceMode } from '../persistence.config';
import { VisualizationJobController } from './visualization-job.controller';
import { MemoryVisualizationJobRepository } from './memory-visualization-job.repository';
import { PostgresVisualizationJobRepository } from './postgres-visualization-job.repository';
import { VISUALIZATION_JOB_REPOSITORY, VisualizationJobService } from './visualization-job.service';

@Module({
  controllers: [VisualizationJobController],
  providers: [
    VisualizationJobService,
    {
      provide: VISUALIZATION_JOB_REPOSITORY,
      useFactory: () =>
        persistenceMode() === 'postgres'
          ? new PostgresVisualizationJobRepository(new (require('pg').Pool)({ connectionString: process.env.DATABASE_URL }))
          : new MemoryVisualizationJobRepository(),
    },
  ],
})
export class VisualizationModule {}
