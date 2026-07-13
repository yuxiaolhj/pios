export type AuthorizationContext = {
  sub?: string;
  workspaces?: string[];
  projects?: string[];
};

export function assertAuthorizationContext(
  auth: AuthorizationContext | undefined,
  scope: { workspaceId?: string; projectId?: string },
) {
  if (!auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
  if (!scope.workspaceId) throw new Error('WORKSPACE_CONTEXT_REQUIRED');
  if (!auth.workspaces?.includes(scope.workspaceId)) {
    throw new Error('WORKSPACE_ACCESS_DENIED');
  }
  if (scope.projectId && !auth.projects?.includes(scope.projectId)) {
    throw new Error('PROJECT_ACCESS_DENIED');
  }
  return { actorId: auth.sub, ...scope };
}
