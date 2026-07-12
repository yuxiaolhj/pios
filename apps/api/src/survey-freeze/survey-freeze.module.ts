import { Module } from '@nestjs/common';
import { SurveyFreezeController } from './survey-freeze.controller';
import { SurveyFreezeRepository } from './survey-freeze.repository';
import { SurveyFreezeService } from './survey-freeze.service';

@Module({
  controllers: [SurveyFreezeController],
  providers: [SurveyFreezeRepository, SurveyFreezeService],
})
export class SurveyFreezeModule {}
