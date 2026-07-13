import { Module } from '@nestjs/common';
import {
  assertPostgresConfiguration,
  designHandoffProviderMode,
  DesignHandoffProviderMode,
} from '../persistence.config';
import {
  DESIGN_HANDOFF_ASYNC_APPLICATION_PORT,
  PostgresDesignHandoffApplicationAdapter,
} from './postgres-design-handoff-application.adapter';
import { DESIGN_HANDOFF_PORT } from './design-handoff.port';
import { PostgresDesignHandoffRepository } from './postgres-design-handoff.repository';

export const DESIGN_HANDOFF_POSTGRES_GATE = Symbol(
  'DESIGN_HANDOFF_POSTGRES_GATE',
);

export function resolvePostgresDesignHandoffGate(): DesignHandoffProviderMode {
  const mode = designHandoffProviderMode();
  if (mode !== 'postgres') {
    throw new Error('DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE');
  }
  assertPostgresConfiguration();
  return mode;
}

@Module({
  providers: [
    {
      provide: DESIGN_HANDOFF_POSTGRES_GATE,
      useFactory: resolvePostgresDesignHandoffGate,
    },
    {
      provide: PostgresDesignHandoffRepository,
      useFactory: (_gate: DesignHandoffProviderMode) =>
        new PostgresDesignHandoffRepository(),
      inject: [DESIGN_HANDOFF_POSTGRES_GATE],
    },
    {
      provide: DESIGN_HANDOFF_PORT,
      useExisting: PostgresDesignHandoffRepository,
    },
    {
      provide: DESIGN_HANDOFF_ASYNC_APPLICATION_PORT,
      useClass: PostgresDesignHandoffApplicationAdapter,
    },
  ],
  exports: [DESIGN_HANDOFF_ASYNC_APPLICATION_PORT],
})
export class PostgresDesignHandoffModule {}
