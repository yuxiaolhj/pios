import { selectDesignHandoffProvider } from './design-handoff-provider.selector';

describe('Design Handoff provider conformance gates', () => {
  const original = { ...process.env };

  afterEach(() => {
    process.env = { ...original };
  });

  it('keeps memory as the safe default', () => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;

    expect(selectDesignHandoffProvider()).toEqual({
      mode: 'memory',
      postgresEnabled: false,
    });
  });

  it('fails closed when postgres is explicitly requested without auth and database config', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    delete process.env.DATABASE_URL;
    delete process.env.AUTH_JWKS_URL;
    delete process.env.AUTH_ISSUER;
    delete process.env.AUTH_AUDIENCE;

    expect(() => selectDesignHandoffProvider()).toThrow(
      'Postgres mode requires: DATABASE_URL, AUTH_JWKS_URL, AUTH_ISSUER, AUTH_AUDIENCE',
    );
  });

  it('does not silently downgrade an explicitly configured postgres provider', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    process.env.DATABASE_URL = 'postgres://example';
    process.env.AUTH_JWKS_URL = 'https://issuer.example/.well-known/jwks.json';
    process.env.AUTH_ISSUER = 'https://issuer.example/';
    process.env.AUTH_AUDIENCE = 'pios-api';

    expect(selectDesignHandoffProvider()).toEqual({
      mode: 'postgres',
      postgresEnabled: true,
    });
  });
});
