# PIOS Local Verification V1

**中文名称：PIOS 本地验证手册 V1**

## 1. Install（安装）

```bash
pnpm install
```

## 2. Start Dependencies（启动依赖）

Set local environment variables, then start PostgreSQL and Redis:

```bash
export POSTGRES_USER=pios
export POSTGRES_PASSWORD='choose-a-local-password'
export POSTGRES_DB=pios
docker compose up -d
```

## 3. Apply Migrations（执行迁移）

```bash
psql "$DATABASE_URL" -f packages/database/migrations/0001_mvp_survey_freeze.sql
psql "$DATABASE_URL" -f packages/database/migrations/0002_idempotency.sql
```

## 4. Verify（验证）

```bash
pnpm typecheck
pnpm build
pnpm --filter @pios/api test:e2e
DATABASE_URL="$DATABASE_URL" pnpm --filter @pios/api test:postgres
```

## 5. Run API（启动 API）

Memory mode:

```pnpm --filter @pios/api dev
```

PostgreSQL mode:

```PIOS_PERSISTENCE=postgres DATABASE_URL="$DATABASE_URL" pnpm --filter @pios/api dev
```

PostgreSQL mode must fail fast when DATABASE_URL is missing and must never silently fall back to memory.
