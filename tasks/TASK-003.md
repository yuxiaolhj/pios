# TASK-003 — Database Design V1（数据库设计 V1）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-002, Domain Model V1, Workflow Specification V1

## Outcome（成果）

The MVP persistence boundary is defined for BO-001 through BO-029, including identity/version separation, package manifests and freeze, design and asset provenance, material assignments, visualization runs, approvals, decisions, audit, and outbox events.

## Verification（验证）

Review docs/database/database-design-v1.md against:

- Business Dictionary V1.1;
- Domain Model V1;
- Workflow Specification V1;
- PostgreSQL 16 target;
- workspace scope and historical immutability rules.

## Excluded（排除）

BO-030 through BO-049 and Later Phase commercial, production, factory, installation, billing, and autonomous decision tables remain excluded.

## Next（下一步）

Proceed to API Contract V1（API 契约 V1） and the first migration package.
