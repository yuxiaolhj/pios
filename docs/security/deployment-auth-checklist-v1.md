# PIOS Deployment Authentication Checklist V1

**中文名称：PIOS 部署认证验收清单 V1**

## Required Environment（必需环境变量）

- AUTH_JWKS_URL;
- AUTH_ISSUER;
- AUTH_AUDIENCE;
- DATABASE_URL;
- PIOS_PERSISTENCE=postgres.

No secret values belong in Git. Configure them through the deployment secret manager.

## Required Token Claims（必需 Token Claims）

- sub: actor identity;
- workspaces: permitted Workspace IDs;
- permissions: command permissions;
- iss and aud: validated issuer and audience;
- exp: non-expired token.

## Required Tests（必需测试）

1. valid token and permitted Workspace can create Survey Activity;
2. valid token with missing survey:write returns 403;
3. valid token selecting another Workspace returns 403;
4. missing token returns 401;
5. expired token returns 401;
6. invalid issuer or audience returns 401;
7. missing DATABASE_URL fails startup;
8. PostgreSQL mode never falls back to memory.

## Rollout（发布顺序）

1. deploy migrations;
2. configure secrets;
3. run smoke test;
4. run signed-token tests;
5. enable postgres mode;
6. monitor auth failures and command errors;
7. retain explicit memory-only rollback for local recovery, never for customer data.
