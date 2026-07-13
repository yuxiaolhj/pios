import { Module } from '@nestjs/common';
import { designHandoffProviderMode, DesignHandoffProviderMode } from '../survey-freeze/persistence.config';
import { DesignHandoffController } from './design-handoff.controller';
import {
  DESIGN_HANDOFF_APPLICATION_PORT,
  DesignHandoffService,
} from './design-handoff.service';
import { DesignHandoffStore } from './design-handoff.store';

export const DESIGN_HANDOFF_PROVIDER_MODE = Symbol('DESIGN_HANDOFF_PROVIDER_MODE');

export function resolveDesignHandoffProviderMode(): DesignHandoffProviderMode {
  const mode = designHandoffProviderMode();
  if (mode === 'postgres') {
    throw new Error('DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY');
  }
  return mode;
}

@Module({
  controllers: [DesignHandoffController],
  providers: [
    DesignHandoffStore,
    {
      provide: DESIGN_HANDOFF_APPLICATION_PORT,
      useExisting: DesignHandoffStore,
    },
    DesignHandoffService,
    {
      provide: DESIGN_HANDOFF_PROVIDER_MODE,
      useFactory: resolveDesignHandoffProviderMode,
    },
  ],
})
export class DesignHandoffModule {}
