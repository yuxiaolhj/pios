import { Test } from '@nestjs/testing';
import {
  DESIGN_HANDOFF_POSTGRES_GATE,
  PostgresDesignHandoffModule,
} from './postgres-design-handoff.module';

describe('PostgresDesignHandoffModule gate', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
    delete process.env.DATABASE_URL;
    delete process.env.AUTH_JWKS_URL;
    delete process.env.AUTH_ISSUER;
    delete process.env.AUTH_AUDIENCE;
  });

  it('rejects import unless postgres persistence is explicitly selected', async () => {
    process.env.PIOS_PERSISTENCE = 'memory';

    await expect(
      Test.createTestingModule({ imports: [PostgresDesignHandoffModule] }).compile(),
    ).rejects.toThrow(
      'DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE',
    );
  });

  it('fails fast before repository construction when postgres wiring is not ready', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    process.env.DATABASE_URL = 'postgres://example';
    process.env.AUTH_JWKS_URL = 'https://example.test/.well-known/jwks.json';
    process.env.AUTH_ISSUER = 'https://example.test/';
    process.env.AUTH_AUDIENCE = 'pios';

    await expect(
      Test.createTestingModule({ imports: [PostgresDesignHandoffModule] }).compile(),
    ).rejects.toThrow('DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY');
  });

  it('exposes a named gate token for future provider conformance tests', () => {
    expect(DESIGN_HANDOFF_POSTGRES_GATE).toBeDefined();
  });
});
