import { Module } from '@nestjs/common';
import { DatabaseHealthService } from './database-health.service';
import { HealthController } from './health.controller';
import { SurveyFreezeModule } from './survey-freeze/survey-freeze.module';

@Module({
  imports: [SurveyFreezeModule],
  controllers: [HealthController],
  providers: [DatabaseHealthService],
})
export class AppModule {}
