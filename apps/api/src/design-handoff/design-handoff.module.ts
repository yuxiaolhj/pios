import { Module } from '@nestjs/common';
import {
  designHandoffProviderMode,
  DesignHandoffProviderMode,
} from '../persistence.config';
import { DesignHandoffController } from './design-handoff.controller';
import {
  DESIGN_HANDOFF_APPLICATION_PORT,
  DesignHandoffService,
} from './design-handoff.service';
import { MemoryDesignHandoffApplicationAdapter } from './memory-design-handoff-application.adapter';
import { DesignHandoffStore } from './design-handoff.store';
import { selectDesignHandoffProvider } from './design-handoff-provider.selector';

export const DESIGN_HANDOFF_PROVIDER_MODE = Symbol('DESIGN_HANDOFF_PROVIDER_MODE');

export function resolveDesignHandoffProviderMode(): DesignHandoffProviderMode {
  const selection = selectDesignHandoffProvider();
  if (selection.postgresEnabled) {
    throw new Error('DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY');
  }
  return selection.mode;
}

@Module({
  controllers: [DesignHandoffController],
  providers: [
    DesignHandoffStore,
    MemoryDesignHandoffApplicationAdapter,
    {
      provide: DESIGN_HANDOFF_APPLICATION_PORT,
      useExisting: MemoryDesignHandoffApplicationAdapter,
    },
    DesignHandoffService,
    {
      provide: DESIGN_HANDOFF_PROVIDER_MODE,
      useFactory: resolveDesignHandoffProviderMode,
    },
  ],
})
export class DesignHandoffModule {}
