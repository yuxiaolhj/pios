import { Module } from '@nestjs/common';
import { DatabaseHealthService } from './database-health.service';
import { HealthController } from './health.controller';
import { DesignHandoffModule } from './design-handoff/design-handoff.module';
import { SiteCaptureModule } from './site-capture/site-capture.module';
import { StorageModule } from './storage/storage.module';
import { SurveyFreezeModule } from './survey-freeze/survey-freeze.module';
import { VisualizationModule } from './visualization/visualization.module';

@Module({
  imports: [SurveyFreezeModule, SiteCaptureModule, StorageModule, DesignHandoffModule, VisualizationModule],
  controllers: [HealthController],
  providers: [DatabaseHealthService],
})
export class AppModule {}
