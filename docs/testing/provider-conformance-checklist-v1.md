# Provider Conformance Checklist V1

**中文名称：Provider 一致性清单 V1**  
**Status（状态）：** Review（审核中）

## Required Port Methods（必须实现）

Both memory and PostgreSQL providers must implement:

- createActivity;
- createVisit;
- createPackageVersion;
- submitPackageVersion;
- approvePackageVersion;
- freezePackageVersion.

## Required Context（必须携带上下文）

Every mutation must carry:

- workspaceId;
- actorId;
- correlationId;
- idempotencyKey where the command is externally retried.

The current in-memory adapter intentionally ignores persistence context. The PostgreSQL adapter must not infer actor identity from owner or recorder fields.

## Required Semantics（必须保持一致）

- invalid state transitions return the same business error code;
- version numbers are allocated transactionally;
- Freeze is idempotent;
- a Frozen Package Version is immutable;
- duplicate Idempotency-Key replays the original response;
- a key reused with a different request hash returns conflict;
- audit and outbox records are written in the same transaction.

## Switch Gate（切换门槛）

Provider switching is blocked until a disposable PostgreSQL test proves all methods and semantics above. PIOS_PERSISTENCE=postgres must fail fast on missing DATABASE_URL and must never silently use memory.
