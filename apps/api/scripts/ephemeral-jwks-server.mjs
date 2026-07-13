import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { generateKeyPairSync } from 'node:crypto';
import { exportJWK, SignJWT } from 'jose';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const kid = 'pios-ci-test-key';
const jwk = await exportJWK(publicKey);
const body = JSON.stringify({ keys: [{ ...jwk, kid, alg: 'RS256', use: 'sig' }] });
const port = Number(process.env.JWKS_TEST_PORT || 8787);
const issuer = 'http://127.0.0.1:' + port + '/';
const server = createServer(async (request, response) => {
  if (request.url === '/.well-known/jwks.json') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(body);
    return;
  }
  if (request.url === '/issue') {
    const token = await new SignJWT({ workspaces: ['workspace-1'], projects: ['project-1'] })
      .setProtectedHeader({ alg: 'RS256', kid })
      .setSubject('actor-1')
      .setIssuer(issuer)
      .setAudience('pios-api')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);
    response.writeHead(200, { 'content-type': 'text/plain' });
    response.end(token);
    return;
  }
  if (request.url === '/health') {
    response.writeHead(200, { 'content-type': 'text/plain' });
    response.end('ok');
    return;
  }
  response.writeHead(404);
  response.end();
});
server.listen(port, '127.0.0.1', () => {
  const env = ['AUTH_JWKS_URL=http://127.0.0.1:' + port + '/.well-known/jwks.json', 'AUTH_ISSUER=' + issuer, 'AUTH_AUDIENCE=pios-api'];
  if (process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, env.join('\n') + '\n');
  console.log(env.join('\n'));
  console.log('Ephemeral JWKS test server is ready.');
});
const shutdown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);