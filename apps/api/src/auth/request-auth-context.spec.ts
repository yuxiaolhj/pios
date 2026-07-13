import { resolveRequestAuthContext } from './request-auth-context';

describe('request auth context', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
  });

  it('bypasses JWT verification in memory mode', async () => {
    const verifyToken = jest.fn();
    await expect(
      resolveRequestAuthContext({
        authorization: 'Bearer ignored',
        workspaceId: 'workspace-1',
        verifyToken,
      }),
    ).resolves.toBeUndefined();
    expect(verifyToken).not.toHaveBeenCalled();
  });

  it('verifies Bearer JWT and returns server-owned context in postgres mode', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const verifyToken = jest.fn().mockResolvedValue({
      sub: 'actor-1',
      workspaces: ['workspace-1'],
      projects: ['project-1'],
    });
    await expect(
      resolveRequestAuthContext({
        authorization: 'Bearer signed-token',
        workspaceId: 'workspace-1',
        projectId: 'project-1',
        verifyToken,
      }),
    ).resolves.toEqual({
      actorId: 'actor-1',
      workspaceId: 'workspace-1',
      projectId: 'project-1',
    });
    expect(verifyToken).toHaveBeenCalledWith('signed-token');
  });

  it('rejects missing Bearer credentials before verification', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const verifyToken = jest.fn();
    await expect(
      resolveRequestAuthContext({ workspaceId: 'workspace-1', verifyToken }),
    ).rejects.toThrow('IDENTITY_CONTEXT_REQUIRED');
    expect(verifyToken).not.toHaveBeenCalled();
  });
});
