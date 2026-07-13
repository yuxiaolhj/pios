# TASK-090: Design Handoff API Contract V1

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Owner（负责人）：** PIOS delivery team  
**Depends on（依赖）：** TASK-082, TASK-083, TASK-089

## Objective（目标）

Publish an implementation-level HTTP contract for the Design Handoff endpoints without changing the frozen product or architecture baselines.

## Delivered（交付）

- Added `docs/api/design-handoff-api-v1.md`.
- Documented Design Package and AI Design Brief request/response shapes.
- Documented JWT actor identity, `X-Workspace-Id`, Workspace membership, and Project membership gates.
- Documented explicit rejection codes and provider no-fallback behavior.
- Documented protected customer content, Frozen source immutability, and AI/human responsibility boundaries.
- Recorded that approval, freeze, and designer readiness remain separate workflow actions.

## Verification（核验）

The contract is aligned with:

- Design Handoff Contract V1（设计交接契约 V1）;
- ADR-006 Design Handoff Provider Gate（设计交接 Provider 安全门）;
- current controller, service, memory store, and PostgreSQL repository boundaries.

Real JWT/JWKS + PostgreSQL end-to-end verification remains a blocking gate and is not claimed complete.
