import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';

export type JwtActorClaims = {
  sub: string;
  workspaces: string[];
  projects: string[];
  issuer?: string;
  audience?: string | string[];
};

type VerificationKey = Parameters<typeof jwtVerify>[1];

export type JwtVerifierOptions = {
  jwks: VerificationKey;
  issuer: string;
  audience: string;
};

export function createJwtVerifier(config: {
  jwksUrl: string;
  issuer: string;
  audience: string;
}) {
  const jwks = createRemoteJWKSet(new URL(config.jwksUrl));
  return (token: string) =>
    verifyActorToken(token, {
      jwks,
      issuer: config.issuer,
      audience: config.audience,
    });
}

export async function verifyActorToken(
  token: string,
  options: JwtVerifierOptions,
): Promise<JwtActorClaims> {
  const { payload } = await jwtVerify(token, options.jwks, {
    issuer: options.issuer,
    audience: options.audience,
  });
  return normalizeActorClaims(payload);
}

function normalizeActorClaims(payload: JWTPayload): JwtActorClaims {
  if (typeof payload.sub !== 'string' || payload.sub.length === 0) {
    throw new Error('IDENTITY_CONTEXT_REQUIRED');
  }
  return {
    sub: payload.sub,
    workspaces: stringArrayClaim(payload.workspaces),
    projects: stringArrayClaim(payload.projects),
    issuer: payload.iss,
    audience: payload.aud,
  };
}

function stringArrayClaim(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === 'string');
}
