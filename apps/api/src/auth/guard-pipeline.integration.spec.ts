import { ExecutionContext } from '@nestjs/common';
import { createServer } from 'node:http';
import { AddressInfo } from 'node:net';
import { exportJWK, generateKeyPair, SignJWT, type JWK } from 'jose';
import { JwtAuthGuard } from './jwt-auth.guard';
import { WorkspaceAuthorizationGuard } from './workspace-authorization.guard';
import { CommandPermissionGuard } from './command-permission.guard';
import { IdentityContextGuard } from '../survey-freeze/identity-context.guard';

type TestRequest = {
  method: string;
  path: string;
  headers: { authorization: string; 'x-workspace-id': string };
  auth?: { sub?: string };
};

function context(request: TestRequest): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as ExecutionContext;
}

describe('authenticated command guard pipeline', () => {
  const originalPersistence = process.env.PIOS_PERSISTENCE;

  afterEach(() => {
    if (originalPersistence === undefined) delete process.env.PIOS_PERSISTENCE;
    else process.env.PIOS_PERSISTENCE = originalPersistence;
    delete process.env.AUTH_JWKS_URL;
    delete process.env.AUTH_ISSUER;
    delete process.env.AUTH_AUDIENCE;
  });

  it('verifies a real JWT before allowing a scoped survey command', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const kid = 'pios-guard-pipeline-test-key';
    const jwk = (await exportJWK(publicKey)) as JWK & { alg?: string; kid?: string; use?: string };
    jwk.alg = 'RS256';
    jwk.kid = kid;
    jwk.use = 'sig';

    const server = createServer((request, response) => {
      if (request.url !== '/.well-known/jwks.json') {
        response.statusCode = 404;
        response.end();
        return;
      }
      response.setHeader('content-type', 'application/json');
      response.end(JSON.stringify({ keys: [jwk] }));
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address() as AddressInfo;
    const issuer = 'http://127.0.0.1:' + port;
    process.env.AUTH_JWKS_URL = issuer + '/.well-known/jwks.json';
    process.env.AUTH_ISSUER = issuer;
    process.env.AUTH_AUDIENCE = 'pios-api';

    const request: TestRequest = {
      method: 'POST',
      path: '/api/v1/projects/project-1/survey-activities',
      headers: {
        authorization: '',
        'x-workspace-id': 'workspace-1',
      },
    };

    try {
      request.headers.authorization = await new SignJWT({
        workspaces: ['workspace-1'],
        projects: ['project-1'],
        permissions: ['survey:write'],
      })
        .setProtectedHeader({ alg: 'RS256', kid })
        .setSubject('jwt-actor')
        .setIssuer(issuer)
        .setAudience('pios-api')
        .setIssuedAt()
        .setExpirationTime('5m')
        .sign(privateKey)
        .then((token) => 'Bearer ' + token);

      expect(await new JwtAuthGuard().canActivate(context(request))).toBe(true);
      expect(new WorkspaceAuthorizationGuard().canActivate(context(request))).toBe(true);
      expect(new CommandPermissionGuard().canActivate(context(request))).toBe(true);
      expect(new IdentityContextGuard().canActivate(context(request))).toBe(true);
      expect(request.auth?.sub).toBe('jwt-actor');
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    }
  });
});
