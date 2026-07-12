# PIOS Architecture Baseline V1.1

**中文名称：PIOS 架构基线 V1.1**  
**Version（版本）：** 1.1.0  
**Status（状态）：** Accepted  
**Project Code Name（项目代号）：** PIOS  
**Document Type（文档类型）：** Architecture Baseline（架构基线）  
**Baseline Source（基线来源）：** Architecture Baseline V1.0.0 Accepted  
**Prepared Date（整理日期）：** 2026-07-11
**Accepted Date（接受日期）：** 2026-07-11  
**Accepted By（接受人）：** Product Owner（产品负责人）  
**Supersedes（替代版本）：** Architecture Baseline V1.0.0

---

## 1. Purpose and Authority（目的与效力）

This document defines the mandatory architecture baseline for PIOS. It governs domain modeling, versioning, information ownership, AI boundaries, technical structure, and development decisions.

本文定义 PIOS 的强制架构基线，用于约束领域建模、版本管理、信息归属、AI 边界、技术结构和开发决策。

Only an `Accepted` version may be used as an authoritative development basis. Changes to an accepted architecture rule require an Architecture Decision Record (ADR).

只有状态为 `Accepted（已接受）` 的版本才能作为正式开发依据。修改已接受的架构规则必须建立 Architecture Decision Record（架构决策记录，ADR）。

---

## 2. Project Definition（项目定义）

PIOS (Project Intelligence Operating System) is an AI-assisted project operating platform for businesses delivering customized physical environments, including corporate culture spaces, exhibition spaces, commercial displays, signage, and related design-to-delivery projects.

PIOS（Project Intelligence Operating System，项目智能操作系统）是一套面向定制化实体空间交付企业的 AI 辅助项目操作平台，首期覆盖企业文化空间、展览展示空间、商业展示、标识导视及相关设计交付项目。

PIOS transforms fragmented communication, scattered customer materials, informal handoffs, version confusion, and experience-dependent execution into a structured, traceable, version-controlled, and knowledge-preserving workflow.

PIOS 旨在把碎片化沟通、分散的客户资料、非正式交接、版本混乱和依赖个人经验的执行方式，转化为结构化、可追溯、受版本控制且能够沉淀知识的工作流程。

### 2.1 Core Objective（核心目标）

> Ensure that every project can move from customer requirements to final delivery through a reliable, version-controlled, and knowledge-preserving workflow.

确保每个项目都能通过可靠、受版本控制并可沉淀知识的工作流程，从客户需求走向最终交付。

### 2.2 Product Positioning（产品定位）

PIOS is not merely a project management system. It is project intelligence infrastructure combining:

- Customer and project information management;
- Field survey management;
- Design collaboration;
- Version and freeze control;
- Decision, change, event, and audit tracking;
- AI-assisted information processing;
- Enterprise knowledge accumulation.

PIOS 不只是项目管理系统，而是融合客户与项目信息、现场勘查、设计协作、版本冻结、决策与变更追踪、AI 信息处理和企业知识沉淀的项目智能基础设施。

---

## 3. MVP Boundary（MVP 边界）

### 3.1 MVP Core Workflow（MVP 核心流程）

```text
Customer Workspace（客户工作空间）
→ Project（项目）
→ Location / Carrier（位置 / 载体）
→ Survey Activity（现场勘查活动）
→ Survey Package（现场勘查包）
→ Package Freeze（资料包冻结）
→ Design Package（设计任务包）
→ AI Design Brief（AI 设计简报）
→ Design Execution（设计执行）
→ Real-scene Visualization（实景效果图）
→ Human Review（人工审核）
```

The MVP must validate two connected business loops:

1. Field survey to structured designer handoff.
2. Approved flat design to fidelity-protected real-scene visualization.

MVP 必须验证两个相互衔接的业务闭环：现场勘查到结构化设计交接，以及客户确认平面稿到受一致性保护的实景效果图。

### 3.2 MVP Non-Goals（MVP 非目标）

The following are not part of the first MVP:

- Full free-roaming 3D reconstruction;
- Online CAD or vector design editing;
- Guaranteed parsing of every CDR/AI source-file version;
- Fully automatic quotation, BOM, construction drawing, or production release;
- Factory bidding, logistics, and installation dispatch;
- Public multi-tenant SaaS and billing;
- Autonomous AI approval or production decisions.

---

## 4. Mandatory Architecture Principles（强制架构原则）

### 4.1 Business First（业务优先）

Architecture, database structures, APIs, and interfaces must represent real business concepts and workflows. Technical convenience must not distort the business model.

### 4.2 Single Source of Truth（单一事实来源）

Every important fact must have one authoritative owner. The system must clearly distinguish the current valid truth from historical records.

### 4.3 Truth Before Automation（事实优先于自动化）

The system must distinguish confirmed facts, commitments, assumptions, pending decisions, and AI suggestions. Automation must never silently convert a suggestion into a business fact.

### 4.4 Version Before Modification（修改之前先版本化）

Important information is version-controlled. Historical information must never be silently overwritten. A meaningful correction requires a new version or traceable change record containing reason, author, and timestamp.

### 4.5 Freeze Before Formal Execution（正式执行之前先冻结）

Formal downstream work must reference a specific frozen upstream package version. A frozen version is immutable. Later changes create a new version and preserve replacement relationships.

### 4.6 Human Decision Authority（人类决策权）

AI may extract, classify, summarize, analyze, identify risks, generate drafts, and propose actions. AI may not approve scope, commitments, budget, final design, material decisions, production release, or delivery acceptance.

### 4.7 Explicit State Management（显式状态管理）

Business states must be explicit and machine-readable. Critical state must not exist only in chat messages, comments, personal notes, or undocumented assumptions.

### 4.8 Traceability and Audit（可追溯与审计）

Every important action must answer: who acted, when, against which source version, what changed, and why it changed.

### 4.9 Customer Content Protection（客户内容保护）

Customer-approved text, logos, layouts, and key design elements are protected facts. AI and automated workflows must not alter them without explicit authorized confirmation.

### 4.10 Commitment First（承诺优先）

Work prioritization must protect existing customer commitments, deadlines, and delivery risk. Project value alone must not automatically override an earlier valid commitment.

### 4.11 AI Failure Must Not Stop Business（AI 失效不阻断业务）

Every AI-assisted capability must provide a human fallback path. AI unavailability must not prevent authorized users from continuing the business workflow.

### 4.12 Controlled Complexity（受控复杂度）

The MVP prioritizes clarity, reliability, maintainability, and validation. Premature microservices, unnecessary automation, and speculative over-engineering are prohibited.

---

## 5. Domain Architecture（领域架构）

### 5.1 Customer Workspace（客户工作空间）

Customer Workspace is the long-term customer relationship and data-isolation boundary. It owns the customer profile, contacts, collaboration context, customer assets, reusable knowledge, and multiple Projects.

### 5.2 Project（项目）

Project is the lifecycle root and primary execution unit for one complete customer delivery objective. A Project belongs to exactly one Customer Workspace and owns its scope, timeline, commitments, responsibilities, activities, packages, events, changes, and audit history.

Project must not be treated as a synonym for every business document called an “order.” A customer purchase order, quotation, internal production order, factory procurement order, or installation work order may be a subordinate record of one Project. The exact meaning and cardinality of each Order type must be defined in Business Dictionary（业务词典） and Domain Model（领域模型） before implementation.

一个完整的客户交付目标作为一个 Project（项目）管理。客户采购订单、报价单、内部生产单、工厂采购单和安装派工单等，不与 Project 自动等同，可以作为 Project 下属的业务记录。各种 Order（单据）的定义和数量关系必须在开发前由业务词典和领域模型明确。

### 5.3 Space Dual Tree Model（空间双树模型）

Physical reality and design representation are separate models.

```text
Physical Tree（物理树）
Customer Workspace → Project → Location → Carrier

Design Tree（设计树）
Carrier → Canvas → Region → Element
```

- Location（位置）represents a real physical area.
- Carrier（载体）represents a physical implementation target.
- Canvas（画布）represents the design surface attached to a Carrier.
- Region（区域）represents a material, process, or semantic subdivision.
- Element（元素）represents protected or editable design content.

Survey history must not be changed merely because a design changes.

### 5.4 Survey（现场勘查）

Survey records physical reality, including visits, photos, measurements, existing conditions, obstacles, customer requirements, constraints, and missing information. Survey does not directly modify design.

### 5.5 Package and Version（资料包与版本）

Package is a controlled handoff boundary. Package Version combines explicit source versions of survey data, customer assets, scope, requirements, decisions, and constraints.

The lifecycle is:

```text
Draft（草稿） → Review（审核） → Approved（已批准） → Frozen（已冻结）
```

A Frozen Package Version is immutable and becomes an official input for downstream work.

Freeze does not prevent correction. A frozen version must never be edited in place, but an authorized user may create a Correction Version（纠错版本） or successor version with an explicit reason and replacement relationship.

Where applicable, a frozen version may later be marked:

- `Superseded`（已被替代）when a newer valid version replaces it;
- `Revoked`（已撤销）when it must no longer be used;
- `Invalidated`（已失效）when a proven defect makes downstream use unsafe.

These states do not erase history. Downstream work that references an affected version must remain traceable and must receive an explicit impact decision. Privacy or legal deletion must use a controlled redaction or deletion workflow with an audit record rather than an undocumented destructive update.

### 5.6 Design（设计）

Design must reference a specific Frozen Package Version and specific customer content versions. Design outputs create new versions rather than overwrite history.

### 5.7 Decision, Change, Exception, and Audit（决策、变更、异常与审计）

Material decisions, scope changes, exceptions, and corrections must be explicit records. They must preserve source, reason, responsible person, affected versions, status, and timestamps.

### 5.8 Approval Authority（批准权限）

Important transitions must identify an authorized human approver. Creating content, reviewing content, approving it, freezing it, revoking it, and releasing it are distinct business actions even when one person performs several roles in the initial internal MVP.

The system must record the acting user, role or authority, decision, timestamp, source version, and optional reason. AI, background workers, and external integrations may prepare or request an approval but may never impersonate the human approver.

At minimum, explicit authority is required for:

- Package approval and freeze;
- Customer-content confirmation;
- Design finalization;
- Material or process confirmation;
- Scope, budget, and delivery-commitment changes;
- Revocation or invalidation of an official version;
- Formal proposal output and future production release.

### 5.9 Mandatory Domain Principles（强制领域原则）

1. Business concepts are modeled explicitly.（业务概念必须显式建模。）
2. Historical records are never overwritten.（历史记录永远不能被覆盖。）
3. Current truth and historical truth are separated.（当前事实与历史事实必须分离。）
4. Physical reality and design representation are separated.（物理现实与设计表达必须分离。）
5. AI suggestions never replace business decisions.（AI 建议永远不能代替业务决策。）
6. Frozen versions are immutable.（冻结版本不可变。）
7. Cross-domain changes must be traceable.（跨领域变更必须可追溯。）

---

## 6. Event-Driven Traceability（事件驱动的可追溯性）

PIOS uses domain events for important completed business facts and reliable internal integration. Initial core events include:

- `ProjectCreated`（项目已创建）;
- `SurveyCompleted`（现场勘查已完成）;
- `PackageFrozen`（资料包已冻结）;
- `DesignBriefGenerated`（设计简报已生成）;
- `DesignStarted`（设计已开始）;
- `DesignSubmitted`（设计已提交）;
- `DecisionApproved`（决策已批准）;
- `ChangeRequested`（变更已提出）.

Detailed event payloads, producers, consumers, idempotency, and failure handling belong in Event Model（事件模型） and API/Event Contracts（API/事件契约）.

### 6.1 Reliable Event Rules（可靠事件原则）

- Events describe completed business facts and are append-only.
- Event publication must be atomic with the corresponding business write, using Transactional Outbox or an equivalent accepted mechanism.
- Consumers must be idempotent and tolerate duplicate delivery.
- Event schemas must be versioned and backward-compatible within a supported window.
- Failed processing must remain visible and retryable; silent event loss is prohibited.
- Replaying an event must not bypass current authorization or create duplicate business facts.

---

## 7. AI Architecture and Governance（AI 架构与治理）

### 7.1 Allowed AI Responsibilities（允许的 AI 职责）

- Speech transcription and information extraction;
- Classification and summarization;
- Design Brief draft generation;
- Image classification suggestions;
- Risk and missing-information identification;
- Similar-case retrieval;
- Visualization draft generation and consistency checking.

### 7.2 Prohibited AI Actions（禁止的 AI 行为）

AI must not:

- Change core business facts directly;
- Modify customer-approved text, logos, layout, or key elements;
- Approve decisions or package freezes;
- Change project scope or commitments;
- Release production orders;
- Hide uncertainty or source provenance.

### 7.3 Context and Output Requirements（上下文与输出要求）

AI calls must use controlled context assembled from explicit source versions. AI output must be structured, traceable, confidence-aware, and marked as a proposal until authorized confirmation.

### 7.4 Visualization Architecture（效果图生成架构）

Real-scene visualization is a controlled derived-output pipeline, not an unconstrained image-generation task.

The pipeline must follow:

```text
Frozen Inputs（冻结输入）
→ Carrier Geometry and Perspective（载体几何与透视）
→ Protected Content Layers（受保护内容层）
→ Region Material Parameters（区域材质参数）
→ Controlled Rendering / Generation（受控渲染或生成）
→ Automated Consistency Checks（自动一致性检查）
→ Human Review（人工审核）
→ Approved Proposal Asset（已批准提案资产）
```

Mandatory rules:

1. **Geometry before generation（几何优先）**: carrier boundary, scale, perspective, occlusion, and orientation must be established before material or lighting synthesis.
2. **Protected content layers（受保护内容层）**: approved text, logos, layout, proportions, and key elements must be preserved as protected source content and must not be freely redrawn by a generative model.
3. **Controlled material rendering（受控材质渲染）**: material appearance must reference versioned Material Definitions（材料定义） and explicit region assignments rather than prompt text alone.
4. **Derived output only（仅作为派生输出）**: a generated visualization never replaces its site photo, approved design, geometry, material configuration, or decision records.
5. **Quality gate before release（发布前质量闸门）**: an output cannot become an Approved Proposal Asset until automated checks and authorized human review pass.
6. **Full provenance（完整来源追踪）**: the output must reference all input asset versions, geometry version, material configuration, model/provider version, workflow version, relevant generation parameters, post-processing record, reviewer, and approval decision.
7. **Failure containment（失败隔离）**: failed, partial, unsafe, or low-confidence output remains a Draft Derived Asset and cannot silently enter a formal proposal.

Detailed fidelity metrics, masks, OCR/logo comparison, geometry validation, material evaluation, and acceptance thresholds belong in AI Generation Specification（AI生成规范） and Testing Strategy（测试策略）.

### 7.5 Model and Provider Independence（模型与供应商隔离）

Application modules must not depend directly on one AI provider. Model Gateway（模型网关） owns provider adapters, routing, timeout, cost metadata, safety handling, and provider-specific request translation. Switching providers must not change core business facts or asset identities.

Prompts, workflow definitions, evaluation versions, and model routing decisions must be versioned configuration. Secrets and provider credentials must never be stored in prompts, business records, client applications, or ordinary logs.

---

## 8. Digital Asset Architecture（数字资产架构）

Digital Asset（数字资产）is a first-class domain capability. Files must not be identified or related only by filename or storage path.

### 8.1 Asset Classes（资产分类）

- `Original Asset`（原始资产）: site photos, customer documents, logos, brand files, and received source files;
- `Working Asset`（工作资产）: editable drafts and intermediate design files;
- `Approved Asset`（已确认资产）: customer-confirmed or internally approved official input;
- `Derived Asset`（派生资产）: thumbnails, previews, converted files, AI outputs, and PDFs;
- `Archived Asset`（归档资产）: retained project records no longer active in the working flow.

Asset class, approval state, and lifecycle state are separate concepts.

### 8.2 Asset Identity and Versioning（资产身份与版本）

Every asset must have a stable identifier, owner scope, media type, size, checksum, creation source, creator, timestamps, lifecycle state, and explicit version or revision relationship where applicable.

- Replacing business-significant bytes creates a new version or new asset relationship.
- Original and approved assets must not be overwritten by derived output.
- A Derived Asset must reference every direct source asset and the producing workflow run.
- CDR/AI source files and JPG/PNG/PDF previews are separate assets connected by explicit relationships.
- Storage keys and signed URLs are infrastructure details, not business identity.

### 8.3 Asset Ingestion and Access（资产接收与访问）

- Uploads must support integrity verification and explicit completion state.
- Large or weak-network uploads must support resumable transfer where technically feasible.
- Duplicate detection may assist users but must not merge business records without confirmation.
- File type, size, and safety validation must occur before an asset becomes available downstream.
- Asset download and preview require authorization at request time; permanent public object URLs are prohibited for protected customer data.
- Metadata extraction must preserve the original file and identify extracted information as derived metadata.

### 8.4 Retention, Redaction, and Deletion（保留、脱敏与删除）

Retention and deletion must respect customer ownership, contractual needs, legal requirements, project history, and backup behavior. Deleting a storage object without updating its business and audit records is prohibited. Sensitive metadata, including unnecessary location or personal information, must be controlled according to an accepted retention policy.

---

## 9. Technical Baseline（技术基线）

### 9.1 Architecture Style（架构风格）

PIOS MVP uses a Modular Monolith（模块化单体） with explicit domain boundaries. Microservices require proven operational need and an Accepted ADR.

### 9.2 Technology Direction（技术方向）

- TypeScript;
- NestJS for the Application API;
- Next.js + React for Web/PWA clients;
- PostgreSQL as the primary database;
- S3-compatible object storage for assets;
- Redis for cache, locks, and background-job coordination where justified;
- Background workers for asynchronous processing;
- Transactional Outbox for reliable domain-event publication;
- A unified Model Gateway and Context Contract for AI access.

These choices are baselines, not permission to initialize the whole system before an approved task and validation plan exist.

### 9.3 Module Boundaries（模块边界）

Initial logical modules include:

- Workspace（客户工作空间）;
- Project（项目）;
- Space（空间与载体）;
- Survey（现场勘查）;
- Package（资料包与冻结）;
- Asset（数字资产）;
- Design（设计与效果图）;
- Workflow and Task（流程与任务）;
- Decision / Change / Exception（决策、变更与异常）;
- Knowledge（知识沉淀）;
- Identity and Permission（身份与权限）;
- AI Orchestration（AI 编排）;
- Infrastructure（基础设施）.

Cross-module collaboration must use public application interfaces or domain events. Presentation code must not access the database directly. Domain entities must not depend on Web frameworks.

### 9.4 Security and Privacy Baseline（安全与隐私基线）

- Customer data must be isolated by Customer Workspace scope.
- Authorization must consider User, Role, Workspace scope, Project scope, and Asset permission.
- Authentication and authorization must be enforced server-side; client-side visibility is not a security boundary.
- Access follows least privilege and deny-by-default for protected customer data.
- Data must be encrypted in transit and protected at rest using managed platform capabilities.
- Secrets must be stored in an approved secret-management mechanism and must not be committed to Git or written to ordinary logs.
- Time-limited authorized access must be used for protected asset transfer.
- Sensitive customer content must not enter ordinary logs.
- Important writes must consider authorization, idempotency, audit, and concurrency.
- Assets must reference versioned metadata and ownership.
- Security-relevant actions, permission changes, official downloads, freezes, approvals, revocations, and deletions must be auditable.

### 9.5 Reliable Jobs and Weak-Network Operation（可靠任务与弱网运行）

AI generation, file conversion, upload finalization, OCR, preview generation, and other long-running work must execute as explicit Jobs（任务） with observable states.

```text
Queued（排队） → Running（运行） → Succeeded（成功）
                            ↘ Failed（失败） / Cancelled（取消）
```

- Job submission and completion handling must be idempotent.
- Retry policy must distinguish transient failure from permanent validation or business failure.
- Retry count, last error, progress, input versions, and output references must be visible.
- Exhausted failures require a visible failed state and operational recovery path; silent dropping is prohibited.
- Cancellation must not publish partial output as successful.
- Duplicate or late callbacks must not create duplicate official assets or decisions.

For field Survey（现场勘查）, the mobile workflow must tolerate intermittent connectivity. Local drafts, resumable uploads, retryable synchronization, checksum verification, and clear sync status are required design considerations. The system must never display unsynchronized local information as frozen server truth.

### 9.6 Observability and Operational Recovery（可观测与运行恢复）

- Structured logs, metrics, traces or correlation identifiers, and actionable alerts must cover critical workflows.
- Every request, job, event, AI call, and derived asset should be traceable through stable correlation identifiers without leaking protected content.
- Operational dashboards must expose failed uploads, failed jobs, event backlog, AI provider failures, and storage or database health.
- Logs and metrics are diagnostic records, not sources of business truth.
- Manual recovery actions must be authorized, auditable, and idempotent.

### 9.7 Backup and Disaster Recovery（备份与灾难恢复）

Database records, asset metadata, object storage, and required configuration must have tested backup and restoration procedures. A backup is not considered reliable until restoration has been verified.

Recovery Point Objective（恢复点目标） and Recovery Time Objective（恢复时间目标） must be defined before production use. Restoring data must preserve or reconcile version relationships, asset references, audit history, event delivery state, and access boundaries.

### 9.8 Data Evolution and Compatibility（数据演进与兼容性）

- Database schema changes require version-controlled migrations and a tested rollback or forward-recovery plan.
- Destructive migrations must not silently discard business history.
- API, event, job, and stored-workflow schemas must use explicit versioning where incompatible change is possible.
- Deployments must consider mixed-version operation during migration and background processing.
- Historical records must remain readable or have an explicit, audited migration path.

### 9.9 Time, Units, and Coordinate Systems（时间、单位与坐标系统）

Canonical storage rules must be explicit before implementation:

- Store timestamps in UTC and render them in the user's relevant timezone.
- Preserve the original measurement unit while maintaining a canonical unit for calculation.
- Geometry, image coordinates, physical measurements, scale, and perspective transformations must identify their coordinate space and version.
- Rounding and tolerance rules must be defined for dimensions used in production-sensitive contexts.

---

## 10. Development Governance（开发治理）

All implementation must follow:

1. Accepted architecture documents;
2. Accepted Business Dictionary（业务词典）;
3. Accepted ADR decisions;
4. Approved API and event contracts;
5. Task-specific acceptance criteria and test requirements.

When implementation conflicts with an Accepted rule, stop implementation and resolve the design decision first.

Do not ask Codex to generate the entire system in one task. Every task must be small, testable, reviewable, and reversible.

---

## 11. Document Lifecycle（文档生命周期）

Architecture document status follows:

```text
Draft（草稿） → Review（审核） → Accepted（已接受） → Deprecated / Archived（废弃 / 归档）
```

Acceptance of this V1.1 document will supersede Architecture Baseline V1.0.0 without erasing its Git history. The acceptance commit or ADR must state that V1.1 consolidates the duplicated V1.0 content, preserves its mandatory principles, and clarifies missing architecture sections.

本 V1.1 文档通过后，将替代 Architecture Baseline V1.0.0，但不得删除其 Git 历史。接受记录应注明：V1.1 用于合并 V1.0 中意外重复的内容、保留全部强制原则并补齐缺失的架构章节。

---

## 12. Review Checklist（审核清单）

Acceptance checklist:

- [x] Product positioning and MVP boundary are correct;
- [x] Project and subordinate Order boundaries are correct;
- [x] Customer Workspace is the long-term customer and isolation boundary;
- [x] Space Dual Tree Model is correct;
- [x] Package freeze lifecycle and immutability are correct;
- [x] AI allowed and prohibited actions are correct;
- [x] Visualization pipeline protects geometry, text, logos, layout, and provenance;
- [x] Digital Asset identity, classes, versions, derivation, access, and retention are correct;
- [x] Approval, correction, supersede, revoke, and invalidation rules are correct;
- [x] Reliable jobs and weak-network Survey rules are correct;
- [x] Security, observability, backup, recovery, and data-evolution principles are acceptable;
- [x] Technical baseline is acceptable for Phase 0 and Phase 1;
- [x] All seven mandatory Domain Principles are preserved;
- [x] No rule silently expands the MVP into quotation, factory, installation, or public SaaS work.
