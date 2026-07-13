import { Module } from '@nestjs/common';
import { SurveyFreezeController } from './survey-freeze.controller';
import { SurveyFreezeRepository } from './survey-freeze.repository';
import { SurveyFreezeService } from './survey-freeze.service';
import { SURVEY_FREEZE_PORT } from './survey-freeze.port';
import { persistenceMode } from '../persistence.config';

@Module({
  controllers: [SurveyFreezeController],
  providers: [
    SurveyFreezeRepository,
    SurveyFreezeService,
    {
      provide: SURVEY_FREEZE_PORT,
      inject: [SurveyFreezeRepository],
      useFactory: (memoryRepository: SurveyFreezeRepository) => {
        if (persistenceMode() === 'postgres') {
          throw new Error(
            'POSTGRES_PROVIDER_NOT_READY: refusing to use memory repository',
          );
        }
        return memoryRepository;
      },
    },
  ],
})
export class SurveyFreezeModule {}
