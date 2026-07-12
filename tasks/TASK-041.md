# TASK-041 — Visit Asset Binding（Visit 资产绑定）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-036, TASK-039, TASK-040

## Outcome

Asset Version registration now requires Visit context and PostgreSQL mode attaches the persisted Asset Version to that Visit.

The Visit UI stores the created Visit ID and sends it with photo registration.

## Safety

PostgreSQL mode refuses registration without identity and Visit context. Asset and measurement records remain scoped to the same field activity.

## Next

Add authenticated Visit measurement persistence and offline capture queue.
