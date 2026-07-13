import { createServer } from 'node:http';
import { AddressInfo } from 'node:net';
import {
  exportJWK,
  generateKeyPair,
  SignJWT,
  type JWK,
} from 'jose';

import { resolveRequestAuthContext } from './request-auth-context';
import { createJwtVerifier } from './jwt-verifier';

describe('request auth context with JWT/JWKS', () => {
  afterEach(() => {
    delete process.env.PIOS_PERSISTENCE;
  });

  async function createTestIssuer() {
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const kid = 'pios-task-123-context-key';
    const jwk = (await exportJWK(publicKey)) as JWK & {
      alg?: string;
      kid?: string;
      use?: string;
    };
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
    const issuer = `http://127.0.0.1:${port}`;
    const verifyToken = createJwtVerifier({
      jwksUrl: `${issuer}/.well-known/jwks.json`,
      issuer,
      audience: 'pios-api',
    });

    async function tokenFor(claims: {
      sub?: string;
      workspaces?: string[];
      projects?: string[];
    }) {
      return new SignJWT({
        workspaces: claims.workspaces ?? [],
        projects: claims.projects ?? [],
      })
        .setProtectedHeader({ alg: 'RS256', kid })
        .setSubject(claims.sub ?? 'actor-1')
        .setIssuer(issuer)
        .setAudience('pios-api')
        .setIssuedAt()
        .setExpirationTime('5m')
        .sign(privateKey);
    }

    return {
      issuer,
      verifyToken,
      tokenFor,
      close: () =>
        new Promise<void>((resolve, reject) => {
          server.close((error) => (error ? reject(error) : resolve()));
        }),
    };
  }

  it('builds server-owned authorization context from a valid JWT', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const testIssuer = await createTestIssuer();

    try {
      const token = await testIssuer.tokenFor({
        sub: 'actor-1',
        workspaces: ['workspace-1'],
        projects: ['project-1'],
      });

      await expect(
        resolveRequestAuthContext({
          authorization: `Bearer ${token}`,
          workspaceId: 'workspace-1',
          projectId: 'project-1',
          verifyToken: testIssuer.verifyToken,
        }),
      ).resolves.toEqual({
        actorId: 'actor-1',
        workspaceId: 'workspace-1',
        projectId: 'project-1',
      });
    } finally {
      await testIssuer.close();
    }
  });

  it('rejects a JWT without the requested workspace scope', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const testIssuer = await createTestIssuer();

    try {
      const token = await testIssuer.tokenFor({
        sub: 'actor-1',
        workspaces: ['workspace-allowed'],
        projects: ['project-1'],
      });

      await expect(
        resolveRequestAuthContext({
          authorization: `Bearer ${token}`,
          workspaceId: 'workspace-denied',
          projectId: 'project-1',
          verifyToken: testIssuer.verifyToken,
        }),
      ).rejects.toThrow('WORKSPACE_ACCESS_DENIED');
    } finally {
      await testIssuer.close();
    }
  });
});
