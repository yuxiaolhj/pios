import { ExecutionContext } from '@nestjs/common';
import { WorkspaceAuthorizationGuard } from '../src/auth/workspace-authorization.guard';
import { CommandPermissionGuard } from '../src/auth/command-permission.guard';

function context(request: unknown): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as ExecutionContext;
}

describe('authorization guards', () => {
  beforeEach(() => {
    process.env.PIOS_PERSISTENCE = 'postgres';
  });

  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
  });

  it('rejects a workspace outside token memberships', () => {
    const guard = new WorkspaceAuthorizationGuard();
    expect(() => guard.canActivate(context({
      method: 'POST',
      headers: { 'x-workspace-id': 'ws-2' },
      auth: { sub: 'actor-1', workspaces: ['ws-1'] },
    }))).toThrow('WORKSPACE_ACCESS_DENIED');
  });

  it('allows a workspace in token memberships', () => {
    const guard = new WorkspaceAuthorizationGuard();
    expect(guard.canActivate(context({
      method: 'POST',
      headers: { 'x-workspace-id': 'ws-1' },
      auth: { sub: 'actor-1', workspaces: ['ws-1'] },
    }))).toBe(true);
  });

  it('rejects a command without permission', () => {
    const guard = new CommandPermissionGuard();
    expect(() => guard.canActivate(context({
      method: 'POST',
      path: '/api/v1/package-versions/version-1/freeze',
      auth: { sub: 'actor-1', permissions: ['package:write'] },
    }))).toThrow('COMMAND_PERMISSION_DENIED');
  });

  it('allows a Freeze command with package:freeze', () => {
    const guard = new CommandPermissionGuard();
    expect(guard.canActivate(context({
      method: 'POST',
      path: '/api/v1/package-versions/version-1/freeze',
      auth: { sub: 'actor-1', permissions: ['package:freeze'] },
    }))).toBe(true);
  });
});
