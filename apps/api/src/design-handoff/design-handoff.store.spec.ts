import { DesignHandoffStore } from './design-handoff.store';

describe('DesignHandoffStore protected content boundary', () => {
  it('preserves original content and marks brief as AI-generated derived output', () => {
    const store = new DesignHandoffStore();
    const originalContent = {
      customerText: '客户确认原文',
      logoAssetId: 'logo-v1',
      layout: { x: 10, y: 20, width: 800, height: 240 },
    };

    const designPackage = store.createPackage({
      projectId: 'project-1',
      sourceVersionIds: ['frozen-version-1'],
      intendedDesignerId: 'designer-1',
      scope: 'wall-signage',
      protectedContent: originalContent,
    });

    const brief = store.createBrief(designPackage.id, {
      sourceVersionIds: ['frozen-version-1'],
      originalContent,
      derivedSummary: '仅对空间呈现提出建议',
      openQuestions: ['确认现场灯光色温'],
    });

    expect(brief.originalContent).toEqual(originalContent);
    expect(brief.derivedSummary).not.toEqual(originalContent.customerText);
    expect(brief.aiGenerated).toBe(true);
    expect(brief.designPackageId).toBe(designPackage.id);
  });
});
