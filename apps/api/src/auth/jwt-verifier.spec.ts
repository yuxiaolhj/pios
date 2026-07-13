import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { createLocalJWKSet } from 'jose';
import { verifyActorToken } from './jwt-verifier';

describe('JWT actor verifier', () => {
  it('verifies issuer, audience, subject and membership claims', async () => {
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const jwk = await exportJWK(publicKey);
    jwk.kid = 'test-key';
    jwk.alg = 'RS256';
    jwk.use = 'sig';
    const jwks = createLocalJWKSet({ keys: [jwk] });
    const token = await new SignJWT({
      workspaces: ['workspace-1'],
      projects: ['project-1'],
    })
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setSubject('actor-1')
      .setIssuer('https://issuer.test')
      .setAudience('pios')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);

    await expect(
      verifyActorToken(token, {
        jwks,
        issuer: 'https://issuer.test',
        audience: 'pios',
      }),
    ).resolves.toMatchObject({
      sub: 'actor-1',
      workspaces: ['workspace-1'],
      projects: ['project-1'],
    });
  });

  it('rejects a token with the wrong audience', async () => {
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const jwk = await exportJWK(publicKey);
    jwk.kid = 'test-key';
    const jwks = createLocalJWKSet({ keys: [jwk] });
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setSubject('actor-1')
      .setIssuer('https://issuer.test')
      .setAudience('other')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);

    await expect(
      verifyActorToken(token, {
        jwks,
        issuer: 'https://issuer.test',
        audience: 'pios',
      }),
    ).rejects.toThrow();
  });
});
