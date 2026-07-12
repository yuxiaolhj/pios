# TASK-019 — JWT/JWKS Authentication Guard（JWT/JWKS 认证守卫）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-018, API Contract V1

## Outcome

A provider-neutral JWT guard validates Bearer tokens against a remote JWKS endpoint in PostgreSQL mode.

## Required Configuration

- AUTH_JWKS_URL;
- AUTH_ISSUER;
- AUTH_AUDIENCE.

Missing configuration fails mutating requests with an authentication error. Memory mode bypasses the guard for local development.

## Claims

The validated token supplies the actor subject and optional workspace memberships. Client headers remain context selectors and are not identity proof.

## Remaining

Permission policy enforcement and cross-workspace authorization tests remain before the PostgreSQL Provider becomes the production default.
