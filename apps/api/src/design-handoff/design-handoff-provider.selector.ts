import {
  assertPostgresConfiguration,
  designHandoffProviderMode,
  DesignHandoffProviderMode,
} from '../persistence.config';

export type DesignHandoffProviderSelection = {
  mode: DesignHandoffProviderMode;
  postgresEnabled: boolean;
};

/** Selects the provider mode without silently falling back from explicit PostgreSQL. */
export function selectDesignHandoffProvider(): DesignHandoffProviderSelection {
  const mode = designHandoffProviderMode();
  if (mode === 'postgres') {
    assertPostgresConfiguration();
    return { mode, postgresEnabled: true };
  }
  return { mode: 'memory', postgresEnabled: false };
}
