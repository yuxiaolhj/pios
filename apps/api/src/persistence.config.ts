export type PersistenceMode = 'memory' | 'postgres';
export type DesignHandoffProviderMode = 'memory' | 'postgres';

export function persistenceMode(): PersistenceMode {
  const requested = process.env.PIOS_PERSISTENCE;
  if (requested === undefined || requested === '' || requested === 'memory') return 'memory';
  if (requested !== 'postgres') throw new Error('PIOS_PERSISTENCE must be memory or postgres');
  return 'postgres';
}

export function designHandoffProviderMode(): DesignHandoffProviderMode {
  const persistence = persistenceMode();
  const requested = process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
  if (requested === undefined || requested === '' || requested === 'memory') return 'memory';
  if (requested !== 'postgres') throw new Error('PIOS_DESIGN_HANDOFF_PROVIDER must be memory or postgres');
  if (persistence !== 'postgres') throw new Error('DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE');
  return 'postgres';
}

export function assertPostgresConfiguration() {
  if (persistenceMode() !== 'postgres') return;
  const required = ['DATABASE_URL', 'AUTH_JWKS_URL', 'AUTH_ISSUER', 'AUTH_AUDIENCE'];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) throw new Error(`Postgres mode requires: ${missing.join(', ')}`);
}