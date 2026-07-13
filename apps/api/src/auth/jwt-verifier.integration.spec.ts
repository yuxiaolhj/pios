import { createServer } from 'node:http';
import { AddressInfo } from 'node:net';
import {
  exportJWK,
  generateKeyPair,
  SignJWT,
  type JWK,
} from 'jose';

import { createJwtVerifier } from './jwt-verifier';

describe('JWT/JWKS integration', () => {
  it(
    'verifies a JWT from an isolated JWKS endpoint and preserves actor scope claims',
    async () => {
      const { privateKey, publicKey } = await generateKeyPair('RS256');
      const kid = 'pios-task-123-test-key';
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

      try {
        const token = await new SignJWT({
          workspaces: ['workspace-1'],
          projects: ['project-1'],
        })
          .setProtectedHeader({ alg: 'RS256', kid })
          .setSubject('actor-1')
          .setIssuer(issuer)
          .setAudience('pios-api')
          .setIssuedAt()
          .setExpirationTime('5m')
          .sign(privateKey);

        const verifyToken = createJwtVerifier({
          jwksUrl: `${issuer}/.well-known/jwks.json`,
          issuer,
          audience: 'pios-api',
        });

        await expect(verifyToken(token)).resolves.toMatchObject({
          sub: 'actor-1',
          workspaces: ['workspace-1'],
          projects: ['project-1'],
          issuer,
          audience: 'pios-api',
        });
      } finally {
        await new Promise<void>((resolve, reject) => {
          server.close((error) => (error ? reject(error) : resolve()));
        });
      }
    },
    15_000,
  );
});
