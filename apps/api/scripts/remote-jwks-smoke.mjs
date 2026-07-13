import { createRemoteJWKSet, jwtVerify } from 'jose';

const issuer = process.env.AUTH_ISSUER;
const audience = process.env.AUTH_AUDIENCE;
const jwksUrl = process.env.AUTH_JWKS_URL;
if (!issuer || !audience || !jwksUrl) throw new Error('JWT smoke test configuration is incomplete');

const tokenResponse = await fetch(new URL('/issue', issuer));
if (!tokenResponse.ok) throw new Error('Ephemeral issuer did not issue a token');
const token = await tokenResponse.text();
const remoteJwks = createRemoteJWKSet(new URL(jwksUrl));
const { payload } = await jwtVerify(token, remoteJwks, { issuer, audience });
if (payload.sub !== 'actor-1') throw new Error('JWT subject was not preserved');
if (JSON.stringify(payload.workspaces) !== JSON.stringify(['workspace-1'])) throw new Error('Workspace scope was not preserved');
if (JSON.stringify(payload.projects) !== JSON.stringify(['project-1'])) throw new Error('Project scope was not preserved');
console.log('Remote JWT/JWKS smoke test passed.');