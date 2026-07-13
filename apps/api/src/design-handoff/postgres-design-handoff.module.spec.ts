import { Test } from '@nestjs/testing';
import {
  DESIGN_HANDOFF_ASYNC_APPLICATION_PORT,
  PostgresDesignHandoffApplicationAdapter,
} from './postgres-design-handoff-application.adapter';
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

  it('assembles the isolated postgres provider graph when configuration is complete', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    process.env.DATABASE_URL = 'postgres://example';
    process.env.AUTH_JWKS_URL = 'https://example.test/.well-known/jwks.json';
    process.env.AUTH_ISSUER = 'https://example.test/';
    process.env.AUTH_AUDIENCE = 'pios';

    const moduleRef = await Test.createTestingModule({
      imports: [PostgresDesignHandoffModule],
    }).compile();

    expect(moduleRef.get(DESIGN_HANDOFF_POSTGRES_GATE)).toBe('postgres');
    expect(
      moduleRef.get(DESIGN_HANDOFF_ASYNC_APPLICATION_PORT),
    ).toBeInstanceOf(PostgresDesignHandoffApplicationAdapter);

    await moduleRef.close();
  });

  it('fails fast when required postgres configuration is incomplete', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';

    await expect(
      Test.createTestingModule({ imports: [PostgresDesignHandoffModule] }).compile(),
    ).rejects.toThrow('Postgres mode requires:');
  });

  it('exposes a named gate token for provider conformance tests', () => {
    expect(DESIGN_HANDOFF_POSTGRES_GATE).toBeDefined();
  });
});
