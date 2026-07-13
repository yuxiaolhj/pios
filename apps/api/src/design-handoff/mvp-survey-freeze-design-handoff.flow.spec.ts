import { DesignHandoffController } from './design-handoff.controller';
import { DesignHandoffService } from './design-handoff.service';
import { DesignHandoffStore } from './design-handoff.store';
import { MemoryDesignHandoffApplicationAdapter } from './memory-design-handoff-application.adapter';

describe('MVP survey freeze to design handoff flow', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
  });

  it('carries the exact frozen source versions into the design package and brief', () => {
    process.env.PIOS_PERSISTENCE = 'memory';
    const store = new DesignHandoffStore();
    const service = new DesignHandoffService(
      new MemoryDesignHandoffApplicationAdapter(store),
    );
    const controller = new DesignHandoffController(service);
    const sourceVersionIds = ['survey-package-v3-frozen'];

    const designPackage = controller.createPackage(
      'project-1',
      undefined,
      {},
      {
        sourceVersionIds,
        intendedDesignerId: 'designer-1',
        scope: 'wall-signage',
        protectedContent: { customerText: 'verbatim' },
      },
    );

    const brief = controller.createBrief(
      designPackage.id,
      undefined,
      {},
      {
        sourceVersionIds,
        originalContent: { customerText: 'verbatim' },
        derivedSummary: 'Prepare a design handoff from the frozen survey package.',
        openQuestions: ['Confirm installation access window'],
      },
    );

    expect(designPackage.sourceVersionIds).toEqual(sourceVersionIds);
    expect(brief.sourceVersionIds).toEqual(sourceVersionIds);
    expect(brief.originalContent).toEqual({ customerText: 'verbatim' });
    expect(brief.openQuestions).toEqual(['Confirm installation access window']);
    expect(brief.aiGenerated).toBe(true);
  });
});