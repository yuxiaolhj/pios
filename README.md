# PIOS

**Project Intelligence Operating System**  
项目智能操作系统（开发代号）

PIOS 是一套面向广告制作与空间视觉交付团队的 AI 辅助工作平台。项目从文化墙业务切入，目标是把客户需求、现场勘查、平面设计、实景效果图、版本确认和后续交付组织成可追溯、可复用的标准流程。

> 核心理念：设计稿是事实，AI 负责真实呈现与工作辅助，不擅自修改客户已经确认的内容。

PIOS 当前首先服务内部团队。待真实项目验证核心闭环后，再评估对外 SaaS 化、报价生产、工厂协同和安装交付能力。

## 项目愿景

让缺少专业三维效果图设计师的小微广告公司、图文店和设计工作室，也能高效完成可信的项目提案，并逐步沉淀自己的客户资产、项目经验和行业知识。

长期希望打通：

```text
业务意图
→ 需求澄清
→ 现场勘查
→ 平面设计
→ 实景效果图
→ 客户确认
→ 报价与生产
→ 安装验收
→ 售后与经验沉淀
```

## 当前目标

第一阶段聚焦两个直接价值：

1. 将已定稿的平面设计稿准确映射到真实现场照片，生成可用于提案的效果图。
2. 将现场信息和设计输入结构化交接给设计师，减少遗漏、错误版本和重复口头沟通。

产品是否成功，以真实业务改善衡量，包括：

- 平面稿文字、Logo、布局和设计元素的一致性；
- 效果图的材质稳定性和现场可信度；
- 现场照片、尺寸、范围及客户要求的完整度；
- 设计师收到交接后需要补问的信息量；
- 因错误版本或沟通遗漏造成的返工次数；
- 完成一套客户提案所需的时间和成本。

## MVP 范围

MVP 必须覆盖两条相互衔接的核心链路。

### A. 现场到设计交接

```text
创建客户工作空间
→ 创建项目
→ 建立位置与载体
→ 手机现场采集照片、尺寸和要求
→ 形成并审核现场勘查包
→ 冻结正式版本
→ 自动生成设计任务包
→ 设计师查看并确认能否开始设计
```

主要能力：

- Customer Workspace（客户长期工作空间）；
- Project（单次完整业务交付）；
- Location Tree（园区、楼栋、楼层、空间等灵活位置树）；
- Carrier（背景墙、门牌、导视牌等物理载体）；
- Survey Activity 与多次 Visit；
- 现场照片、尺寸、障碍物、客户要求和实施范围；
- Package 的审核、冻结和不可变版本；
- AI 生成的 Design Brief，以及人工复核。

### B. 平面设计到实景效果图

```text
上传现场照片
→ 标定目标载体与透视
→ 上传定稿平面设计预览图
→ 标注区域的材质与工艺
→ 生成预览效果图
→ 一致性检查
→ 人工审核
→ 输出正式提案效果图
```

MVP 优先接收 PNG/JPG 设计预览图；CDR/AI 源文件可作为可选归档资产保存，但首版不承诺解析其内部对象。具体图像生成技术路线须先通过独立技术验证。

### 暂不纳入 MVP

- 完整空间三维重建和自由漫游；
- 在线矢量设计编辑器；
- 自动解析所有 CDR/AI 版本；
- 全自动报价、BOM 和施工图；
- 工厂竞价、物流和安装派单；
- 多租户计费与公开 SaaS；
- 无人工复核的自主决策或生产下单。

## 核心原则

1. **客户确认内容只读**：AI 不得修改客户原文、Logo、已确认版式或关键设计元素。
2. **AI 提建议，人做决策**：预算、交期、范围、定稿、材质工艺和生产下单必须由授权人员确认。
3. **唯一有效事实**：系统必须明确当前生效的资料和版本，同时完整保留历史。
4. **历史优先**：冻结版本不可覆盖；更正通过新版本、替代关系和审计记录完成。
5. **承诺优先**：工作排序优先保护已向客户作出的交付承诺，而非单纯按金额排序。
6. **只有冻结工作包才能正式流转**：草稿可以修改，正式下游必须引用具体冻结版本。
7. **物理世界与设计世界分离**：Location/Carrier 表示现实对象；Canvas/Region 表示可变化的设计。
8. **AI 可以失效，业务不能停摆**：所有 AI 能力必须有人工降级路径。
9. **架构边界通用，MVP 实现具体**：保持可扩展性，但不为遥远需求过度设计。
10. **真实项目驱动迭代**：以内部 Alpha 项目验证结果决定后续功能。

## 架构概览

MVP 采用**模块化单体（Modular Monolith）**，保持清晰领域边界，但以单一应用体系部署，避免微服务带来的额外运维复杂度。

```text
Web 管理端 / 移动现场端
             │
             ▼
        Application API
             │
             ▼
┌──────────────────────────────────┐
│     Project Intelligence Core    │
│                                  │
│ Workspace  Project   Space       │
│ Survey     Package   Design      │
│ Decision   Exception Knowledge   │
└──────────────────────────────────┘
             │
      ┌──────┴──────┐
      ▼             ▼
 AI Orchestration  Infrastructure
 Context Compiler  PostgreSQL
 Model Gateway     Object Storage
 Background Jobs  Redis / Queue
```

关键模型：

```text
Customer Workspace
├── Customer Profile
├── Contacts and Collaboration Profile
├── Location Tree
├── Customer Content Assets
└── Projects

Project
├── Facts / Commitments / Assumptions / Decisions
├── Activities
├── Packages and Frozen Versions
├── Events / Exceptions / Changes
└── Audit History

Physical Tree                 Design Tree
Workspace                     Carrier
└── Location                  └── Canvas
    └── Carrier                   └── Region
```

建议技术基线（启动任务确认后落地）：

- TypeScript；
- NestJS 后端；
- Next.js + React Web/PWA；
- PostgreSQL；
- S3 兼容对象存储；
- Redis 用于缓存、锁和后台任务协调；
- Transactional Outbox 保证业务事件可靠投递；
- 统一 Model Gateway 和 Context Contract 管理 AI 调用。

## 预期仓库结构

```text
pios/
├── AGENTS.md
├── MASTER_PLAN.md
├── README.md
├── apps/
│   ├── api/
│   ├── worker/
│   ├── web/
│   └── mobile-pwa/
├── packages/
│   ├── contracts/
│   ├── domain/
│   ├── database/
│   ├── auth/
│   ├── ai-gateway/
│   ├── observability/
│   ├── testing/
│   └── config/
├── docs/
│   ├── business/
│   ├── architecture/
│   ├── adr/
│   ├── product/
│   ├── engineering/
│   ├── ai/
│   └── testing/
└── tasks/
    ├── TASK-000.md
    └── ...
```

该结构是目标结构；在 `TASK-000` 初始化前，不要求手工创建所有目录。

## 文档结构

Git 仓库中的文档是项目的唯一正式依据。ChatGPT 项目用于讨论、决策和协作，不替代版本化文档。

计划维护：

```text
docs/
├── business/
│   ├── business-dictionary.md
│   └── canonical-workflow.md
├── architecture/
│   ├── architecture-baseline-v1.md
│   ├── domain-model.md
│   ├── core-er-model.md
│   ├── event-model.md
│   ├── context-contract.md
│   └── permission-model.md
├── adr/
│   └── ADR-*.md
├── product/
│   ├── mvp-scope.md
│   └── alpha-playbook.md
├── engineering/
│   ├── development-standards.md
│   ├── testing-strategy.md
│   └── backup-recovery.md
└── ai/
    ├── model-routing.md
    └── evaluation.md
```

文档状态统一为：

```text
Draft → Review → Accepted → Deprecated / Archived
```

只有 `Accepted` 文档可作为开发依据。重要架构变更必须通过 ADR 记录原因和影响。

## ChatGPT + Codex 开发流程

项目采用“一人业务负责人 + AI 产品/架构协作 + Codex 工程执行”的方式推进。

### 分工

- **产品负责人（用户）**：提供真实业务、决定范围、验收功能和批准重大变更。
- **ChatGPT 协作线程**：整理需求、维护架构、拆解任务、制定验收标准和复盘问题。
- **Codex**：读取仓库文档和 `AGENTS.md`，直接编辑代码、运行测试并汇报结果。

### 单任务闭环

```text
选择一个编号任务
→ 核对 Accepted 文档和 ADR
→ Codex 实现并运行测试
→ 查看 diff、测试结果和遗留问题
→ 业务验收
→ Commit / Push
→ 更新 MASTER_PLAN
→ 进入下一任务
```

每个开发任务必须包含：

- 目标和业务价值；
- 架构依据；
- 允许修改与禁止修改的范围；
- 实现要求；
- 测试要求；
- 验收标准；
- 完成后必须汇报的内容。

不要一次性要求 Codex 生成整个系统。任务应足够小、可测试、可回滚。

## 分支策略

初期采用简单的 GitHub Flow：

```text
main
feature/*
fix/*
chore/*
docs/*
```

规则：

- `main` 始终保持可构建、可部署；
- 不直接向 `main` 提交大改动；
- 每个任务使用独立分支；
- 合并前必须查看 diff 并通过相关测试；
- 数据库迁移、权限、冻结逻辑和 AI 数据边界需要额外审查；
- Commit 信息应说明完成的任务编号，例如 `feat(TASK-012): add survey visits`。

个人开发阶段可以由同一人完成审查，但仍要保留 Pull Request 或明确的变更记录。

## 编码原则

- Business first, code second；
- 领域术语统一引用 Business Dictionary，不自行创造同义词；
- 表现层不得直接访问数据库；
- 领域实体不得依赖 Web 框架；
- 跨模块通过公开应用接口或领域事件协作；
- 关键状态变化使用业务命令，不允许普通 `PATCH` 绕过规则；
- 所有写操作考虑幂等、权限、审计和并发；
- Frozen Package Version 不可修改；
- 客户内容资产只读，AI 不得改写；
- AI 输出必须结构化、可追溯并标记置信度；
- AI 不直接写入核心事实；
- AI 失败必须允许人工继续；
- 敏感客户资料不得进入普通日志；
- 每个功能同时提交测试和文档更新；
- 不在当前任务中顺手扩展 MVP 范围。

## 路线图

### Phase 0：项目启动与技术验证

- 文档基线与 `AGENTS.md`；
- Monorepo 和基础 CI；
- 登录、权限、文件上传、审计和 Worker；
- 移动弱网上传技术验证；
- Package Freeze 并发验证；
- Design Brief 质量验证；
- 场景合成可行性验证。

### Phase 1：内部 MVP

- Customer Workspace 与 Project；
- Location Tree 与 Carrier；
- 移动 Survey 工作台；
- Survey Package 审核、冻结和版本；
- Design Package 与 AI Design Brief；
- 平面稿到现场效果图的预览闭环；
- 内部 Alpha 试点。

### Phase 2：设计确认与提案

- Change Request 和反馈轮次；
- 设计版本与客户正式确认；
- 效果图一致性检查和多质量等级；
- 提案包和 PDF 输出；
- 案例与设计资产复用。

### Phase 3：生产与安装交付

- 材质工艺规划；
- BOM 与报价辅助；
- 工厂询价和生产状态；
- 安装任务包、进度和验收；
- 售后与项目复盘。

### Phase 4：对外 SaaS 与行业网络

- 多租户和订阅计费；
- 企业权限和数据隔离；
- 工厂、安装团队与供应链网络；
- 匿名行业经验模式；
- 更完整的知识与决策辅助。

## Getting Started

当前仓库处于文档启动阶段。第一步不是手工安装全部技术依赖，而是完成正式启动包并执行 `TASK-000`。

### 前置准备

- GitHub 私有仓库；
- GitHub Desktop 或 Git；
- VS Code；
- ChatGPT 项目；
- 可使用 Codex 的账号；
- macOS 开发电脑。

### 现在应做

1. 将本文件保存为仓库根目录 `README.md`。
2. Commit 并 Push：

   ```text
   docs: add initial PIOS README
   ```

3. 下一步创建：

   ```text
   AGENTS.md
   MASTER_PLAN.md
   docs/architecture/architecture-baseline-v1.md
   tasks/TASK-000.md
   ```

4. 在上述规则文件完成前，不让 Codex 自由初始化整套业务系统。
5. `TASK-000` 将负责创建工程骨架、开发环境、基础 CI 和验证命令。

### 未来本地启动方式

工程初始化后，本节将更新为真实命令，例如：

```bash
git clone <repository-url>
cd pios
cp .env.example .env
<install-command>
<database-setup-command>
<dev-command>
```

在 `TASK-000` 确定包管理器、容器方案和运行脚本前，不在 README 中虚构这些命令。

## 项目状态

```text
阶段：Documentation Baseline / Pre-Sprint 0
目标用户：内部团队
当前重点：正式文档、工程骨架与关键技术验证
产品代号：PIOS（后续商业名称待定）
```

## 保密与使用

当前项目包含公司业务流程、架构方案和未来可能涉及的客户资料，仓库应保持私有。正式许可证、知识产权和对外开源策略将在产品化前另行确定。

---

PIOS 当前最重要的不是一次生成全部功能，而是通过真实项目逐步验证：系统是否能准确保存现场事实、保护客户确认内容、稳定生成效果图，并让团队更少遗漏、更少返工、更快完成可信提案。
