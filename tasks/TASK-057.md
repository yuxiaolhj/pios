# TASK-057 — Persist Amendment as New Version（修订落为新版本）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-056, Package Version API

## Outcome

The API now creates an amended Package Version from a resolved source snapshot:

POST /api/v1/packages/:packageId/versions/amend

The amended version starts in Draft and must pass Submit, Approve, and Freeze again.

## Safety

The original Package Version remains unchanged and queryable. Amendment metadata stays in the new snapshot for audit.
