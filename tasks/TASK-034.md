# TASK-034 — Asset Version Registration（资产版本登记）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-033, Migration 0003

## Outcome

The storage API now verifies an uploaded object with HeadObject before returning an immutable Asset Version registration result.

Endpoint:

POST /api/v1/storage/assets/:assetId/versions

Validation includes:

- private bucket object exists;
- image MIME type;
- declared byte size matches remote metadata;
- generated Asset Version ID;
- storage key and content hash retained.

## Boundary

The result is not yet persisted to PostgreSQL. The next slice connects registration to digital_assets and asset_versions tables.
