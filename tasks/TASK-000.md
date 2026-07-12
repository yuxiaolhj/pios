# TASK-000 — Engineering Foundation（工程基础初始化）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Scope（范围）：** PIOS 工程骨架与基础验证

## Completed

- Monorepo workspace using pnpm;
- NestJS API application with `GET /health`;
- Next.js web application with a minimal landing page;
- Domain package placeholder for canonical business types;
- PostgreSQL and Redis local development services;
- TypeScript base configuration;
- GitHub Actions CI for typecheck and build;
- No business workflow or database schema was implemented prematurely.

## Verification

Run locally:

```bash
pnpm install
pnpm typecheck
pnpm build
export POSTGRES_USER=pios
export POSTGRES_PASSWORD='set-a-local-password'
export POSTGRES_DB=pios
docker compose up -d
pnpm --filter @pios/api dev
curl http://localhost:3001/health
```

Expected health response contains `"status":"ok"`.

The database password is intentionally supplied through the local environment and is not committed to GitHub.

## Next

Proceed to Domain Model V1（领域模型 V1） and define only the accepted MVP business objects and relationships.
