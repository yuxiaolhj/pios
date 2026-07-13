import { persistenceMode } from '../persistence.config';
import {
  assertAuthorizationContext,
  AuthorizationContext,
} from './authorization-context';
import { JwtActorClaims } from './jwt-verifier';

export type RequestAuthContext = {
  actorId: string;
  workspaceId: string;
  projectId?: string;
};

export async function resolveRequestAuthContext(input: {
  authorization?: string;
  workspaceId?: string;
  projectId?: string;
  verifyToken: (token: string) => Promise<JwtActorClaims>;
}): Promise<RequestAuthContext | undefined> {
  if (persistenceMode() !== 'postgres') return undefined;
  const token = bearerToken(input.authorization);
  const claims = await input.verifyToken(token);
  return assertAuthorizationContext(claims as AuthorizationContext, {
    workspaceId: input.workspaceId,
    projectId: input.projectId,
  });
}

function bearerToken(value?: string) {
  if (!value?.startsWith('Bearer ')) {
    throw new Error('IDENTITY_CONTEXT_REQUIRED');
  }
  const token = value.slice('Bearer '.length).trim();
  if (!token) throw new Error('IDENTITY_CONTEXT_REQUIRED');
  return token;
}
