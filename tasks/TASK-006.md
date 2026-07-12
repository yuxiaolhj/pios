# TASK-006 — Application Commands and API Handlers（应用命令与 API 处理器）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-005, API Contract V1

## Outcome（成果）

The Survey → Package Version → Freeze slice now has executable NestJS application commands and HTTP handlers.

## Endpoints

- POST /api/v1/projects/:projectId/survey-activities
- POST /api/v1/survey-activities/:activityId/visits
- POST /api/v1/packages/:packageId/versions
- POST /api/v1/package-versions/:versionId/submit
- POST /api/v1/package-versions/:versionId/approve
- POST /api/v1/package-versions/:versionId/freeze

The current repository is an in-memory development adapter. It is intentionally not a replacement for the PostgreSQL migration. The next implementation step is a PostgreSQL repository adapter with transaction and idempotency support.

## Verification

Run the API and exercise the state sequence:

1. create activity;
2. record visit;
3. create package version;
4. submit;
5. approve;
6. freeze;
7. repeat freeze and verify the command is rejected.

## Boundary

The adapter does not implement authentication, authorization, or production persistence yet. Those remain required before real customer data is used.
