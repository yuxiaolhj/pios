export type PersistenceMode = 'memory' | 'postgres';
export type DesignHandoffProviderMode = 'memory' | 'postgres';

export function persistenceMode(): PersistenceMode {
  return process.env.PIOS_PERSISTENCE === 'postgres' ? 'postgres' : 'memory';
}

export function designHandoffProviderMode(): DesignHandoffProviderMode {
  const requested = process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
  if (requested !== 'postgres') return 'memory';
  if (persistenceMode() !== 'postgres') {
    throw new Error('DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE');
  }
  return 'postgres';
}

export function assertPostgresConfiguration() {
  if (persistenceMode() !== 'postgres') return;
  const required = [
    'DATABASE_URL',
    'AUTH_JWKS_URL',
    'AUTH_ISSUER',
    'AUTH_AUDIENCE',
  ];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Postgres mode requires: ${missing.join(', ')}`);
  }
}
