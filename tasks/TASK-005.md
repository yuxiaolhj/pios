# TASK-005 — Survey to Freeze Vertical Slice（现场勘查到冻结纵向切片）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-004, Database Design V1, Workflow Specification V1

## Outcome（成果）

The first executable persistence slice is defined and committed for:

Customer Workspace → Project → Location → Carrier → Survey Activity → Visit → Package → Package Version → Freeze.

## Delivered（已交付）

- PostgreSQL migration 0001 for the core survey and freeze tables;
- foreign-key scope protection and restrictive historical deletion;
- immutable Package Version trigger after Freeze;
- version uniqueness and manifest hash storage;
- migration validation script;
- no credentials or environment secrets committed.

## Verification（验证）

Set database environment variables locally, apply the migration with the project's chosen migration runner, then verify:

1. a Project cannot reference another Workspace;
2. a Package Version cannot be frozen twice;
3. an already Frozen Package Version cannot be updated or deleted;
4. a Freeze references exactly one Package Version;
5. version numbers are unique per Package.

## Next（下一步）

Implement application commands and API handlers for the same slice without bypassing the database invariants.
