import { resolveDesignHandoffProviderMode } from './design-handoff.module';

describe('DesignHandoffModule provider gate', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
  });

  it('resolves memory by default', () => {
    expect(resolveDesignHandoffProviderMode()).toBe('memory');
  });

  it('blocks explicitly requested postgres wiring until ready', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';

    expect(() => resolveDesignHandoffProviderMode()).toThrow(
      'DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY',
    );
  });
});
