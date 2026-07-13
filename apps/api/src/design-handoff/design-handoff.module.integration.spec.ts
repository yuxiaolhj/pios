import { Test } from '@nestjs/testing';
import {
  DESIGN_HANDOFF_PROVIDER_MODE,
  DesignHandoffModule,
} from './design-handoff.module';
import {
  DESIGN_HANDOFF_APPLICATION_PORT,
  DesignHandoffService,
} from './design-handoff.service';
import { DesignHandoffController } from './design-handoff.controller';

describe('DesignHandoffModule assembly', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
    delete process.env.PIOS_DESIGN_HANDOFF_PROVIDER;
  });

  it('assembles the memory provider graph', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [DesignHandoffModule],
    }).compile();

    expect(moduleRef.get(DesignHandoffController)).toBeInstanceOf(
      DesignHandoffController,
    );
    expect(moduleRef.get(DesignHandoffService)).toBeInstanceOf(
      DesignHandoffService,
    );
    expect(moduleRef.get(DESIGN_HANDOFF_APPLICATION_PORT)).toBeDefined();
    expect(moduleRef.get(DESIGN_HANDOFF_PROVIDER_MODE)).toBe('memory');

    await moduleRef.close();
  });
});
