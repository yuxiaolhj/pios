# TASK-022 — Authorization Guard Tests（授权守卫测试）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-021, Authentication Boundary V1

## Coverage

- workspace membership denial;
- workspace membership approval;
- missing command permission;
- permitted Freeze command.

These tests exercise production-mode authorization decisions without requiring an external identity provider. JWT signature verification remains covered by the JWKS guard configuration and should be tested with provider-issued fixtures in deployment integration tests.
