# TASK-123 Runbook：真实 JWT/JWKS + PostgreSQL 集成核验

本任务需要专用测试环境，不能用仓库内的默认 memory 配置替代。

## Required test-only configuration

- `PIOS_PERSISTENCE=postgres`
- `PIOS_DESIGN_HANDOFF_PROVIDER=postgres`
- `DATABASE_URL`：专用、可回收的 PostgreSQL 测试数据库
- `AUTH_JWKS_URL`：测试身份提供商 JWKS 地址
- `AUTH_ISSUER`：测试签发者
- `AUTH_AUDIENCE`：测试 API audience

## Verification sequence

1. 在隔离测试环境应用 `0001`–`0004` migrations。
2. 使用测试身份签发 JWT，确认 JWKS 验证成功。
3. 验证授权 Workspace/Project 成员可以读取和写入。
4. 验证非成员请求被拒绝，且不会静默回退到 memory。
5. 运行 PostgreSQL isolation/constraint smoke tests。
6. 清理测试数据并保存 CI 日志摘要。

## Safety

- 禁止填写生产数据库 URL 或生产 JWKS。
- 未提供完整测试配置时，Provider 必须保持阻断；不得把“配置缺失”标记为集成通过。
- 完成后再由维护者决定是否开放显式 PostgreSQL Provider。
