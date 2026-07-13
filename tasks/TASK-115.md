# TASK-115：Isolated PostgreSQL Provider Wiring（隔离式 PostgreSQL 提供器接线）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-093、TASK-094、TASK-114

## Objective（目标）

完成 Design Handoff（设计交接）PostgreSQL 模块内部的真实 Provider graph（提供器图）接线，同时保持默认 memory Provider（内存提供器）不变。

## Delivered（交付）

- PostgreSQL gate（闸门）在显式选择 PostgreSQL 后校验完整数据库与 JWT/JWKS 配置。
- 配置完整时注册：
  - `PostgresDesignHandoffRepository`（PostgreSQL 设计交接仓储）
  - `DESIGN_HANDOFF_PORT`（设计交接仓储端口）
  - `PostgresDesignHandoffApplicationAdapter`（PostgreSQL 应用适配器）
- 配置缺失或未显式选择 PostgreSQL 时继续快速失败。
- 模块测试覆盖成功组装、配置缺失阻断和 memory 模式隔离。
- 配置测试改用 canonical `persistence.config.ts`（唯一持久化配置源）。

## Safety Boundaries（安全边界）

- `AppModule` 尚未切换到 PostgreSQL 模块。
- `PIOS_PERSISTENCE=memory` 仍是默认值。
- 不存在静默回退到内存仓储。
- 下一步必须完成统一异步应用端口、范围读取和真实 JWT/JWKS 集成后，才允许根模块选择 PostgreSQL。
