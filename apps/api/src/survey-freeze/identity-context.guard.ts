import {
  CanActivate,
  ExecutionContext,
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { persistenceMode } from './persistence.config';

@Injectable()
export class IdentityContextGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (persistenceMode() !== 'postgres') return true;

    const request = context.switchToHttp().getRequest<{
      method: string;
      headers: Record<string, string | undefined>;
    }>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return true;

    if (!request.headers['x-workspace-id'] || !request.headers['x-actor-id']) {
      throw new BadRequestException({
        code: 'IDENTITY_CONTEXT_REQUIRED',
        message: 'PostgreSQL mode requires X-Workspace-Id and X-Actor-Id.',
      });
    }
    return true;
  }
}
