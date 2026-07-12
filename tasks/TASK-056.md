# TASK-056 — Exception Resolution Amendment（例外解决修订）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-055, Business Dictionary V1.1

## Outcome

The API exposes an amendment preview command:

POST /api/v1/package-versions/amend-preview

It marks one exception resolved in a new source snapshot and records actor, reason, and timestamp. The original snapshot remains unchanged.

## Boundary

The preview must be saved as a new Package Version before it can affect approval or Freeze. Direct historical mutation is prohibited.
