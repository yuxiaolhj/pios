import { DesignHandoffService } from './design-handoff.service';

describe('DesignHandoffService delegation', () => {
  it('delegates package and brief operations to the store', () => {
    const store = {
      createPackage: jest.fn().mockReturnValue({ id: 'pkg-1' }),
      getPackage: jest.fn().mockReturnValue({ id: 'pkg-1', projectId: 'project-1' }),
      createBrief: jest.fn().mockReturnValue({ id: 'brief-1' }),
    };
    const service = new DesignHandoffService(store as never);

    const packageInput = {
      projectId: 'project-1',
      sourceVersionIds: ['frozen-1'],
      intendedDesignerId: 'designer-1',
      scope: 'wall',
    };
    const briefInput = {
      sourceVersionIds: ['frozen-1'],
      originalContent: { customerText: '原文' },
      derivedSummary: '空间呈现建议',
    };

    expect(service.createPackage(packageInput)).toEqual({ id: 'pkg-1' });
    expect(service.getPackage('pkg-1')).toEqual({ id: 'pkg-1', projectId: 'project-1' });
    expect(service.createBrief('pkg-1', briefInput)).toEqual({ id: 'brief-1' });
    expect(store.createPackage).toHaveBeenCalledWith(packageInput);
    expect(store.getPackage).toHaveBeenCalledWith('pkg-1');
    expect(store.createBrief).toHaveBeenCalledWith('pkg-1', briefInput);
  });
});
