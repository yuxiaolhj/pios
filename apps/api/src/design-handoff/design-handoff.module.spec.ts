import { resolveDesignHandoffProviderMode } from './design-handoff.module';

describe('DesignHandoffModule provider gate', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
    delete process.env.DATABASE_URL;
    delete process.env.AUTH_JWKS_URL;
    delete process.env.AUTH_ISSUER;
    delete process.env.AUTH_AUDIENCE;
  });

  it('resolves memory by default', () => {
    expect(resolveDesignHandoffProviderMode()).toBe('memory');
  });

  it('accepts an explicit memory selection', () => {
    process.env.PIOS_PERSISTENCE = 'memory';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'memory';
    expect(resolveDesignHandoffProviderMode()).toBe('memory');
  });

  it('rejects unsupported persistence values instead of falling back', () => {
    process.env.PIOS_PERSISTENCE = 'memroy';
    expect(() => resolveDesignHandoffProviderMode()).toThrow('PIOS_PERSISTENCE must be memory or postgres');
  });

  it('rejects unsupported provider values instead of falling back', () => {
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgre';
    expect(() => resolveDesignHandoffProviderMode()).toThrow('PIOS_DESIGN_HANDOFF_PROVIDER must be memory or postgres');
  });

  it('requires complete configuration for explicit postgres wiring', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    expect(() => resolveDesignHandoffProviderMode()).toThrow('Postgres mode requires:');
  });
});