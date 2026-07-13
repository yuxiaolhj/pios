import { assertAuthorizationContext } from './authorization-context';

describe('authorization context', () => {
  const auth = {
    sub: 'actor-1',
    workspaces: ['workspace-1'],
    projects: ['project-1'],
  };

  it('returns server-owned actor and authorized scope', () => {
    expect(
      assertAuthorizationContext(auth, {
        workspaceId: 'workspace-1',
        projectId: 'project-1',
      }),
    ).toEqual({
      actorId: 'actor-1',
      workspaceId: 'workspace-1',
      projectId: 'project-1',
    });
  });

  it.each([
    ['missing identity', undefined, {}, 'IDENTITY_CONTEXT_REQUIRED'],
    ['missing workspace', auth, {}, 'WORKSPACE_CONTEXT_REQUIRED'],
    ['wrong workspace', auth, { workspaceId: 'workspace-2' }, 'WORKSPACE_ACCESS_DENIED'],
    ['wrong project', auth, { workspaceId: 'workspace-1', projectId: 'project-2' }, 'PROJECT_ACCESS_DENIED'],
  ])('%s is rejected', (_name, context, scope, message) => {
    expect(() => assertAuthorizationContext(context, scope)).toThrow(message);
  });

  it('never uses a client actor id', () => {
    expect(
      assertAuthorizationContext({ ...auth, actorId: 'client-actor' } as never, {
        workspaceId: 'workspace-1',
      }),
    ).toMatchObject({ actorId: 'actor-1' });
  });
});
