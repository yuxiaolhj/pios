# TASK-091: Memory Application Adapter Boundary

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-086–090

## Objective（目标）

Ensure `DesignHandoffService` depends on an application port rather than directly binding the in-memory Store, while preserving the current development behavior.

## Delivered（交付）

- Added `MemoryDesignHandoffApplicationAdapter`.
- Rebound `DESIGN_HANDOFF_APPLICATION_PORT` through the adapter in `DesignHandoffModule`.
- Added module assembly coverage proving the application token resolves to the adapter.
- Preserved `PIOS_PERSISTENCE=memory` as the default.
- Preserved the explicit PostgreSQL fail-fast gate; PostgreSQL remains unwired and cannot silently fall back to memory.

## Boundary decision（边界决定）

The adapter is a development-mode implementation of the application port. A future PostgreSQL implementation must satisfy the same application boundary and remain behind the explicit Provider Gate. This task does not enable PostgreSQL or claim end-to-end authorization readiness.

## Verification（核验）

Real CI, JWT/JWKS, PostgreSQL integration, and Provider Conformance remain pending gates.
