import {
  designHandoffProviderMode,
  persistenceMode,
} from '../survey-freeze/persistence.config';

describe('Design Handoff provider mode', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
  });

  it('defaults to memory', () => {
    expect(persistenceMode()).toBe('memory');
    expect(designHandoffProviderMode()).toBe('memory');
  });

  it('rejects postgres handoff provider in memory mode', () => {
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    expect(() => designHandoffProviderMode()).toThrow(
      'DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE',
    );
  });

  it('allows explicit postgres handoff provider only in postgres mode', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.PIOS_DESIGN_HANDOFF_PROVIDER = 'postgres';
    expect(designHandoffProviderMode()).toBe('postgres');
  });
});
