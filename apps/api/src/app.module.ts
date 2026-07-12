import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { SurveyFreezeModule } from './survey-freeze/survey-freeze.module';

@Module({
  imports: [SurveyFreezeModule],
  controllers: [HealthController],
})
export class AppModule {}
