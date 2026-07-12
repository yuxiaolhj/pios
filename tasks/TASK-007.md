# TASK-007 — PostgreSQL Repository Adapter（PostgreSQL 持久化适配器）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-006, Migration 0001, Database Design V1

## Outcome（成果）

A PostgreSQL adapter has been added for Survey Activity, Visit, Package Version creation, and Package Version Freeze.

## Guarantees

- parameterized SQL;
- transaction boundaries for version creation and Freeze;
- row locking during version numbering and Freeze;
- exact version references;
- duplicate Freeze returns the existing Freeze record;
- credentials are read from DATABASE_URL and are not committed.

## Current Boundary

The application still defaults to the in-memory adapter for local development. Wiring the PostgreSQL adapter as the production provider, adding authentication, and adding durable Idempotency-Key storage are the next hardening steps.

## Next

Add the production provider switch, durable idempotency table, and integration tests against PostgreSQL.
