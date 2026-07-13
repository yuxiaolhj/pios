# TASK-109：API Jest TypeScript Configuration（API Jest TypeScript 配置修复）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Scope（范围）：** `apps/api/jest.config.cjs`

## Problem（问题）

CI #383 的 API 单元测试阶段中，12 个测试套件均在加载阶段失败，报错 `Cannot use import statement outside a module`。API package 没有默认 Jest 配置，导致 TypeScript 文件未经过 `ts-jest` 转换。

## Change（变更）

新增 `apps/api/jest.config.cjs`：

- 声明 TypeScript/Javascript 文件扩展名。
- 使用 `ts-jest` 转换 `*.ts` 与 `*.js`。
- 以 Node 测试环境运行 `*.spec.ts` 单元测试。
- 保留既有 `test:e2e` 的独立配置。

## Verification（核验）

等待 GitHub Actions 重新运行；Node.js 20 弃用提示仍为非阻塞警告。
