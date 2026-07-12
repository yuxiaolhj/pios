import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { persistenceMode } from '../survey-freeze/persistence.config';
import { AuthClaims } from './jwt-auth.guard';

@Injectable()
export class CommandPermissionGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (persistenceMode() !== 'postgres') return true;

    const request = context.switchToHttp().getRequest<{
      method: string;
      path: string;
      auth?: AuthClaims & { permissions?: string[] };
    }>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return true;

    const permission = this.permissionFor(request.path);
    const permissions = request.auth?.permissions ?? [];
    if (!permissions.includes(permission)) {
      throw new ForbiddenException('COMMAND_PERMISSION_DENIED');
    }
    return true;
  }

  private permissionFor(path: string): string {
    if (path.endsWith('/freeze')) return 'package:freeze';
    if (path.endsWith('/approve')) return 'package:approve';
    if (path.endsWith('/confirm')) return 'design:confirm';
    if (path.includes('/decisions')) return 'decision:record';
    if (path.includes('/change-requests')) return 'change:request';
    if (path.includes('/survey-activities')) return 'survey:write';
    if (path.includes('/visits')) return 'survey:write';
    if (path.includes('/versions')) return 'package:write';
    return 'project:write';
  }
}
