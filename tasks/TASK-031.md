# TASK-031 — Site Capture API（现场采集 API）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-030, API Contract V1

## Outcome

The API now exposes development-mode commands for:

- POST /api/v1/visits/:visitId/measurements;
- POST /api/v1/visits/:visitId/assets.

Measurements record target, value, unit, method, and confidence. Asset registration records exact asset/version IDs and file metadata.

## Boundary

The current store is in-memory. The next object-storage slice will replace it with PostgreSQL persistence and signed upload URLs.
