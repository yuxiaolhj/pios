# TASK-086 — Explicit Application Port Injection（应用端口显式注入）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-085

## Delivered（已完成）

- 为 `DesignHandoffApplicationPort` 增加 Nest token。
- `DesignHandoffService` 使用 `@Inject(DESIGN_HANDOFF_APPLICATION_PORT)`。
- `DesignHandoffModule` 通过 `useExisting` 将 memory Store 绑定到应用端口。
- 修复 TypeScript interface 擦除后可能导致的运行时依赖解析失败。
- 默认 memory Provider 和 PostgreSQL runtime gate 保持不变。

## Acceptance Criteria（验收标准）

- [x] 应用服务可由 Nest 正确解析依赖。
- [x] memory Store 作为默认端口实现。
- [ ] 未来 PostgreSQL adapter 可替换该 token。
- [ ] 完成 Provider conformance 和启动集成测试。
