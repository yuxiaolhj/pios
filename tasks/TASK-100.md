# TASK-100: CI TypeScript Error Fixes

**Status（状态）：** Completed（已完成，等待重新运行验证）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #324 full typecheck log

## Fixed（已修复）

- Added stable `apps/api/src/persistence.config.ts` module path.
- Updated Survey Freeze and Design Handoff imports to use the stable path.
- Kept the existing survey-freeze config path available for compatibility.
- Made Design Brief `openQuestions` optional at the application boundary.
- Made the memory adapter default missing `openQuestions` to an empty array.

## Remaining verification（剩余验证）

The CI log also reports `apps/web/src/lib/outbox-sync.ts` callback type errors. That path is not currently readable through the repository file connector, so it will be verified against the next run before changing the web synchronization contract.

Node.js 20 deprecation remains a warning only.

## Safety（安全）

`PIOS_PERSISTENCE=memory` remains the default. PostgreSQL Provider Gate behavior is unchanged.
