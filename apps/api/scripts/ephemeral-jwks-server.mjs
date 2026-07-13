import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { generateKeyPairSync } from 'node:crypto';
import { exportJWK } from 'jose';

const { publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = await exportJWK(publicKey);
const body = JSON.stringify({ keys: [{ ...jwk, kid: 'pios-ci-test-key', alg: 'RS256', use: 'sig' }] });
const server = createServer((request, response) => {
  if (request.url === '/.well-known/jwks.json') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(body);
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
const port = Number(process.env.JWKS_TEST_PORT || 8787);
server.listen(port, '127.0.0.1', () => {
  const env = [
    'AUTH_JWKS_URL=http://127.0.0.1:' + port + '/.well-known/jwks.json',
    'AUTH_ISSUER=http://127.0.0.1:' + port + '/',
    'AUTH_AUDIENCE=pios-api',
  ];
  if (process.env.GITHUB_ENV) appendFileSync(process.env.GITHUB_ENV, env.join('\n') + '\n');
  console.log(env.join('\n'));
  console.log('Ephemeral JWKS test server is ready.');
});
const shutdown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);