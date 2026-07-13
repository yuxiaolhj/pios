import { Module } from '@nestjs/common';
import {
  assertPostgresConfiguration,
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
import {
  PostgresDesignHandoffApplicationAdapter,
  PostgresDesignHandoffApplicationAdapter,
} from './postgres-design-handoff-application.adapter';
import { PostgresDesignHandoffRepository } from './postgres-design-handoff.repository';

export const DESIGN_HANDOFF_PROVIDER_MODE = Symbol('DESIGN_HANDOFF_PROVIDER_MODE');

export function resolveDesignHandoffProviderMode(): DesignHandoffProviderMode {
  return selectDesignHandoffProvider().mode;
}

@Module({
  controllers: [DesignHandoffController],
  providers: [
    DesignHandoffStore,
    {
      provide: DESIGN_HANDOFF_APPLICATION_PORT,
      useFactory: (
        store: DesignHandoffStore,
      ) => {
        const selection = selectDesignHandoffProvider();
        if (selection.postgresEnabled) {
          return new PostgresDesignHandoffApplicationAdapter(
            new PostgresDesignHandoffRepository(),
          );
        }
        return new MemoryDesignHandoffApplicationAdapter(store);
      },
      inject: [DesignHandoffStore],
    },
    DesignHandoffService,
    {
      provide: DESIGN_HANDOFF_PROVIDER_MODE,
      useFactory: resolveDesignHandoffProviderMode,
    },
  ],
})
export class DesignHandoffModule {}
