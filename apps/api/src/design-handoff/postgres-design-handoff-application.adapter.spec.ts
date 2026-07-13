import {
  PostgresDesignHandoffApplicationAdapter,
} from './postgres-design-handoff-application.adapter';

describe('PostgresDesignHandoffApplicationAdapter', () => {
  it('delegates the async repository contract without changing scope inputs', async () => {
    const repository = {
      createPackage: jest.fn().mockResolvedValue({ id: 'pkg-1' }),
      createBrief: jest.fn().mockResolvedValue({ id: 'brief-1' }),
      getPackage: jest.fn().mockResolvedValue({ id: 'pkg-1' }),
      listBriefs: jest.fn().mockResolvedValue([]),
    };
    const adapter = new PostgresDesignHandoffApplicationAdapter(
      repository as never,
    );

    const packageInput = {
      workspaceId: 'workspace-1',
      projectId: 'project-1',
      sourceVersionIds: ['frozen-1'],
      intendedDesignerId: 'designer-1',
      scope: 'wall',
      actorId: 'actor-1',
    };
    const briefInput = {
      packageId: 'pkg-1',
      sourceVersionIds: ['frozen-1'],
      originalContent: { customerText: '原文' },
      derivedSummary: 'summary',
      actorId: 'actor-1',
    };
    const packageScope = {
      workspaceId: 'workspace-1',
      projectId: 'project-1',
      packageId: 'pkg-1',
    };

    await expect(adapter.createPackage(packageInput)).resolves.toEqual({
      id: 'pkg-1',
    });
    await expect(adapter.createBrief(briefInput)).resolves.toEqual({
      id: 'brief-1',
    });
    await expect(adapter.getPackage(packageScope)).resolves.toEqual({
      id: 'pkg-1',
    });
    await expect(adapter.listBriefs(packageScope)).resolves.toEqual([]);

    expect(repository.createPackage).toHaveBeenCalledWith(packageInput);
    expect(repository.createBrief).toHaveBeenCalledWith(briefInput);
    expect(repository.getPackage).toHaveBeenCalledWith(packageScope);
    expect(repository.listBriefs).toHaveBeenCalledWith(packageScope);
  });
});
