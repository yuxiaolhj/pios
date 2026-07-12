# TASK-012 — Persistence Provider Switch Plan（持久化 Provider 切换方案）

**Status（状态）：** In Progress（进行中）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-011, Database Design V1, API Contract V1

## Outcome

The production provider switch gates, configuration, identity requirements, and rollback strategy are documented.

## Why Not Switched Yet

The current command service still depends directly on the in-memory repository. Switching immediately would bypass the repository port extraction and real end-to-end verification.

## Next Implementation

1. extract the repository port;
2. adapt memory and PostgreSQL implementations to the same contract;
3. wire the provider by PIOS_PERSISTENCE;
4. require workspace and actor identity context;
5. run disposable PostgreSQL end-to-end tests;
6. enable postgres mode only after all gates pass.
