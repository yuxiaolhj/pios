import { Module } from '@nestjs/common';
import { SurveyFreezeController } from './survey-freeze.controller';
import { SurveyFreezeRepository } from './survey-freeze.repository';
import { PostgresSurveyFreezeRepository } from './postgres-survey-freeze.repository';
import { SurveyFreezeService } from './survey-freeze.service';
import { SURVEY_FREEZE_PORT, SurveyFreezePort } from './survey-freeze.port';
import { persistenceMode } from '../persistence.config';

@Module({
  controllers: [SurveyFreezeController],
  providers: [
    SurveyFreezeRepository,
    PostgresSurveyFreezeRepository,
    SurveyFreezeService,
    {
      provide: SURVEY_FREEZE_PORT,
      inject: [SurveyFreezeRepository, PostgresSurveyFreezeRepository],
      useFactory: (memory: SurveyFreezeRepository, postgres: PostgresSurveyFreezeRepository): SurveyFreezePort =>
        persistenceMode() === 'postgres' ? postgres : memory,
    },
  ],
})
export class SurveyFreezeModule {}