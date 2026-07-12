import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify, JWTPayload } from 'jose';
import { persistenceMode } from '../survey-freeze/persistence.config';

export interface AuthClaims extends JWTPayload {
  sub: string;
  workspaces?: string[];
  permissions?: string[];
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly jwks = process.env.AUTH_JWKS_URL
    ? createRemoteJWKSet(new URL(process.env.AUTH_JWKS_URL))
    : null;

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (persistenceMode() !== 'postgres') return true;
    if (!this.jwks || !process.env.AUTH_ISSUER || !process.env.AUTH_AUDIENCE) {
      throw new UnauthorizedException('AUTH_CONFIGURATION_REQUIRED');
    }

    const request = context.switchToHttp().getRequest<{
      method: string;
      headers: Record<string, string | undefined>;
      auth?: AuthClaims;
    }>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return true;

    const header = request.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedException('BEARER_TOKEN_REQUIRED');
    }

    try {
      const { payload } = await jwtVerify<AuthClaims>(header.slice(7), this.jwks, {
        issuer: process.env.AUTH_ISSUER,
        audience: process.env.AUTH_AUDIENCE,
      });
      if (!payload.sub) throw new Error('SUBJECT_REQUIRED');
      request.auth = payload;
      return true;
    } catch {
      throw new UnauthorizedException('INVALID_BEARER_TOKEN');
    }
  }
}
