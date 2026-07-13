# TASK-085 — Design Handoff Application Port（设计交接应用端口）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-084

## Delivered（已完成）

- `DesignHandoffService` 改为依赖 `DesignHandoffApplicationPort` 接口。
- 使用 type-only Store 类型定义当前兼容契约，不引入运行时存储依赖。
- memory Store 继续满足该契约，现有行为和测试不变。
- 为未来 PostgreSQL adapter 替换预留应用层端口。

## Acceptance Criteria（验收标准）

- [x] Service 不再绑定具体 Store 实现。
- [x] memory 模式保持兼容。
- [ ] 将端口统一为异步持久化契约并接入 `DesignHandoffPort`。
- [ ] 完成真实 PostgreSQL Provider wiring 与集成测试。
