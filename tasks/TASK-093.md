# TASK-093: Async PostgreSQL Application Adapter

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-091, TASK-092

## Objective（目标）

Create the explicit asynchronous application adapter needed to connect the existing scoped PostgreSQL repository to the Design Handoff application boundary later.

## Delivered（交付）

- Added `PostgresDesignHandoffApplicationAdapter`.
- Added explicit `DESIGN_HANDOFF_PORT` Nest injection.
- Preserved Workspace/Project/Package scope inputs without rewriting them.
- Added async delegation coverage for package, brief, package-read, and brief-list operations.

## Safety boundaries（安全边界）

- The adapter is not registered in the production module yet.
- `PIOS_PERSISTENCE=memory` remains the default.
- Explicit PostgreSQL mode remains fail-fast until the complete provider graph, JWT/JWKS integration, and conformance gates are ready.
- No claim is made that PostgreSQL or CI is currently green.
