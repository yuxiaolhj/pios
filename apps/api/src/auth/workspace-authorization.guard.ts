import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { persistenceMode } from '../survey-freeze/persistence.config';
import { AuthClaims } from './jwt-auth.guard';

@Injectable()
export class WorkspaceAuthorizationGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (persistenceMode() !== 'postgres') return true;

    const request = context.switchToHttp().getRequest<{
      method: string;
      headers: Record<string, string | undefined>;
      auth?: AuthClaims;
    }>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return true;

    const workspaceId = request.headers['x-workspace-id'];
    const memberships = request.auth?.workspaces ?? [];
    if (!workspaceId || !memberships.includes(workspaceId)) {
      throw new ForbiddenException('WORKSPACE_ACCESS_DENIED');
    }
    return true;
  }
}
