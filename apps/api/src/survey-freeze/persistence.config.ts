export type PersistenceMode = 'memory' | 'postgres';

export function persistenceMode(): PersistenceMode {
  return process.env.PIOS_PERSISTENCE === 'postgres' ? 'postgres' : 'memory';
}

export function assertPostgresConfiguration() {
  if (persistenceMode() === 'postgres' && !process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required when PIOS_PERSISTENCE=postgres');
  }
}
