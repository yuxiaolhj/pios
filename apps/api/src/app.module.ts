import { Module } from '@nestjs/common';
import { DatabaseHealthService } from './database-health.service';
import { HealthController } from './health.controller';
import { SiteCaptureModule } from './site-capture/site-capture.module';
import { StorageModule } from './storage/storage.module';
import { SurveyFreezeModule } from './survey-freeze/survey-freeze.module';

@Module({
  imports: [SurveyFreezeModule, SiteCaptureModule, StorageModule],
  controllers: [HealthController],
  providers: [DatabaseHealthService],
})
export class AppModule {}
