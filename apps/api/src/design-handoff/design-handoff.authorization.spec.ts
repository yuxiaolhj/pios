import { DesignHandoffController } from './design-handoff.controller';

describe('DesignHandoffController authorization boundary', () => {
  const body = {
    sourceVersionIds: ['frozen-version-1'],
    intendedDesignerId: 'designer-1',
    scope: 'wall-signage',
  };

  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
  });

  it('keeps memory mode permissive for local development', () => {
    process.env.PIOS_PERSISTENCE = 'memory';
    const store = { createPackage: jest.fn().mockReturnValue({ id: 'pkg-1' }) };
    const controller = new DesignHandoffController(store as never);

    expect(
      controller.createPackage('project-1', undefined, {}, body),
    ).toEqual({ id: 'pkg-1' });
    expect(store.createPackage).toHaveBeenCalledWith({
      projectId: 'project-1',
      ...body,
    });
  });

  it('rejects postgres writes without JWT identity context', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const store = { createPackage: jest.fn() };
    const controller = new DesignHandoffController(store as never);

    expect(() =>
      controller.createPackage('project-1', 'workspace-1', {}, body),
    ).toThrow('IDENTITY_CONTEXT_REQUIRED');
    expect(store.createPackage).not.toHaveBeenCalled();
  });

  it('rejects a workspace outside JWT memberships', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const store = { createPackage: jest.fn() };
    const controller = new DesignHandoffController(store as never);

    expect(() =>
      controller.createPackage(
        'project-1',
        'workspace-2',
        { auth: { sub: 'actor-1', workspaces: ['workspace-1'] } },
        body,
      ),
    ).toThrow('WORKSPACE_ACCESS_DENIED');
    expect(store.createPackage).not.toHaveBeenCalled();
  });

  it('rejects a project outside JWT project scope', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const store = { createPackage: jest.fn() };
    const controller = new DesignHandoffController(store as never);

    expect(() =>
      controller.createPackage(
        'project-2',
        'workspace-1',
        {
          auth: {
            sub: 'actor-1',
            workspaces: ['workspace-1'],
            projects: ['project-1'],
          },
        },
        body,
      ),
    ).toThrow('PROJECT_ACCESS_DENIED');
    expect(store.createPackage).not.toHaveBeenCalled();
  });

  it('passes verified actor and scope to the application port in postgres mode', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const store = {
      createPackage: jest.fn().mockReturnValue({ id: 'pkg-1' }),
    };
    const controller = new DesignHandoffController(store as never);

    controller.createPackage(
      'project-1',
      'workspace-1',
      {
        auth: {
          sub: 'actor-1',
          workspaces: ['workspace-1'],
          projects: ['project-1'],
        },
      },
      body,
    );

    expect(store.createPackage).toHaveBeenCalledWith({
      projectId: 'project-1',
      ...body,
      workspaceId: 'workspace-1',
      actorId: 'actor-1',
    });
  });

  it('authorizes a brief using the package project scope', () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const store = {
      getPackage: jest.fn().mockReturnValue({ id: 'pkg-1', projectId: 'project-1' }),
      createBrief: jest.fn().mockReturnValue({ id: 'brief-1' }),
    };
    const controller = new DesignHandoffController(store as never);

    expect(
      controller.createBrief(
        'pkg-1',
        'workspace-1',
        {
          auth: {
            sub: 'actor-1',
            workspaces: ['workspace-1'],
            projects: ['project-1'],
          },
        },
        {
          sourceVersionIds: ['frozen-version-1'],
          originalContent: { protected: true },
          derivedSummary: 'summary',
        },
      ),
    ).toEqual({ id: 'brief-1' });
    expect(store.createBrief).toHaveBeenCalledWith('pkg-1', {
      sourceVersionIds: ['frozen-version-1'],
      originalContent: { protected: true },
      derivedSummary: 'summary',
      workspaceId: 'workspace-1',
      projectId: 'project-1',
      actorId: 'actor-1',
    });
  });
});
