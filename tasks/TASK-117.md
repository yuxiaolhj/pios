# TASK-117：Root Provider Selector and Scoped Reads（根模块 Provider 选择器与范围读取整合）

**Status（状态）：** In progress（进行中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-093、TASK-094、TASK-115、TASK-116

## Current slice（本阶段切片）

- 新增 guarded provider selector（受保护的提供器选择器），统一读取 PIOS_PERSISTENCE 与设计交接 Provider 配置。
- 显式 PostgreSQL 配置会先校验必需环境变量；配置不完整时快速失败，不静默回退到 memory（内存）。
- 默认 memory 模式仍返回 memory 选择，不改变现有 AppModule（根模块）运行路径。
- 现有 DesignHandoffModule 在 PostgreSQL 真实应用端口接线完成前继续阻断显式 PostgreSQL 启动。

## Next slice（下一切片）

- 将受保护选择器接入真正的根模块 Provider graph（提供器图）。
- 将 PostgreSQL adapter（适配器）适配到统一应用端口并保持 Workspace/Project scope（范围）校验。
- 增加真实 JWT/JWKS + PostgreSQL integration tests（集成测试）。

## Verification（核验）

- 需要 GitHub Actions CI 核验本阶段改动。
- CI 通过后再推进真实根模块切换；默认 memory 不自动改变。
