# TASK-099: CI Lockfile Cache Fix

**Status（状态）：** Completed（已完成，等待重新运行验证）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #319 screenshot

## Root cause（根因）

`actions/setup-node` was configured with `cache: pnpm`, but the repository does not contain `pnpm-lock.yaml`. GitHub therefore stopped the job before dependency installation.

## Fix（修复）

Removed the pnpm cache option from `.github/workflows/ci.yml`. Dependency installation remains:

```bash
pnpm install --frozen-lockfile=false
```

The existing checks and PostgreSQL service remain unchanged.

## Verification status（验证状态）

A new manual Workflow Run is required. The previous failure is understood and fixed, but CI is not yet marked green.

The Node.js 20 deprecation message is a warning from an action runtime and was not the failure cause.
