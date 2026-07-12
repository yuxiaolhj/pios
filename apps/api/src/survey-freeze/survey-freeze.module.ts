import { Module } from '@nestjs/common';
import { SurveyFreezeController } from './survey-freeze.controller';
import { SurveyFreezeRepository } from './survey-freeze.repository';
import { SurveyFreezeService } from './survey-freeze.service';
import { SURVEY_FREEZE_PORT } from './survey-freeze.port';

@Module({
  controllers: [SurveyFreezeController],
  providers: [
    SurveyFreezeRepository,
    SurveyFreezeService,
    { provide: SURVEY_FREEZE_PORT, useExisting: SurveyFreezeRepository },
  ],
})
export class SurveyFreezeModule {}
