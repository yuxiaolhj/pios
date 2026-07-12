# PIOS Business Dictionary V1

**中文名称：PIOS 业务词典 V1**  
**Version（版本）：** 1.1.0  
**Status（文档状态）：** Review  
**Project Code Name（项目代号）：** PIOS  
**Document Type（文档类型）：** Business Dictionary（业务词典）  
**Prepared Date（整理日期）：** 2026-07-12  
**Product Reference（产品依据）：** PIOS Product Bible V1 Accepted  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted

---

## 1. Purpose and Authority（目的与效力）

This document defines the canonical business language of PIOS. Product design, domain models, database schemas, APIs, events, AI context, user interfaces, tests, and documentation must use these terms consistently.

本文定义 PIOS 的唯一标准业务语言。产品设计、领域模型、数据库、API、事件、AI上下文、界面、测试和文档必须统一使用本词典中的术语。

The Business Dictionary defines business meaning, not database implementation. A table name or screen label does not change the meaning of a business concept.

业务词典定义的是业务含义，而不是数据库实现。数据库表名或页面名称不能反过来改变业务概念。

---

## 2. Term Governance（术语治理）

### 2.1 Canonical Name Rule（标准名称规则）

Every business concept must define:

- Canonical English Name（标准英文名）;
- Canonical Chinese Name（标准中文名）;
- Business definition（业务定义）;
- Allowed display aliases（允许的显示别名）;
- Prohibited or ambiguous terms（禁止或容易混淆的叫法）.

Code, APIs, events, and domain models use the canonical English name. Chinese user interfaces use the canonical Chinese name unless an Accepted product decision allows a context-specific label.

### 2.2 Entry Status（词条状态）

```text
Draft（草稿） → Review（审核） → Accepted（已接受） → Deprecated（已废弃）
```

Each business object can be accepted independently. Acceptance freezes its business meaning; later changes require a new dictionary version and an explicit impact review.

### 2.3 Required Entry Template（必填词条模板）

Every primary business object must contain:

1. Definition（定义）;
2. Purpose（目的）;
3. Creation Rule（创建规则）;
4. Lifecycle（生命周期）;
5. Business Rules（业务规则）;
6. Relationships（关系）;
7. AI Responsibilities（AI职责）;
8. MVP Scope（MVP范围）;
9. Future Evolution（未来演进）;
10. Examples（示例）.

### 2.4 Conflict Rule（冲突处理规则）

If implementation or another document uses a conflicting meaning, implementation must stop until the dictionary conflict is resolved. AI must not invent a synonym or silently merge two concepts.

---

## 3. Dictionary Registry（词条登记表）

| ID | Canonical English Name | 标准中文名 | Category（分类） | Entry Status（词条状态） |
|---|---|---|---|---|
| BO-001 | Project | 项目 | Project Domain（项目领域） | Accepted |
| BO-002 | Customer Workspace | 客户工作空间 | Customer Domain（客户领域） | Accepted |
| BO-003 | Customer Organization | 客户组织 | Customer Domain（客户领域） | Accepted |
| BO-004 | Stakeholder | 项目相关方 | Collaboration Domain（协作领域） | Accepted |
| BO-005 | Location | 位置 | Space Domain（空间领域） | Accepted |
| BO-006 | Carrier | 载体 | Space Domain（空间领域） | Accepted |
| BO-007 | Canvas | 设计画布 | Design Domain（设计领域） | Accepted |
| BO-008 | Region | 设计区域 | Design Domain（设计领域） | Accepted |
| BO-009 | Element | 设计元素 | Design Domain（设计领域） | Accepted |
| BO-010 | Survey Activity | 现场勘查活动 | Survey Domain（勘查领域） | Accepted |
| BO-011 | Visit | 到访记录 | Survey Domain（勘查领域） | Accepted |
| BO-012 | Package | 资料包 | Package Domain（资料包领域） | Accepted |
| BO-013 | Package Version | 资料包版本 | Package Domain（资料包领域） | Accepted |
| BO-014 | Freeze | 冻结 | Package Domain（资料包领域） | Accepted |
| BO-015 | Design Package | 设计任务包 | Design Domain（设计领域） | Accepted |
| BO-016 | Design Brief | 设计简报 | Design Domain（设计领域） | Accepted |
| BO-017 | Design | 设计方案 | Design Domain（设计领域） | Accepted |
| BO-018 | Design Version | 设计版本 | Design Domain（设计领域） | Accepted |
| BO-019 | Design Confirmation | 设计确认 | Approval Domain（审核领域） | Accepted |
| BO-020 | Digital Asset | 数字资产 | Asset Domain（资产领域） | Accepted |
| BO-021 | Asset Version | 资产版本 | Asset Domain（资产领域） | Accepted |
| BO-022 | Material Definition | 材料定义 | Material Domain（材料领域） | Accepted |
| BO-023 | Material Assignment | 材料指派 | Material Domain（材料领域） | Accepted |
| BO-024 | Visualization | 效果图 | Visualization Domain（效果图领域） | Accepted |
| BO-025 | Visualization Run | 效果图生成任务 | Visualization Domain（效果图领域） | Accepted |
| BO-026 | Approval | 审核批准 | Decision Domain（决策领域） | Accepted |
| BO-027 | Decision | 决策 | Decision Domain（决策领域） | Accepted |
| BO-028 | Change Request | 变更请求 | Change Domain（变更领域） | Accepted |
| BO-029 | Commitment | 交付承诺 | Project Domain（项目领域） | Accepted |
| BO-030 | Order | 业务单据 | Commercial Domain（商务领域） | Draft |
| BO-031 | Quotation | 报价单 | Commercial Domain（商务领域） | Draft |
| BO-032 | BOM | 物料清单 | Production Domain（生产领域） | Draft |
| BO-033 | Production Order | 生产单 | Production Domain（生产领域） | Draft |
| BO-034 | Factory | 生产工厂 | Factory Domain（工厂领域） | Draft |
| BO-035 | Installation Work Order | 安装派工单 | Installation Domain（安装领域） | Draft |
| BO-036 | Observation | 观察记录 | Survey Domain（勘查领域） | Planned |
| BO-037 | Measurement | 测量记录 | Survey Domain（勘查领域） | Planned |
| BO-038 | Requirement | 需求 | Requirement Domain（需求领域） | Planned |
| BO-039 | Constraint | 约束 | Requirement Domain（需求领域） | Planned |
| BO-040 | Person / Contact Identity | 人员 / 联系人身份 | Identity Domain（身份领域） | Planned |
| BO-041 | User Account | 用户账号 | Identity Domain（身份领域） | Planned |
| BO-042 | Package Type | 资料包类型 | Package Domain（资料包领域） | Planned |
| BO-043 | Manifest Item | 资料包清单项 | Package Domain（资料包领域） | Planned |
| BO-044 | Effective Version Decision | 生效版本决定 | Decision Domain（决策领域） | Planned |
| BO-045 | Protected Content | 受保护内容 | Design Domain（设计领域） | Planned |
| BO-046 | Consistency Check | 一致性检查 | Visualization Domain（效果图领域） | Planned |
| BO-047 | Amendment | 修订记录 | Audit Domain（审计领域） | Planned |
| BO-048 | Exception | 例外 | Decision Domain（决策领域） | Planned |
| BO-049 | Validation Result | 校验结果 | Validation Domain（校验领域） | Planned |

The registry may grow, but a new term must not be added merely as a synonym for an existing concept.

---

## 4. Business Object 001 – Project（业务对象001：项目）

### 4.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Project` |
| Canonical Chinese Name（标准中文名） | 项目 |
| Entry ID（词条编号） | `BO-001` |
| Domain（所属领域） | Project Domain（项目领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-11 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 项目档案（仅用于强调档案视图时） |
| Prohibited Ambiguous Terms（禁止混用） | 订单、任务、合同、报价单、生产单、客户工作空间 |

### 4.2 Definition（定义）

A Project is the lifecycle root and primary execution unit for one complete customer delivery objective within exactly one Customer Workspace.

Project（项目）是在一个 Customer Workspace（客户工作空间）内，为实现一个完整客户交付目标而建立的业务生命周期根对象和主要执行单元。

A Project organizes the facts, scope, timeline, commitments, responsibilities, activities, locations, carriers, surveys, packages, designs, assets, decisions, changes, approvals, events, exceptions, and audit history required to achieve that delivery objective.

Project does not mean every document called an “order.” Quotations, customer purchase orders, production orders, procurement orders, and installation work orders may later exist as subordinate records of a Project.

### 4.3 Purpose（目的）

Project exists to:

1. Provide one authoritative home for a complete delivery objective;
2. Separate one delivery objective from other work for the same customer;
3. Make scope, owner, commitments, current state, and history visible;
4. Connect all downstream activities and outputs to the correct customer and source context;
5. Preserve traceability from initial opportunity through delivery, warranty, closure, and archive;
6. Allow the organization to measure, review, and reuse project experience.

### 4.4 Creation Rule（创建规则）

A Project may be created when a customer need becomes a trackable potential or committed delivery objective. Full requirements do not need to be known at creation, but unknown information must remain explicitly unknown rather than being guessed.

Creation requires at minimum:

- Exactly one existing Customer Workspace（客户工作空间）;
- Project Name（项目名称）;
- Project Creator（项目创建人）;
- Current Project Owner（当前项目负责人）;
- Initial objective or request summary（初始目标或需求摘要）;
- Creation timestamp and source（创建时间与来源）;
- Initial lifecycle state（初始生命周期状态）.

Optional information such as budget, exact scope, site, deadline, contacts, and source assets may be added later with traceable changes.

AI may prepare a Project Draft（项目草稿） from calls, notes, or files, but an authorized human must confirm official creation.

### 4.5 Lifecycle（生命周期）

The canonical Project lifecycle is:

```text
Opportunity（商机）
→ Active（进行中）
↔ Paused（已暂停）
→ Warranty（质保期）
→ Closed（已关闭）
→ Archived（已归档）
```

Lifecycle meanings:

- `Opportunity（商机）`: a trackable customer delivery opportunity exists, but execution commitment is not yet confirmed.
- `Active（进行中）`: the organization has accepted active responsibility for progressing the delivery objective.
- `Paused（已暂停）`: active progression is temporarily stopped for a recorded reason; commitments and risks remain visible.
- `Warranty（质保期）`: primary delivery and acceptance are complete, but agreed warranty or after-sales responsibility remains active.
- `Closed（已关闭）`: no normal execution remains. A close reason records whether the project was completed, cancelled, lost, merged, or otherwise terminated.
- `Archived（已归档）`: the closed project is removed from normal operational views but retained for history, audit, and knowledge reuse.

Rules:

- Project lifecycle is not the same as design stage, survey stage, quotation stage, or production stage. Those are separate activities or workflows.
- `Paused` must preserve the prior active context and record reason, responsible person, start time, and later resume decision.
- A Project cannot move to `Warranty` without a recorded delivery or acceptance basis appropriate to the project.
- A Project cannot move directly to `Archived` before `Closed`.
- Reopening a `Closed` Project requires an authorized decision and audit record. An `Archived` Project is not silently reactivated.

### 4.6 Business Rules（业务规则）

1. A Project belongs to exactly one Customer Workspace.
2. A Project represents one complete customer delivery objective, not one wall, one file, one task, or every commercial order.
3. Project Creator is immutable after creation. Corrections to creator identity require an audited administrative process; they are not ordinary edits.
4. A Project has exactly one current Project Owner. Ownership may change, but every change must create Owner Change History（负责人变更历史）.
5. Project Name may follow the business naming pattern “客户单位–位置/场景–项目类型,” but the stable Project ID is the true identity.
6. Current Truth（当前事实） and Historical Truth（历史事实） must remain distinguishable.
7. Confirmed commitments, including promised deadline, must not be silently overwritten.
8. Unknown, assumed, proposed, confirmed, and rejected information must remain distinguishable.
9. Official downstream work must reference specific frozen Package Versions where required by the workflow.
10. Closing or archiving a Project does not delete its records or assets.
11. One customer may have many Projects; one Project must not move between Customer Workspaces as an ordinary edit.
12. Commercial value alone does not automatically override earlier valid customer commitments in work prioritization.

### 4.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Customer Workspace（客户工作空间） | Exactly one Workspace owns the Project; one Workspace may contain many Projects. |
| Stakeholder（项目相关方） | A Project may involve many Stakeholders with time-bounded roles. |
| Location（位置） | A Project may reference or establish one or more Locations within its Workspace context. |
| Carrier（载体） | A Project may act on many physical Carriers through Locations. |
| Survey Activity（现场勘查活动） | A Project may contain multiple Survey Activities and Visits. |
| Package / Package Version（资料包 / 资料包版本） | A Project owns multiple Packages and immutable historical versions. |
| Design / Design Version（设计 / 设计版本） | A Project may contain multiple design proposals and versions. |
| Digital Asset（数字资产） | Project-related assets remain owned and versioned within an explicit Workspace/Project context. |
| Commitment（交付承诺） | A Project may have multiple historical commitments and explicit current commitments. |
| Decision / Approval（决策 / 审核批准） | Important transitions and confirmations are recorded against the Project and affected versions. |
| Change Request（变更请求） | A Project may receive changes that affect scope, commitment, package, design, or downstream work. |
| Timeline / Activity（时间线 / 活动） | Project history is reconstructed from explicit activities, events, decisions, and changes. |
| Order（业务单据） | Future quotations, purchase orders, production orders, and installation work orders may be subordinate to the Project; they are not synonyms for Project. |

### 4.8 AI Responsibilities（AI职责）

AI may:

- Extract a proposed project name, customer, location, theme, deadline, budget direction, and request summary from authorized source material;
- Identify missing, conflicting, or uncertain project information;
- Summarize current project context and history;
- Suggest risks, next questions, similar cases, and draft task plans;
- Prepare a Project Draft for human confirmation;
- Assist search and knowledge retrieval using authorized project context.

AI must not:

- Create an official Project without human confirmation;
- Change Customer Workspace ownership;
- Change Project Owner, lifecycle state, scope, commitments, budget, deadline, or close reason autonomously;
- Convert assumptions or suggestions into confirmed facts;
- Approve Package Freeze, Design Confirmation, delivery, closure, or archive;
- Delete or rewrite Project history;
- Expose one Customer Workspace's Project data to another unauthorized context.

### 4.9 MVP Scope（MVP范围）

The MVP includes:

- Create a Project under an existing Customer Workspace;
- Record Project Name, creator, current owner, initial request, key contacts, deadline or deadline status, budget direction, and lifecycle state;
- Maintain a simplified Project DNA（项目核心档案） containing objective, scope status, commitments, owner, risks, and current truth;
- View Project timeline, activities, packages, assets, decisions, and audit history;
- Change owner and lifecycle state through explicit business actions with history;
- Support Survey-to-Design and Approved-Design-to-Visualization loops;
- Close and archive without destructive deletion.

The MVP does not require full accounting, contract, procurement, production-order, installation-order, or profit-management functions.

### 4.10 Future Evolution（未来演进）

Later phases may add:

- Opportunity pipeline and conversion analytics;
- Contract, quotation, payment, invoice, and customer purchase-order relationships;
- Production, procurement, factory, logistics, and installation work orders;
- Resource planning and cross-project scheduling;
- Project profitability and operational performance;
- Customer portal and multi-party collaboration;
- Warranty, after-sales, incident, and knowledge-reuse automation;
- Cross-project portfolio and risk intelligence.

Future evolution must preserve Project identity, history, ownership, and commitment traceability.

### 4.11 Examples（示例）

#### Valid Project Examples（正确示例）

- `某单位–一楼大厅–党建文化墙项目`
- `某企业–总部展厅–升级改造项目`
- `某医院–门诊楼–导视系统更新项目`

Each example represents one complete customer delivery objective and may contain several Locations, Carriers, designs, packages, and later commercial or production documents.

#### Not a Project（不应建成独立项目的示例）

- “修改第二版文字” — this is a task or change activity;
- “大厅左侧墙” — this is a Carrier or Location context;
- “报价单V2” — this is a Quotation version;
- “工厂下单” — this is a production or procurement activity/order;
- “客户Logo.ai” — this is a Digital Asset;
- “张经理电话确认” — this is a communication, decision, or approval record.

#### Boundary Example（边界示例）

If one customer asks for a lobby culture wall and a separate exhibition hall upgrade with different objectives, deadlines, approvals, and delivery responsibilities, they should normally be two Projects under the same Customer Workspace. If multiple walls belong to one jointly approved and jointly delivered objective, they may be multiple Carriers within one Project.

### 4.12 BO-001 Review Checklist（BO-001审核清单）

- [x] “One complete customer delivery objective” is the correct Project boundary;
- [x] Project and Order are correctly separated;
- [x] Project belongs to exactly one Customer Workspace;
- [x] Project Creator is immutable;
- [x] Current Project Owner may change with history;
- [x] Opportunity → Active ↔ Paused → Warranty → Closed → Archived is correct;
- [x] Design, survey, quotation, and production stages are not confused with Project lifecycle;
- [x] Required creation information is sufficient;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP Project scope is sufficient without pulling later commercial and production functions forward;
- [x] Examples reflect real business boundaries.

---

## 5. Business Object 002 – Customer Workspace（业务对象002：客户工作空间）

### 5.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Customer Workspace` |
| Canonical Chinese Name（标准中文名） | 客户工作空间 |
| Entry ID（词条编号） | `BO-002` |
| Domain（所属领域） | Customer Domain（客户领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-11 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 客户空间（仅限界面空间不足且上下文明确时） |
| Prohibited Ambiguous Terms（禁止混用） | 客户、客户组织、项目、团队空间、公司账号、租户 |

### 5.2 Definition（定义）

A Customer Workspace is the long-lived business relationship, information ownership, access-control, and knowledge-accumulation boundary for exactly one Customer Organization or one explicitly provisional customer identity.

Customer Workspace（客户工作空间）是围绕一个 Customer Organization（客户组织）或一个明确标记为临时的客户身份建立的长期业务关系、信息归属、访问控制和知识沉淀边界。

It contains customer-level profile information, contacts and stakeholder context, collaboration preferences, reusable customer assets, location history, projects, decisions, and knowledge that remain meaningful across multiple Projects.

Customer Workspace is not a Project and is not merely a folder. It normally outlives individual Projects.

### 5.3 Purpose（目的）

Customer Workspace exists to:

1. Provide one authoritative long-term home for a customer's relationship and reusable context;
2. Group multiple Projects for the same customer without mixing their project-specific truth;
3. Protect customer data through an explicit ownership and access boundary;
4. Preserve contacts, collaboration habits, brand assets, locations, preferences, and historical knowledge across Projects;
5. Prevent duplicate customer records and scattered customer materials;
6. Give authorized users and AI the correct customer context without exposing another customer's data.

### 5.4 Creation Rule（创建规则）

A Customer Workspace may be created when a customer relationship or opportunity needs to be tracked, even before the first Project is fully confirmed.

Before creation, the user or system must search for possible existing Customer Workspaces to reduce duplication. A possible duplicate warning does not allow AI to merge records automatically.

Creation requires at minimum:

- Workspace Name（工作空间名称）;
- Customer Organization name or provisional customer label（客户组织名称或临时客户标识）;
- Workspace Creator（工作空间创建人）;
- Current Workspace Owner / Data Steward（当前工作空间负责人 / 数据责任人）;
- Relationship source or reason for creation（关系来源或创建原因）;
- Creation timestamp（创建时间）;
- Initial lifecycle state（初始生命周期状态）.

Contact details, organization identifiers, addresses, collaboration preferences, and assets may be added later. Unknown data must remain unknown and must not be guessed.

AI may prepare a Workspace Draft and possible-duplicate suggestions, but an authorized human must confirm creation or any merge decision.

### 5.5 Lifecycle（生命周期）

The canonical Customer Workspace lifecycle is:

```text
Active（有效）
↔ Suspended（已暂停）
→ Closed（已关闭）
→ Archived（已归档）
```

Lifecycle meanings:

- `Active（有效）`: the customer relationship and its data may be used for authorized ongoing or new work.
- `Suspended（已暂停）`: normal new activity is temporarily restricted for a recorded business, compliance, or data-quality reason; existing history remains accessible to authorized users.
- `Closed（已关闭）`: the relationship boundary no longer accepts normal new Projects. Existing Projects and obligations must be resolved or explicitly transferred through an approved process.
- `Archived（已归档）`: the closed Workspace is removed from normal operational views but retained according to history, contract, privacy, and audit rules.

Rules:

- A Customer Workspace with an Active Project cannot be closed without an explicit impact decision.
- Archiving does not delete Projects, assets, decisions, contacts, or audit history.
- Reopening a Closed Workspace requires authorized approval and an audit record.
- Workspace lifecycle does not describe whether an individual Project is active, paused, completed, or lost.

### 5.6 Business Rules（业务规则）

1. One Customer Workspace normally represents one Customer Organization relationship boundary.
2. One Customer Workspace may contain many Projects; each Project belongs to exactly one Customer Workspace.
3. A Customer Workspace is not a synonym for Customer Organization. The organization is the customer entity; the Workspace is PIOS's managed relationship and data boundary for it.
4. Workspace Creator is immutable after creation except through an audited administrative correction.
5. A Workspace has one current Workspace Owner / Data Steward. Changes must preserve ownership history.
6. Customer-level facts and Project-specific facts must not be mixed. A fact that applies only to one Project remains in that Project.
7. Reusable customer assets must preserve ownership, version, approval, and Project-use relationships.
8. Access to a Workspace does not automatically grant every action in every Project or Asset; Project and Asset permissions may further restrict access.
9. Data from one Customer Workspace must not be exposed to another unauthorized Workspace context, including through AI retrieval, logs, search, exports, or generated output.
10. Duplicate Workspaces must not be silently merged. Merge or deduplication requires human authorization, conflict handling, preserved identifiers, and an audit trail.
11. A Project cannot be moved between Workspaces as an ordinary edit. A correction requires an explicit controlled process and impact review.
12. Closing, archiving, merging, redacting, or deleting Workspace data must preserve required historical and legal records while respecting approved privacy rules.

### 5.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Customer Organization（客户组织） | One Workspace normally manages the long-term relationship for exactly one organization; the exact organization identity is defined separately. |
| Project（项目） | One Workspace contains zero or many Projects; each Project belongs to exactly one Workspace. |
| Stakeholder（项目相关方） | A Workspace may retain customer contacts and historical role context across Projects. |
| Location（位置） | A Workspace may maintain a reusable Location Tree shared as customer context; Projects reference relevant Locations. |
| Digital Asset（数字资产） | A Workspace may own reusable brand, content, reference, and relationship assets; Project assets retain explicit Project context. |
| Decision / Approval（决策 / 审核批准） | Customer-level decisions and authority information may apply across Projects only when explicitly scoped. |
| Permission（权限） | Workspace scope is a primary access boundary; Project and Asset scopes may further restrict access. |
| Knowledge（知识） | Reusable customer preferences, past outcomes, and lessons may accumulate within the Workspace with provenance. |

### 5.8 AI Responsibilities（AI职责）

AI may:

- Extract a proposed customer organization name, contact details, relationship source, addresses, and collaboration context from authorized inputs;
- Suggest possible duplicate Workspaces for human review;
- Summarize authorized cross-Project customer history;
- Identify missing, conflicting, stale, or uncertain customer information;
- Retrieve authorized customer assets, preferences, similar past Projects, and lessons;
- Prepare a Customer Workspace Draft for human confirmation.

AI must not:

- Create, close, archive, merge, or delete an official Customer Workspace without authorized human confirmation;
- Decide that two similar customer names are the same legal or business entity;
- Move Projects, assets, contacts, or decisions between Workspaces autonomously;
- Change Workspace Owner, access rights, official organization identity, or customer-level confirmed facts;
- Treat one Project's preference or decision as a permanent customer-level fact without confirmation;
- Expose Workspace data to another unauthorized customer, project, user, model context, or output;
- Rewrite or remove Workspace history.

### 5.9 MVP Scope（MVP范围）

The MVP includes:

- Create and view a Customer Workspace;
- Record Workspace Name, provisional or confirmed Customer Organization name, creator, current owner, relationship source, key contacts, and lifecycle state;
- Search for possible duplicates before creation;
- Create and list Projects under the Workspace;
- Store authorized reusable customer assets and basic contact context;
- Maintain a basic Location Tree for repeated customer sites;
- Enforce Workspace-level data isolation with additional Project/Asset permission checks where required;
- View customer-level history and audit records;
- Change owner and lifecycle state through explicit, audited business actions;
- Close and archive without destructive deletion.

The MVP does not require a complete CRM, marketing automation, customer self-service portal, legal-entity master-data service, or public multi-tenant billing system.

### 5.10 Future Evolution（未来演进）

Later phases may add:

- Customer organization hierarchy, branches, departments, and related entities;
- Advanced duplicate resolution and master-data governance;
- Customer classification, relationship health, opportunity pipeline, and service history;
- Customer portal, external reviewers, and delegated access;
- Contract, billing, invoice, credit, and compliance context;
- Reusable brand rules, approval preferences, material preferences, and location portfolios;
- Cross-Project knowledge recommendations and customer-specific AI assistance;
- Multi-tenant enterprise administration and data residency controls.

Future evolution must preserve Workspace identity, Project ownership, customer-data isolation, provenance, and audit history.

### 5.11 Examples（示例）

#### Valid Customer Workspace Examples（正确示例）

- `某市税务局–客户工作空间`
- `某能源集团–客户工作空间`
- `某医院–客户工作空间`

Each may contain multiple Projects delivered at different times and locations.

#### Not a Customer Workspace（不应作为客户工作空间的示例）

- “税务局一楼党建墙” — this is a Project or Carrier context;
- “2026年文化墙报价” — this is a Quotation or Project-related document;
- “张经理” — this is a Stakeholder or Contact;
- “总部门厅” — this is a Location;
- “党建Logo.ai” — this is a Digital Asset;
- “我公司设计部” — this is an internal team or permission context, not a Customer Workspace.

#### Boundary Example（边界示例）

If one customer organization commissions a lobby culture wall this year and an exhibition hall upgrade next year, both Projects normally belong to the same Customer Workspace. If two organizations have similar names but separate contracts, approvals, data ownership, and relationships, they must not be merged merely because their names look alike.

### 5.12 BO-002 Review Checklist（BO-002审核清单）

- [x] Customer Workspace is the long-lived customer relationship and data boundary;
- [x] Customer Workspace and Customer Organization are correctly separated;
- [x] One Workspace may contain many Projects;
- [x] Each Project belongs to exactly one Workspace;
- [x] Workspace Creator is immutable;
- [x] Workspace Owner / Data Steward may change with history;
- [x] Active ↔ Suspended → Closed → Archived is correct;
- [x] Duplicate detection and merge require human confirmation;
- [x] Customer-level and Project-specific facts remain separated;
- [x] Workspace, Project, and Asset permission scopes are correctly distinguished;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling full CRM, portal, or SaaS billing forward;
- [x] Examples reflect real customer boundaries.

---

## 6. Business Object 003 – Customer Organization（业务对象003：客户组织）

### 6.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Customer Organization` |
| Canonical Chinese Name（标准中文名） | 客户组织 |
| Entry ID（词条编号） | `BO-003` |
| Domain（所属领域） | Customer Domain（客户领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-11 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 客户单位、客户主体（仅用于业务界面或主体确认场景） |
| Prohibited Ambiguous Terms（禁止混用） | 客户工作空间、联系人、项目、部门、合同、开票单位 |

### 6.2 Definition（定义）

A Customer Organization is an identifiable external organization that requests, commissions, reviews, pays for, receives, or otherwise holds a recognized customer-side role in PIOS-managed work.

Customer Organization（客户组织）是指在 PIOS 所管理的业务中，提出需求、委托服务、参与审核、承担付款、接收交付或以其他明确客户方身份参与的可识别外部组织。

It may be a government body, public institution, enterprise, social organization, school, hospital, or other organizational customer. It represents the customer-side entity itself, not PIOS's relationship container for that entity.

Customer Organization is distinct from:

- Customer Workspace（客户工作空间）: PIOS's long-term relationship, data, access, and knowledge boundary;
- Stakeholder（项目相关方）: a person or participating party with a role;
- Department（部门）: an internal unit of an organization unless it has an independently managed business identity;
- Billing Entity（开票主体）: an entity used for a specific commercial document, which may require separate verification;
- Project（项目）: one complete customer delivery objective.

### 6.3 Purpose（目的）

Customer Organization exists to:

1. Identify which external organization the customer relationship concerns;
2. Prevent a customer name, contact person, department, billing entity, and Workspace from being treated as the same concept;
3. Support reliable duplicate detection and organization-name history;
4. Provide stable customer identity across Projects, contacts, locations, assets, and approvals;
5. Prepare for future contracts, invoicing, organization hierarchy, compliance, and external collaboration without forcing them into the MVP;
6. Preserve the identity history of renamed, merged, reorganized, inactive, or superseded organizations.

### 6.4 Creation Rule（创建规则）

A Customer Organization record may be created when an external organization must be identified for a Customer Workspace, Project opportunity, customer-owned asset, contact relationship, approval, or future commercial record.

Before creation, the system must search possible matches using available names, aliases, addresses, organization identifiers, contacts, and relationship context. A similar name is only a possible duplicate signal.

Creation requires at minimum:

- Current Display Name（当前显示名称）;
- Organization Type or `Unknown`（组织类型或未知状态）;
- Identity Confidence: Provisional or Confirmed（身份可信状态：临时或已确认）;
- Record Creator（记录创建人）;
- Creation source and timestamp（创建来源与时间）;
- Link to the creating or owning Customer Workspace context（创建或归属的客户工作空间上下文）.

A Provisional Customer Organization may be created from an incomplete customer name such as a phone-call description, but it must be visibly marked provisional. Official identifiers, legal name, address, parent organization, and billing information are not mandatory at initial creation unless required by the current business process.

AI may prepare a proposed organization record and possible-match list, but an authorized human must confirm official identity, merge, split, or supersede decisions.

### 6.5 Lifecycle（生命周期）

The lifecycle represents identity quality and validity, not customer relationship activity:

```text
Provisional（临时）
→ Confirmed（已确认）
→ Inactive（已失效）
→ Archived（已归档）

Confirmed（已确认）
→ Superseded（已被替代）
→ Archived（已归档）
```

Lifecycle meanings:

- `Provisional（临时）`: the organization is distinguishable enough to track, but its official identity is incomplete or unverified.
- `Confirmed（已确认）`: authorized users have confirmed sufficient identity information for the current business purpose.
- `Inactive（已失效）`: the organization identity is no longer normally used because the entity ceased operation, became invalid, or is otherwise no longer active; history remains valid.
- `Superseded（已被替代）`: another organization record succeeds it because of an approved merge, split, reorganization, or duplicate-resolution decision.
- `Archived（已归档）`: the record is removed from normal selection while retained for history, references, and audit.

Rules:

- Customer relationship activity belongs to Customer Workspace lifecycle, not Customer Organization lifecycle.
- Organization rename does not automatically create a new organization; name history must be preserved.
- Merger, split, acquisition, or legal restructuring may require a new organization record and explicit predecessor/successor relationships.
- A record referenced by Projects, decisions, assets, or commercial records is not destructively deleted.
- Superseding or archiving an organization must not silently move its Projects or Workspace data.

### 6.6 Business Rules（业务规则）

1. Customer Organization identity is not determined by display name alone.
2. Current Display Name may change; all previous names and effective dates must remain traceable.
3. Similar names, shared contacts, or shared addresses do not prove two records are identical.
4. AI and automatic matching may suggest duplicates but cannot merge, split, or supersede records.
5. A department is not automatically a separate Customer Organization. It becomes separate only when the business requires an independent relationship, contracting, approval, payment, data, or delivery boundary.
6. A branch or subsidiary is a separate Customer Organization when it has an independently managed identity or business relationship; organization hierarchy is recorded separately.
7. Parent and subsidiary organizations must not share data automatically merely because they belong to the same group.
8. One Customer Workspace normally manages one Customer Organization relationship in the MVP. Creating multiple Workspaces for the same organization requires an explicit reason and later governance review.
9. One organization may have many names, contacts, addresses, departments, locations, and Projects, but these are not interchangeable concepts.
10. Organization identifiers, tax information, billing information, and legal documents are sensitive facts with source, verification status, access control, and version history.
11. An organization may participate in different roles across work, such as commissioning party, user organization, payer, reviewer, or receiving party. These roles must be explicit rather than inferred from identity.
12. Individuals are not silently modeled as Customer Organizations. If individual customers become a supported product requirement, a broader Customer Party model must be introduced through an explicit dictionary and architecture decision.

### 6.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Customer Workspace（客户工作空间） | A Workspace manages the long-term relationship and data boundary for one Organization or a provisional identity; one Organization normally maps to one Workspace in the MVP. |
| Project（项目） | Projects belong to the Workspace; their customer organization context is inherited through that Workspace unless an explicit multi-party role is recorded later. |
| Stakeholder（项目相关方） | An Organization may have many people acting as contacts, reviewers, approvers, payers, or recipients over time. |
| Department（部门） | A Department is normally part of an Organization, not a separate Organization. |
| Location（位置） | An Organization may own, occupy, manage, or commission work at many Locations; the relationship type must be explicit. |
| Digital Asset（数字资产） | Brand files, logos, documents, and content may be owned or provided by an Organization with explicit provenance and permissions. |
| Approval / Decision（审核批准 / 决策） | An Organization may be the customer-side authority context, but the acting person and exact approved version must still be recorded. |
| Organization Relationship（组织关系） | Parent, subsidiary, branch, predecessor, successor, and related-organization links are explicit and time-aware. |

### 6.8 AI Responsibilities（AI职责）

AI may:

- Extract proposed organization names, aliases, types, addresses, identifiers, departments, and relationship roles from authorized sources;
- Normalize punctuation and spacing for search while preserving original text;
- Suggest possible duplicate, parent/subsidiary, rename, or predecessor/successor candidates;
- Identify missing, contradictory, stale, or low-confidence organization facts;
- Prepare a Provisional Customer Organization Draft for human confirmation;
- Summarize authorized organization context and name history.

AI must not:

- Confirm legal or business identity without human authorization;
- Merge, split, supersede, archive, or delete Organization records;
- Infer that similarly named organizations, branches, departments, or group companies are the same entity;
- Change official name, organization identifier, hierarchy, billing identity, or verification state autonomously;
- Treat a contact person's employer or authority as permanently true without source and time context;
- Expose sensitive organization data or one Workspace's history to unauthorized contexts;
- Rewrite original names, documents, identifiers, or historical identity facts.

### 6.9 MVP Scope（MVP范围）

The MVP includes:

- Create Provisional or Confirmed Customer Organization records;
- Record current display name, organization type, aliases, basic address, identity confidence, source, and notes;
- Link one Organization or provisional identity to a Customer Workspace;
- Search and warn about possible duplicates before creation;
- Preserve name and status history;
- Record basic organization role context needed by Projects and approvals;
- Restrict sensitive fields and audit identity changes;
- Mark records Inactive, Superseded, or Archived through authorized actions without destructive deletion.

The MVP does not require:

- Government registry integration or automatic legal-entity verification;
- Complete parent/subsidiary and department master-data management;
- Full CRM segmentation and marketing profiles;
- Contract, invoice, tax, credit, or compliance master-data services;
- Individual-consumer customer modeling;
- Automatic organization merge or hierarchy decisions.

### 6.10 Future Evolution（未来演进）

Later phases may add:

- Verified legal names, identifiers, licenses, and official registry sources;
- Parent group, subsidiary, branch, department, and related-party hierarchy;
- Multi-party Project roles such as commissioner, payer, user, reviewer, and recipient;
- Contracting and billing entities distinct from the service user;
- Organization deduplication workbench with comparison and merge simulation;
- Customer Party supertype supporting both organizations and individuals;
- External portal identity, delegated administrators, and enterprise access;
- Compliance, data residency, retention, and consent attributes.

Future evolution must preserve original identity evidence, names, relationships, source confidence, affected Workspace/Project references, and audit history.

### 6.11 Examples（示例）

#### Valid Customer Organization Examples（正确示例）

- `某市税务局`
- `某能源集团有限公司`
- `某大学`
- `某医院`

#### Not a Customer Organization（不应作为客户组织的示例）

- “税务局客户工作空间” — this is a Customer Workspace;
- “党建文化墙项目” — this is a Project;
- “宣传科” — normally a Department;
- “张经理” — this is a Stakeholder or Contact;
- “某公司总部大厅” — this is a Location;
- “某公司开票资料.pdf” — this is a Digital Asset containing sensitive organization facts.

#### Boundary Examples（边界示例）

1. If “某能源集团” and “某能源集团有限公司” are proven to be the same entity and the difference is only an informal name, preserve both names under one Organization with source and name history.
2. If “某能源集团A分公司” independently signs, pays, approves, and owns delivery data, it should normally be a separate Organization related to the parent.
3. If “宣传科” is only the internal department requesting the wall while the customer party remains the municipal bureau, keep it as department/contact context rather than creating a separate Organization.
4. If two organizations share the same short name but have different official names, addresses, contacts, contracts, or data boundaries, they remain separate Organizations.

### 6.12 BO-003 Review Checklist（BO-003审核清单）

- [x] Customer Organization represents the external customer-side entity itself;
- [x] Customer Organization and Customer Workspace are correctly separated;
- [x] Customer Organization and Stakeholder / Contact are correctly separated;
- [x] Departments and branches are not automatically treated as separate organizations;
- [x] Identity is not determined by name alone;
- [x] Name changes preserve history;
- [x] Provisional → Confirmed → Inactive / Superseded → Archived is correct;
- [x] Duplicate, merge, split, and supersede decisions require human authorization;
- [x] One Organization normally maps to one Workspace in the MVP;
- [x] Individuals are outside the current Customer Organization model;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling legal registry, CRM, contracts, or invoicing forward;
- [x] Examples reflect real organization boundaries.

---

## 7. Business Object 004 – Stakeholder（业务对象004：项目相关方）

### 7.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Stakeholder` |
| Canonical Chinese Name（标准中文名） | 项目相关方 |
| Entry ID（词条编号） | `BO-004` |
| Domain（所属领域） | Collaboration Domain（协作领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-11 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 相关人员、参与方（仅限界面且不改变正式含义） |
| Prohibited Ambiguous Terms（禁止混用） | 联系人、用户账号、成员、审核人、负责人、客户组织、权限角色 |

### 7.2 Definition（定义）

A Stakeholder is a time-bounded participation relationship that identifies a person or organization as having a specific interest, responsibility, communication role, review role, approval role, delivery role, or influence within a Customer Workspace or Project scope.

Stakeholder（项目相关方）是一个带有时间范围和业务范围的参与关系，用于说明某个人或组织在 Customer Workspace（客户工作空间）或 Project（项目）中承担特定利益、责任、沟通、审核、批准、交付或影响角色。

Stakeholder is a relationship, not merely a person's name or phone number. The same person may hold different Stakeholder roles in different Projects or at different times.

Stakeholder is distinct from:

- Person / Contact Identity（人员 / 联系人身份）: who the person is and how they may be contacted;
- User Account（用户账号）: credentials used to access PIOS;
- Permission Role（权限角色）: what actions an authenticated user is technically authorized to perform;
- Approval Authority（批准权限）: the explicit authority to approve a particular decision, version, or transition;
- Project Owner（项目负责人）: one specific accountable Project role;
- Customer Organization（客户组织）: the external organization entity.

### 7.3 Purpose（目的）

Stakeholder exists to:

1. Record who is involved in a customer relationship or Project and why;
2. Preserve customer contact, reviewer, approver, designer, business, factory, installer, and recipient roles without collapsing them into one generic contact;
3. Make the B2B review and escalation chain explicit;
4. Distinguish communication participation from decision authority and system permission;
5. Preserve role changes, substitutions, effective dates, and historical responsibility;
6. Route questions, tasks, reviews, notifications, and approvals to the correct parties;
7. Reconstruct who knew, reviewed, decided, delivered, or received information at a given time.

### 7.4 Creation Rule（创建规则）

A Stakeholder relationship may be created when a known or provisionally identified person or organization has a relevant role in a Customer Workspace or Project.

Creation requires at minimum:

- Person or Organization reference, or a clearly marked provisional identity（人员/组织引用或明确的临时身份）;
- Stakeholder Role（相关方角色）;
- Scope: Customer Workspace or Project（作用范围）;
- Role source or confirmation basis（角色来源或确认依据）;
- Effective start time or known participation date（生效时间或已知参与时间）;
- Record creator and timestamp（记录创建人与时间）;
- Status（状态）.

Contact channel, department, job title, preferred communication method, language, availability, approval level, and effective end time may be added when known.

A person mentioned in a phone call or message may initially be a Proposed Stakeholder, but Active role, approval authority, and system permission require appropriate human confirmation.

AI may propose Stakeholders and roles from authorized communications, but it must preserve uncertainty and source.

### 7.5 Lifecycle（生命周期）

The canonical Stakeholder relationship lifecycle is:

```text
Proposed（待确认）
→ Active（有效）
→ Inactive（已失效）
→ Archived（已归档）
```

Lifecycle meanings:

- `Proposed（待确认）`: participation or role is suspected or extracted but has not been sufficiently confirmed.
- `Active（有效）`: the Stakeholder currently holds the recorded role within the defined scope.
- `Inactive（已失效）`: the role is no longer current because of departure, substitution, Project completion, scope change, or an explicit end decision.
- `Archived（已归档）`: the inactive relationship is removed from normal active views but retained for history and audit.

Rules:

- Inactivating a Stakeholder does not remove historical approvals, decisions, communications, tasks, or responsibility records.
- Changing organization, role, authority, or scope may require ending the old relationship and creating a new one rather than overwriting history.
- Stakeholder lifecycle is not the lifecycle of the underlying person, organization, user account, Workspace, or Project.
- A Stakeholder may be Active without having a PIOS user account.

### 7.6 Business Rules（业务规则）

1. Stakeholder records participation and role; it is not the master identity of a person or organization.
2. The same person may have multiple Stakeholder relationships across Workspaces, Projects, roles, and time periods.
3. A Stakeholder role must have an explicit scope. Customer-level participation does not automatically grant a role in every Project.
4. Being a contact person does not automatically make someone an approver.
5. Job title, seniority, or organization position does not automatically grant PIOS permission or approval authority.
6. Approval authority must state what may be approved, within which scope, during what period, and based on what confirmation.
7. System permission is granted through Identity and Permission rules, not inferred solely from Stakeholder status.
8. A Project must be able to identify at least one responsible internal Stakeholder and the available customer communication contact when known.
9. Customer review chains may contain multiple ordered or conditional reviewers; one person's approval does not imply all required approvals are complete.
10. Stakeholder replacement or role transfer must preserve predecessor, successor, effective time, reason, and unfinished responsibility where relevant.
11. Contact details are sensitive, source-aware, and time-sensitive. Updating a phone number must not rewrite who acted historically.
12. Historical approvals and decisions remain attributed to the actor and role valid at that time, even after the relationship becomes Inactive.
13. Notifications and communications must respect preferred channel, privacy, authorization, and current role status.
14. External factory and installer Stakeholders are later-phase roles unless needed as simple reference contacts in the MVP.

### 7.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Person / Contact Identity（人员 / 联系人身份） | A person identity may participate through many Stakeholder relationships; contact data does not define authority. |
| Customer Organization（客户组织） | A Stakeholder may represent or be affiliated with an Organization during a defined period. |
| Customer Workspace（客户工作空间） | Workspace-scoped Stakeholders hold customer-relationship roles that do not automatically apply to every Project action. |
| Project（项目） | Project-scoped Stakeholders participate in one Project with explicit roles, dates, and responsibilities. |
| Project Owner（项目负责人） | The owner is a specific accountable internal Stakeholder relationship with additional Project rules. |
| Approval（审核批准） | Approval records the exact actor, authority, scope, target version, decision, and timestamp; Stakeholder alone is insufficient. |
| Decision（决策） | A Stakeholder may propose, advise, make, or receive a Decision according to explicit authority. |
| Task / Activity（任务 / 活动） | Stakeholders may be responsible, consulted, informed, reviewer, approver, or recipient. |
| User Account / Permission（用户账号 / 权限） | A Stakeholder may have no account; an account's actions still require permission independent of business role. |
| Communication Record（沟通记录） | Communications may identify participants and channels but do not automatically prove approval. |

### 7.8 AI Responsibilities（AI职责）

AI may:

- Extract proposed names, organizations, job titles, contact channels, roles, and review-chain hints from authorized communications;
- Suggest likely duplicate person identities or repeated Stakeholder relationships for human review;
- Identify missing customer contacts, missing reviewers, unclear authority, unavailable owners, or broken approval chains;
- Summarize who is responsible, consulted, informed, reviewing, approving, or receiving within authorized context;
- Draft notifications, follow-up questions, role handoffs, and Stakeholder records;
- Recommend that a role or authority be reconfirmed when evidence is stale or contradictory.

AI must not:

- Activate, inactivate, merge, or delete an official Stakeholder relationship without authorization;
- Grant system permissions or approval authority;
- Infer approval authority solely from title, seniority, message tone, or organizational position;
- Treat participation in a chat, meeting, or email as formal approval;
- Decide that two similarly named people are the same person;
- Change Project Owner, reviewer order, role scope, effective dates, or organization affiliation autonomously;
- Send external communications or approval requests without an authorized workflow and confirmed recipient;
- Expose personal contact data or cross-customer participation to unauthorized contexts;
- Rewrite historical actor attribution after a role or contact detail changes.

### 7.9 MVP Scope（MVP范围）

The MVP includes:

- Create Proposed or Active Stakeholder relationships for a Customer Workspace or Project;
- Record display name, organization, department/job-title text, contact channels, role, scope, source, status, and effective dates;
- Support primary roles such as customer contact, customer reviewer, customer approver, business coordinator, Project Owner, survey operator, graphic designer, and visualization reviewer;
- Identify one current Project Owner and available customer contact;
- Record a simple ordered B2B review and approval chain;
- Preserve role and contact history;
- Mark a Stakeholder Inactive or Archived without deleting historical actions;
- Distinguish Stakeholder role, approval authority, and system permission;
- Allow external Stakeholders to exist without a PIOS account;
- Let AI propose extracted people and roles while requiring human confirmation.

The MVP does not require:

- A complete human-resources or organization-directory system;
- Automated identity verification;
- Full external user invitation and customer portal;
- Complex enterprise delegation and substitute-approver policies;
- Automated email, SMS, WeChat, or messaging delivery;
- Factory and installer workforce management.

### 7.10 Future Evolution（未来演进）

Later phases may add:

- Unified Person / Contact master records and verified identities;
- External user invitations and customer/factory/installer portals;
- Delegated authority, temporary substitutes, escalation, absence, and approval policy;
- Responsibility matrices such as RACI with workflow enforcement;
- Communication-channel integration and consent management;
- Organization directory synchronization;
- Cross-Project relationship history and customer-network intelligence;
- Factory, production, logistics, installation, acceptance, and after-sales roles;
- Workload, availability, skills, and resource planning for internal delivery teams.

Future evolution must preserve historical role, scope, authority, identity source, privacy, and actor attribution.

### 7.11 Examples（示例）

#### Valid Stakeholder Examples（正确示例）

- `张经理 – 客户对接人 – 某项目 – Active`
- `李主任 – 客户一级审核人 – 某项目 – Active`
- `王总 – 客户最终批准人 – 某项目 – Active`
- `尉先生 – Project Owner（项目负责人） – 某项目 – Active`
- `公司平面设计师 – Graphic Designer（平面设计师） – 某项目 – Active`

Each example records a role relationship, not just a person record.

#### Not a Stakeholder（不应直接作为项目相关方的示例）

- “某市税务局” — this is a Customer Organization unless the organization itself is assigned a specific participation role;
- “138XXXXXXXX” — this is contact data;
- “客户领导已同意” — this is an unverified communication claim until actor, authority, target version, and decision are recorded;
- “管理员” — this is normally a system permission role;
- “平面稿V3” — this is a Design Version;
- “设计确认书.pdf” — this is a Digital Asset supporting an Approval or Design Confirmation.

#### Boundary Examples（边界示例）

1. A customer contact sends designs to leadership but cannot approve them. Record `Customer Contact（客户对接人）`, not `Final Approver（最终批准人）`.
2. One leader reviews two Projects. Create separate Project-scoped Stakeholder relationships when authority, dates, or roles differ.
3. A designer leaves the company. Mark the old Stakeholder relationship Inactive, assign a successor, and preserve all historical design actions under the original actor.
4. A person can be both customer contact and reviewer, but the two roles and their authority must remain explicit.
5. A factory contact may be stored as a simple reference during MVP, but factory production permissions and workflow roles belong to a later phase.

### 7.12 BO-004 Review Checklist（BO-004审核清单）

- [x] Stakeholder is a participation relationship, not merely a person or contact record;
- [x] Stakeholder, User Account, Permission Role, and Approval Authority are correctly separated;
- [x] One person may hold different roles across Projects and time periods;
- [x] Every Stakeholder role has explicit Workspace or Project scope;
- [x] Contact person does not automatically mean approver;
- [x] Job title does not automatically grant authority or system permission;
- [x] Proposed → Active → Inactive → Archived is correct;
- [x] Role replacement preserves history and unfinished responsibility;
- [x] Customer multi-level review chain is represented correctly;
- [x] Historical actions remain attributed to the actor and role valid at that time;
- [x] External Stakeholders may exist without PIOS accounts;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling portals, messaging integrations, or workforce management forward;
- [x] Examples reflect real business participation and authority boundaries.

---

## 8. Business Object 005 – Location（业务对象005：位置）

### 8.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Location` |
| Canonical Chinese Name（标准中文名） | 位置 |
| Entry ID（词条编号） | `BO-005` |
| Domain（所属领域） | Space Domain（空间领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-11 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 场地、空间位置（仅在业务界面上下文明确时） |
| Prohibited Ambiguous Terms（禁止混用） | 地址、空间项目、墙面、载体、画布、房产、现场照片 |

### 8.2 Definition（定义）

A Location is a stable, identifiable node in the real-world physical-place hierarchy of a Customer Workspace. It answers “where is the work or physical object located?”

Location（位置）是 Customer Workspace（客户工作空间）真实物理地点层级中一个稳定、可识别的节点，用于回答“项目工作或实体对象发生在哪里”。

A Location may represent a site, campus, building, floor, room, corridor, hall, zone, or other physical area. Locations form a flexible tree rather than a fixed mandatory level structure.

Location is distinct from:

- Address（地址）: descriptive or geographic data used to find a place;
- Carrier（载体）: the physical implementation target, such as a wall, display cabinet, door plate, or signage surface;
- Canvas（设计画布）: the design representation attached to a Carrier;
- Project（项目）: a customer delivery objective that may reference one or more Locations;
- Visit（到访记录）: one occurrence of people going to a Location;
- Site Photo（现场照片）: a Digital Asset captured at or about a Location.

### 8.3 Purpose（目的）

Location exists to:

1. Represent the customer's physical environment independently from changing Projects and designs;
2. Build a reusable hierarchy such as site → building → floor → room → zone;
3. Place Carriers, Visits, survey facts, photos, constraints, and historical work in the correct physical context;
4. Allow several Projects over time to reference the same real place without duplicating or rewriting its history;
5. Support navigation, search, repeat survey, case reuse, maintenance, and future spatial intelligence;
6. Prevent walls, rooms, addresses, project names, and design surfaces from being modeled as the same concept.

### 8.4 Creation Rule（创建规则）

A Location may be created when a Customer Workspace or Project needs to identify a real physical place for survey, delivery, asset ownership, historical reference, or future reuse.

Before creation, the user or system should search sibling and ancestor Locations for possible duplicates. Similar names do not prove identity because different buildings may contain rooms with the same name.

Creation requires at minimum:

- Exactly one Customer Workspace（客户工作空间）;
- Location Name（位置名称）;
- Location Type or `Other / Unknown`（位置类型或其他/未知）;
- Parent Location or explicit root status（父位置或明确的根节点状态）;
- Record Creator（记录创建人）;
- Creation source and timestamp（创建来源与时间）;
- Lifecycle status（生命周期状态）.

Optional information includes address, floor label, room number, description, access instructions, geographic coordinates, customer terminology, photos, and known constraints.

A Location may be created during a Project and then remain reusable at Customer Workspace level after the Project ends.

AI may propose names, types, paths, and duplicate candidates from authorized survey material, but an authorized human confirms creation and hierarchy placement.

### 8.5 Lifecycle（生命周期）

The canonical Location lifecycle is:

```text
Active（有效）
→ Inactive（已失效）
→ Archived（已归档）
```

Lifecycle meanings:

- `Active（有效）`: the physical place currently exists or remains usable as an active operational reference.
- `Inactive（已失效）`: the place no longer exists, is no longer accessible, has been reorganized, or should no longer be selected for new work; historical references remain valid.
- `Archived（已归档）`: the inactive Location is removed from normal selection and navigation while retained for history and audit.

Rules:

- Location is archivable, not destructively deletable, once referenced by a Project, Carrier, Visit, Package, Asset, Decision, or historical record.
- Renaming a Location does not change its identity; name history and effective time must be preserved when business-significant.
- Moving a Location to a different parent requires an explicit change with impact review when historical paths or frozen packages reference it.
- A physical reconstruction may require inactivating an old Location and creating a successor rather than rewriting history.
- Project completion does not automatically make a Location inactive.

### 8.6 Business Rules（业务规则）

1. A Location belongs to exactly one Customer Workspace.
2. A Location has zero or one current parent Location and may have many child Locations.
3. A Location tree must not contain cycles; a Location cannot be its own ancestor or descendant.
4. The hierarchy is flexible. The system must not require every customer to use site, building, floor, room, and zone levels.
5. Location Type describes the physical-place category; it does not define hierarchy depth by itself.
6. A Location may be referenced by many Projects over time. A Project may reference many Locations.
7. A Location is not a Carrier. A room or hall is usually a Location; an individual wall, sign surface, display cabinet, or door plate is usually a Carrier within a Location.
8. A Location is not an Address. One Location may have address information; several nested Locations may share the same address.
9. Names are not unique identity. Stable Location ID and full ancestor path distinguish similarly named places.
10. Location name, type, parent, address, and status changes must be traceable.
11. Frozen Package Versions preserve the exact Location reference and relevant captured facts used at freeze time.
12. Current Location facts and historical survey facts must remain separate. Updating a current access instruction must not rewrite what was observed on an earlier Visit.
13. A Location cannot be moved between Customer Workspaces as an ordinary edit.
14. Merging duplicate Locations requires human authorization, preserved references, conflict handling, and an audit trail.
15. Archiving a parent must not silently archive, detach, or delete child Locations and Carriers; impact must be reviewed explicitly.

### 8.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Customer Workspace（客户工作空间） | Exactly one Workspace owns the Location tree; one Workspace may contain many Locations. |
| Project（项目） | Projects reference relevant Locations; Locations may be reused across many Projects over time. |
| Parent / Child Location（父 / 子位置） | Locations form an acyclic flexible tree with zero or one parent and many children. |
| Carrier（载体） | A Location may contain many Carriers; every Carrier belongs to a Location. |
| Survey Activity / Visit（现场勘查活动 / 到访记录） | Surveys and Visits occur at one or more Locations and record time-specific facts. |
| Digital Asset（数字资产） | Photos, plans, and documents may reference a Location with provenance; the file is not the Location itself. |
| Package Version（资料包版本） | A frozen version references the Location identity and relevant survey facts used for downstream work. |
| Address / Geographic Data（地址 / 地理数据） | These describe or help locate a Location but do not replace its business identity. |
| Knowledge（知识） | Historical Projects, constraints, access notes, and lessons may be retrieved by Location with source and time context. |

### 8.8 AI Responsibilities（AI职责）

AI may:

- Extract proposed Location names, types, floor labels, room numbers, addresses, access notes, and hierarchy hints from authorized inputs;
- Suggest a likely Location path from survey notes, photos, and prior customer context;
- Identify possible duplicates, inconsistent names, missing parents, or conflicting paths;
- Classify photos and survey facts by proposed Location for human review;
- Summarize authorized historical work, constraints, and lessons for a Location;
- Recommend missing survey coverage based on Location and Project context.

AI must not:

- Create, merge, move, inactivate, archive, or delete an official Location without authorized human confirmation;
- Decide that similarly named rooms, buildings, or sites are the same place;
- Move a Location between Customer Workspaces;
- Convert a wall or design surface into a Location merely from image appearance;
- Rewrite earlier Visit observations when current Location information changes;
- Infer exact physical dimensions, geographic position, or hierarchy as confirmed facts without reliable evidence;
- Expose one Customer Workspace's Location data or photos to unauthorized contexts;
- Change Location references inside a Frozen Package Version.

### 8.9 MVP Scope（MVP范围）

The MVP includes:

- Create root and child Locations under a Customer Workspace;
- Support flexible types such as site, campus, building, floor, room, corridor, hall, zone, area, and other;
- Record name, type, parent, address text, description, access notes, creator, source, status, and history;
- Display a readable Location path;
- Search for possible sibling or path duplicates;
- Link Projects, Carriers, Survey Activities, Visits, photos, and Package Versions to Locations;
- Move or rename a Location through an explicit audited action;
- Mark Locations Inactive or Archived without destructive deletion;
- Preserve historical references when hierarchy or name changes;
- Let AI suggest classification and hierarchy while requiring human confirmation.

The MVP does not require:

- GIS mapping or precise geographic information systems;
- Building Information Modeling（BIM）;
- Automatic floor-plan reconstruction;
- Indoor navigation or free-roaming 3D space;
- Complex property, lease, ownership, or facilities-management functions;
- Automatic hierarchy decisions from images alone.

### 8.10 Future Evolution（未来演进）

Later phases may add:

- Geographic maps, coordinates, and service-area planning;
- Floor plans, panoramic capture, spatial scanning, and 3D reconstruction;
- Building, room, and zone geometry;
- Location access scheduling, permits, safety, and facility contacts;
- Cross-Project maintenance, installation, acceptance, warranty, and after-sales history;
- Customer location portfolios and multi-site rollout management;
- Spatial search, similarity, case reuse, and risk intelligence;
- Integration with BIM, GIS, digital twins, or facility systems where justified.

Future evolution must preserve stable Location identity, hierarchy history, Project references, survey provenance, and customer-data isolation.

### 8.11 Examples（示例）

#### Valid Location Tree Example（正确位置树示例）

```text
某单位园区（Site）
└── 办公楼（Building）
    ├── 一楼（Floor）
    │   ├── 大厅（Hall）
    │   └── 会议室（Room）
    └── 二楼（Floor）
        └── 走廊（Corridor）
```

The hierarchy may omit levels when they add no value.

#### Not a Location（不应作为位置的示例）

- “大厅背景墙” — normally a Carrier within the lobby Location;
- “党建文化墙项目” — this is a Project;
- “大厅现场照片01.jpg” — this is a Digital Asset;
- “宽6米×高3米” — this is a measurement fact;
- “设计画布V2” — this is a Canvas or Design Version;
- “某市某路100号” — this is an Address unless modeled as a named site Location.

#### Boundary Examples（边界示例）

1. A lobby with three walls is normally one Location containing three Carriers, not three Locations.
2. If the same customer commissions separate Projects in the lobby and exhibition hall, both Locations remain in one Workspace tree and may be referenced independently.
3. Two buildings each containing a room named “会议室” are separate Locations distinguished by stable ID and full path.
4. If a corridor is rebuilt and its physical identity materially changes, preserve the old Location as Inactive and create a successor when required rather than rewriting survey history.
5. A single culture-wall project may reference multiple Locations when the jointly delivered objective covers several floors or rooms.

### 8.12 BO-005 Review Checklist（BO-005审核清单）

- [x] Location represents a real physical place and answers “where”;
- [x] Location, Address, Carrier, Canvas, Project, Visit, and Site Photo are correctly separated;
- [x] Locations form a flexible acyclic parent/child tree;
- [x] A Location belongs to exactly one Customer Workspace;
- [x] A Project may reference many Locations and a Location may be reused by many Projects;
- [x] A room or hall is normally a Location while an individual wall is normally a Carrier;
- [x] Active → Inactive → Archived is correct;
- [x] Location is archivable rather than destructively deletable once referenced;
- [x] Rename and parent changes preserve history and frozen references;
- [x] Archiving a parent does not silently delete or archive children;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling GIS, BIM, indoor navigation, or 3D reconstruction forward;
- [x] Examples reflect real physical-place boundaries.

---

## 9. Business Object 006 – Carrier（业务对象006：载体）

### 9.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Carrier` |
| Canonical Chinese Name（标准中文名） | 载体 |
| Entry ID（词条编号） | `BO-006` |
| Domain（所属领域） | Space Domain（空间领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 实施载体、物理载体（用于强调物理属性时） |
| Prohibited Ambiguous Terms（禁止混用） | 位置、墙面区域、设计画布、设计区域、材料、现场照片、效果图 |

### 9.2 Definition（定义）

A Carrier is a stable, identifiable physical object or implementation surface within exactly one Location that can receive, support, display, contain, or otherwise serve as the real-world target of design and delivery work.

Carrier（载体）是在一个 Location（位置）内，能够承接、支撑、展示、容纳设计内容或作为实际制作安装目标的稳定、可识别实体对象或实施表面。

Typical Carriers include a wall, background-wall surface, door plate, signage surface, display cabinet, column, window area, floor graphic area, ceiling feature area, or another physical target relevant to the business.

Carrier is distinct from:

- Location（位置）: where the Carrier exists;
- Canvas（设计画布）: the design representation associated with the Carrier;
- Region（设计区域）: a subdivision of a Canvas for content, material, or process assignment;
- Material Definition（材料定义）: what physical material or process may be applied;
- Site Photo（现场照片）: a Digital Asset depicting the Carrier at a specific time and viewpoint;
- Measurement（测量记录）: a time-specific observed dimension or geometry fact;
- Visualization（效果图）: a derived representation of a possible installed result.

### 9.3 Purpose（目的）

Carrier exists to:

1. Connect real physical targets to survey facts, dimensions, photos, constraints, designs, materials, and visualizations;
2. Separate physical reality from design representation so redesign does not rewrite survey history;
3. Identify which exact wall, surface, cabinet, sign, or object a Project acts upon;
4. Allow the same physical target to be surveyed, redesigned, maintained, or reused across Projects and time;
5. Preserve current physical state and historical observations without confusing them;
6. Provide the anchor for perspective calibration, protected design mapping, material assignment, and visualization provenance;
7. Prevent every photo, wall segment, design region, or material from becoming an unrelated object without a stable physical target.

### 9.4 Creation Rule（创建规则）

A Carrier may be created when a real or explicitly planned physical implementation target must be identified for survey, design, visualization, production planning, installation, maintenance, or historical reference.

Creation requires at minimum:

- Exactly one parent Location（所属位置）;
- Carrier Name or stable local label（载体名称或稳定现场标识）;
- Carrier Type or `Other / Unknown`（载体类型或其他/未知）;
- Existence Type: Existing or Planned（存在类型：现有或规划）;
- Record Creator（记录创建人）;
- Creation source and timestamp（创建来源与时间）;
- Lifecycle status（生命周期状态）.

Optional information includes orientation, approximate shape, current known dimensions, substrate, surface condition, accessibility, obstacles, lighting, installation restrictions, photos, and local customer terminology.

Measurements and observed conditions must retain source, capture time, unit, precision, and responsible person. They must not be treated as timeless truth merely because they appear on the Carrier record.

AI may propose Carrier boundaries, labels, types, and duplicate candidates from authorized photos or notes, but a human confirms identity, parent Location, geometry, and official use.

### 9.5 Lifecycle（生命周期）

The canonical Carrier lifecycle is:

```text
Active（有效）
→ Inactive（已失效）
→ Archived（已归档）
```

Optional successor relationship:

```text
Old Carrier（原载体） → Replaced By（被替代） → New Carrier（新载体）
```

Lifecycle meanings:

- `Active（有效）`: the Carrier currently exists or is an approved planned implementation target available for authorized work.
- `Inactive（已失效）`: the Carrier was removed, materially rebuilt, abandoned, made unavailable, or should no longer be selected for new work; historical references remain valid.
- `Archived（已归档）`: the inactive Carrier is removed from normal selection while retained for history, audit, and knowledge reuse.

Rules:

- A Carrier referenced by a Project, Survey, Package Version, Canvas, Design, Asset, Decision, or Visualization is archivable rather than destructively deletable.
- A cosmetic condition change does not automatically create a new Carrier; it creates a new observation or current-state update with provenance.
- A material physical replacement or reconstruction may require a successor Carrier instead of overwriting the old identity.
- Project completion does not automatically make the Carrier inactive.
- An Archived or Inactive Carrier cannot receive new official design work without an authorized reactivation or successor decision.

### 9.6 Business Rules（业务规则）

1. A Carrier belongs to exactly one current Location.
2. One Location may contain many Carriers.
3. A Carrier has a stable identity independent of its name, photos, measurements, current finish, and design versions.
4. Carrier is physical reality; Canvas, Region, Element, and Design Version are design representations.
5. One Carrier may have multiple historical or alternative Canvases and Design Versions, but each design relationship must be explicit.
6. A Project may reference many Carriers; a Carrier may be referenced by many Projects over time.
7. Carrier dimensions and conditions are source-aware facts. Conflicting measurements must be preserved and resolved, not silently overwritten.
8. A Carrier may be Existing or Planned. Planned Carriers must be visibly distinguished from observed existing physical objects.
9. A Carrier can contain multiple installation areas without automatically becoming multiple Carriers. Separate Carriers are appropriate when physical identity, measurement, survey, implementation, approval, or lifecycle must be managed independently.
10. A wall is not always one Carrier: physically separate wall faces, independently delivered sections, or separately managed installation targets may be separate Carriers.
11. Carrier Type does not determine material, design, or production method.
12. Surface condition, obstacles, substrate, lighting, and access restrictions may change over time and must retain observation history.
13. Moving a Carrier to another Location requires an explicit correction or physical-relocation event with impact review; it is not an ordinary silent edit.
14. Frozen Package Versions preserve the exact Carrier identity, referenced observations, dimensions, photos, and constraints used downstream.
15. Duplicate Carrier merge requires human authorization, conflict resolution, preserved references, and audit history.
16. Archiving a Location does not silently delete, move, or archive its Carriers.

### 9.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Location（位置） | Every Carrier belongs to exactly one current Location; one Location may contain many Carriers. |
| Project（项目） | Projects reference the Carriers included in their delivery objective; Carriers may be reused across Projects over time. |
| Survey Activity / Visit（现场勘查活动 / 到访记录） | Surveys observe the Carrier's dimensions, condition, obstacles, access, and environment at a specific time. |
| Measurement（测量记录） | A Carrier may have many historical or conflicting measurement records with source and precision. |
| Digital Asset（数字资产） | Site photos, videos, sketches, and documents may depict or describe a Carrier from specific viewpoints and times. |
| Canvas（设计画布） | A Carrier may have one or more design representations; every Canvas is anchored to one Carrier context. |
| Region / Element（设计区域 / 设计元素） | These exist inside Canvas, not directly as physical Carrier identity. |
| Material Assignment（材料指派） | Materials and processes are assigned to design Regions or implementation components associated with the Carrier. |
| Package Version（资料包版本） | Frozen packages preserve exact Carrier references and the observations used for downstream work. |
| Visualization（效果图） | Visualization maps protected design content and material appearance onto the Carrier geometry in a site context. |

### 9.8 AI Responsibilities（AI职责）

AI may:

- Detect and propose likely Carrier objects or surfaces in authorized site photos;
- Suggest Carrier type, label, orientation, visible boundary, obstacles, substrate, and missing survey information;
- Group photos that may depict the same Carrier and flag uncertain matches;
- Identify conflicting dimensions, incomplete viewpoints, low-quality images, or possible access risks;
- Suggest perspective-calibration points and draft geometry for human confirmation;
- Summarize authorized historical observations, designs, materials, issues, and lessons for a Carrier;
- Recommend whether one physical scene may need multiple independently managed Carriers.

AI must not:

- Create, merge, move, inactivate, archive, replace, or delete an official Carrier without human confirmation;
- Treat image detection, estimated dimension, boundary, substrate, or condition as confirmed fact without evidence;
- Change confirmed measurements, physical identity, Location, or lifecycle autonomously;
- Convert Canvas Regions or design Elements into separate Carriers solely for technical convenience;
- Rewrite earlier survey observations when current conditions change;
- Apply material or design decisions without authorized human confirmation;
- Expose customer site photos, Carrier geometry, or physical constraints to unauthorized contexts;
- Change Carrier references or observations inside a Frozen Package Version.

### 9.9 MVP Scope（MVP范围）

The MVP includes:

- Create Existing or Planned Carriers under a Location;
- Support common types such as wall, wall face, background wall, door plate, signage surface, display cabinet, column, window area, floor area, ceiling area, and other;
- Record name, type, existence type, orientation, description, current-known dimensions, substrate, condition, obstacles, access notes, status, creator, and source;
- Attach and classify site photos and measurement records;
- Link Projects, Surveys, Package Versions, Canvases, Design Versions, and Visualizations to the Carrier;
- Preserve conflicting or superseded measurements and condition history;
- Rename, relocate, inactivate, replace, or archive through explicit audited actions;
- Display Carrier path through its parent Location hierarchy;
- Let AI propose detection, grouping, geometry, and missing-information warnings while requiring human confirmation.

The MVP does not require:

- Automatic 3D reconstruction of every Carrier;
- Engineering-grade structural analysis;
- Full CAD/BIM object modeling;
- Automatic dimension confirmation from one photograph;
- Production-component decomposition or installation engineering;
- Autonomous material, process, or safety decisions.

### 9.10 Future Evolution（未来演进）

Later phases may add:

- Precise geometry, multi-plane surfaces, depth, curvature, and coordinate systems;
- Panoramic, depth-camera, LiDAR, photogrammetry, and spatial-scan capture;
- Reusable installation zones, mounting points, electrical points, lighting, and hidden infrastructure;
- Structural, fire-safety, access, and construction constraints;
- Component decomposition for BOM, production, logistics, and installation;
- Carrier maintenance, warranty, damage, inspection, and replacement history;
- Cross-Project Carrier design reuse and performance knowledge;
- BIM, digital-twin, CAD, or facility-system integration where justified.

Future evolution must preserve Carrier identity, physical history, measurement provenance, Location ownership, frozen references, and design/physical separation.

### 9.11 Examples（示例）

#### Valid Carrier Examples（正确示例）

- `一楼大厅–入口左侧背景墙`
- `会议室–主背景墙`
- `二楼走廊–东侧导视牌安装面`
- `展厅–入口展柜`
- `办公楼入口–门牌安装面`

#### Not a Carrier（不应作为载体的示例）

- “一楼大厅” — this is a Location;
- “某市某路100号” — this is an Address;
- “党建文化墙项目” — this is a Project;
- “大厅背景墙照片01.jpg” — this is a Digital Asset;
- “Logo区域” — this is normally a Region within Canvas;
- “亚克力立体字” — this is a material/process/component description;
- “效果图V2” — this is a Visualization or asset version.

#### Boundary Examples（边界示例）

1. One lobby containing three separate walls normally has one Location and three Carriers.
2. One long wall containing several jointly surveyed and jointly delivered content sections may remain one Carrier with several Canvas Regions.
3. If two wall sections have independent dimensions, obstacles, approvals, production, or replacement history, model them as separate Carriers.
4. A wall repainted after survey remains the same Carrier with a new condition observation. A wall demolished and rebuilt may require a successor Carrier.
5. Multiple photos from different angles remain assets linked to one Carrier; they do not create multiple Carriers.
6. A planned freestanding display that does not yet exist may be a Planned Carrier, clearly distinguished from existing physical reality.

### 9.12 BO-006 Review Checklist（BO-006审核清单）

- [x] Carrier represents a physical object or implementation surface;
- [x] Carrier, Location, Canvas, Region, Material, Site Photo, Measurement, and Visualization are correctly separated;
- [x] Every Carrier belongs to exactly one current Location;
- [x] One Location may contain many Carriers;
- [x] A Carrier may be reused across Projects and designs over time;
- [x] Existing and Planned Carriers are visibly distinguished;
- [x] Dimensions and conditions retain source, time, unit, precision, and history;
- [x] Active → Inactive → Archived with optional successor relationship is correct;
- [x] Material reconstruction may create a successor Carrier rather than rewriting identity;
- [x] One wall may remain one Carrier with several Regions or become separate Carriers when independently managed;
- [x] Frozen packages preserve exact Carrier identity and observations;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling CAD/BIM, structural analysis, production decomposition, or autonomous decisions forward;
- [x] Examples reflect real physical-target boundaries.

---

## 10. Business Object 007 – Canvas（业务对象007：设计画布）

### 10.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Canvas` |
| Canonical Chinese Name（标准中文名） | 设计画布 |
| Entry ID（词条编号） | `BO-007` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 画布、设计面（仅在设计界面上下文明确时） |
| Prohibited Ambiguous Terms（禁止混用） | 载体、墙面、平面设计稿、源文件、设计版本、设计区域、效果图、现场照片 |

### 10.2 Definition（定义）

A Canvas is a version-aware design coordinate surface bound to exactly one Carrier. It provides the controlled design space in which Regions and Elements are positioned and the mapping basis between design coordinates and the Carrier's physical geometry.

Canvas（设计画布）是绑定到一个 Carrier（载体）的、具备版本意识的设计坐标表面。它为 Region（设计区域）和 Element（设计元素）的定位提供受控设计空间，并建立设计坐标与载体物理几何之间的映射基础。

Canvas is distinct from:

- Carrier（载体）: the real physical object or implementation surface;
- Design（设计方案）: the overall visual solution and business intent;
- Design Version（设计版本）: an immutable or controlled snapshot of design content at a stage;
- Digital Asset（数字资产）: the JPG, PNG, PDF, CDR, AI, SVG, or other file containing or representing design content;
- Region（设计区域）: a semantic, material, process, or content subdivision inside a Canvas;
- Element（设计元素）: an individual text, logo, image, shape, symbol, or design object;
- Visualization（效果图）: a derived representation that maps design content into a site scene.

### 10.3 Purpose（目的）

Canvas exists to:

1. Separate design representation from physical reality;
2. Define a stable coordinate system, dimensions, orientation, scale, and mapping basis for a Carrier;
3. Organize Regions and Elements without treating a JPG file as the business model;
4. Support multiple design alternatives and historical versions for the same Carrier;
5. Enable perspective mapping, protected-content placement, material assignment, consistency checks, and visualization provenance;
6. Detect mismatch between design proportions and physical Carrier geometry before downstream generation or production;
7. Preserve exactly which coordinate and mapping version a Design Version or Visualization used.

### 10.4 Creation Rule（创建规则）

A Canvas may be created when a Carrier needs a controlled design surface for layout, material annotation, visualization, review, or later production planning.

Creation requires at minimum:

- Exactly one Carrier（所属载体）;
- Canvas Name or purpose label（画布名称或用途标签）;
- Coordinate Space Type（坐标空间类型）;
- Width and height, normalized extent, or another explicit geometry basis（宽高、归一化范围或其他明确几何基础）;
- Unit and orientation（单位与方向）;
- Geometry / measurement source（几何或尺寸来源）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

Optional information includes safe area, bleed, origin point, axis direction, aspect ratio, perspective anchors, physical scale, crop policy, front/back face label, and source Design Asset.

The system must warn when Canvas proportions or dimensions conflict with confirmed Carrier measurements. It must not silently stretch, crop, rotate, or fit approved design content to hide the mismatch.

AI may propose Canvas bounds, orientation, perspective anchors, and initial dimensions, but a human confirms the official Canvas and its mapping to the Carrier.

### 10.5 Lifecycle（生命周期）

The canonical Canvas lifecycle is:

```text
Draft（草稿）
→ Active（有效）
→ Superseded（已被替代）
→ Archived（已归档）
```

Lifecycle meanings:

- `Draft（草稿）`: coordinate space, geometry, and mapping may be edited and validated before official use.
- `Active（有效）`: the Canvas is the current valid design surface for authorized new work on the Carrier.
- `Superseded（已被替代）`: a newer Canvas or Canvas Version replaces it for new work, while existing Design Versions and Visualizations retain their historical reference.
- `Archived（已归档）`: the superseded Canvas is removed from normal selection but retained for traceability and historical reconstruction.

Rules:

- Canvas lifecycle is not Design approval lifecycle. An Active Canvas does not mean the design content is approved.
- Once referenced by a Frozen Package Version, Approved Design Version, or approved Visualization, the referenced Canvas geometry/version is immutable.
- Geometry changes after official use create a new Canvas Version or successor Canvas rather than rewriting historical mappings.
- A Carrier becoming Inactive does not delete its Canvases; new use requires an authorized Carrier and Canvas decision.

### 10.6 Business Rules（业务规则）

1. Every Canvas belongs to exactly one Carrier.
2. One Carrier may have one or more Canvases when it has independently managed design faces, mapping surfaces, alternatives, or historical geometry definitions.
3. Canvas is design representation, not physical reality. It must never overwrite Carrier measurements or Survey observations.
4. Canvas identity is independent of the file used to display or edit it.
5. Every Canvas has an explicit coordinate space, origin, orientation, extent, unit, and geometry source.
6. Every Region belongs to exactly one Canvas. Elements are positioned within the Canvas directly or through Regions according to the Design Model.
7. Canvas coordinate values and Carrier physical measurements must not be treated as interchangeable without an explicit scale or transformation.
8. A Canvas may reference normalized coordinates for screen-independent layout, but physical production use requires confirmed physical mapping and units.
9. Aspect-ratio or geometry mismatch must be visible. Automatic stretch, crop, rotation, or content rearrangement is prohibited for approved protected content unless an authorized change creates a new Design Version.
10. Canvas geometry and mapping changes must preserve version, reason, author, timestamp, and affected downstream references.
11. Alternative design proposals may share a valid Canvas definition while retaining separate Design Versions and content.
12. One Design Version must identify the exact Canvas or Canvas Version it uses.
13. One Visualization must identify the exact Canvas, transformation, protected-content source, and Carrier geometry used.
14. A Canvas may be rectangular in the MVP even when the future Carrier geometry is more complex; the simplification must be explicit and must not pretend to be engineering-grade geometry.
15. A Canvas referenced by approved or frozen work is not destructively deletable.

### 10.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Carrier（载体） | Every Canvas belongs to exactly one Carrier and represents one controlled design surface or mapping basis for it. |
| Project（项目） | A Canvas may be created or used within Projects, but its physical anchor remains the Carrier. |
| Design / Design Version（设计方案 / 设计版本） | Design Versions reference the exact Canvas or Canvas Version used for layout. |
| Region（设计区域） | Every Region belongs to one Canvas and subdivides its design space semantically or materially. |
| Element（设计元素） | Elements are positioned within Canvas coordinates, directly or within Regions. |
| Digital Asset（数字资产） | Design preview and source files may represent Canvas content; assets do not replace Canvas identity or coordinates. |
| Measurement（测量记录） | Confirmed Carrier measurements provide physical mapping input with source, unit, time, and precision. |
| Perspective / Transformation（透视 / 变换） | A transformation maps Canvas coordinates into a Carrier view or site-photo coordinate space. |
| Material Assignment（材料指派） | Material is normally assigned to Regions or implementation components within the Canvas context. |
| Visualization（效果图） | Visualization uses the exact Canvas content and mapping to render a proposed result on the Carrier scene. |
| Package Version（资料包版本） | Frozen packages preserve the Canvas/geometry references required by downstream work. |

### 10.8 AI Responsibilities（AI职责）

AI may:

- Propose Canvas bounds, orientation, coordinate extent, aspect ratio, safe area, and perspective anchors from authorized photos, measurements, and design files;
- Detect mismatch between Carrier measurements and design proportions;
- Suggest whether a Carrier may require multiple independently managed Canvases;
- Extract candidate Regions and Elements from a design preview for human review;
- Recommend missing geometry or calibration information;
- Assist perspective transformation and consistency checking;
- Summarize which Canvas version and mapping were used by a Design Version or Visualization.

AI must not:

- Create, activate, supersede, archive, merge, or delete an official Canvas without human confirmation;
- Treat estimated bounds, dimensions, scale, perspective, or crop as confirmed facts;
- Stretch, crop, rearrange, rotate, omit, redraw, or rewrite approved protected content to fit a Carrier;
- Change Canvas geometry referenced by Frozen Package Versions, Approved Design Versions, or approved Visualizations;
- Convert a Digital Asset's pixel dimensions directly into physical dimensions without an explicit verified mapping;
- Modify Carrier physical facts through Canvas operations;
- Choose a production scale, tolerance, or engineering geometry autonomously;
- Expose customer design content or geometry to unauthorized contexts.

### 10.9 MVP Scope（MVP范围）

The MVP includes:

- Create a rectangular 2D Canvas for a Carrier;
- Record name, coordinate type, width, height, unit, orientation, origin, scale/mapping source, aspect ratio, status, creator, and history;
- Support normalized design coordinates and explicit mapping to confirmed Carrier dimensions;
- Link a Canvas to Design Versions, design preview Assets, Regions, Elements, and Visualizations;
- Record simple safe area and perspective anchors where needed;
- Detect and display dimension or aspect-ratio mismatch;
- Preserve Canvas versions and exact downstream references;
- Supersede or archive through explicit audited actions;
- Let AI suggest geometry, mapping, and mismatch warnings while requiring human confirmation.

The MVP does not require:

- Full online vector or CAD editing;
- Arbitrary curved-surface or multi-plane modeling;
- Engineering-grade production geometry;
- Automatic object-level parsing of all CDR/AI source files;
- Automatic physical scale confirmation from one image;
- Free-roaming 3D space or complete BIM integration.

### 10.10 Future Evolution（未来演进）

Later phases may add:

- Multi-plane, curved, cylindrical, volumetric, and 3D Canvases;
- Vector-object and layer-aware import from supported source formats;
- Advanced safe areas, bleed, cutting, folding, mounting, and production coordinates;
- Multiple viewpoints and calibrated camera models;
- Shared layout templates and reusable Canvas patterns;
- Parametric responsive layouts for Carrier families;
- Engineering tolerance, fabrication scale, nesting, and production export;
- CAD, BIM, digital-twin, spatial-scan, and installation-coordinate integration.

Future evolution must preserve coordinate-system identity, physical/design separation, source mapping, protected content, version history, and downstream provenance.

### 10.11 Examples（示例）

#### Valid Canvas Examples（正确示例）

- `一楼大厅入口左侧背景墙–正面设计画布`
- `会议室主背景墙–方案设计画布`
- `展厅入口展柜–正面展示画布`
- `导视牌–A面设计画布`

#### Not a Canvas（不应作为设计画布的示例）

- “会议室主背景墙” — this is a Carrier;
- “大厅现场照片01.jpg” — this is a Digital Asset;
- “平面稿V3.jpg” — this is a design preview Asset representing content;
- “Logo区域” — this is a Region;
- “党建标题文字” — this is an Element;
- “效果图V2” — this is a Visualization;
- “宽6000mm×高3000mm” — this is a dimension fact, not the Canvas identity.

#### Boundary Examples（边界示例）

1. One flat wall with one jointly managed design face normally uses one Carrier and one active Canvas containing several Regions.
2. A double-sided sign may be one Carrier with separate A-side and B-side Canvases when each face has independent design content.
3. Several alternative design proposals may use the same Canvas geometry but different Design Versions.
4. If a confirmed wall dimension changes from 6000×3000mm to 5800×3000mm, do not silently stretch the approved design. Create a new Canvas geometry/version and evaluate impact.
5. A JPG preview may be attached as the approved content Asset, while Canvas records the coordinate space and mapping used to place that content.
6. Perspective mapping into three site photos may produce three transformations and Visualizations while still referencing the same Canvas and Carrier.

### 10.12 BO-007 Review Checklist（BO-007审核清单）

- [x] Canvas is a design coordinate surface bound to one Carrier;
- [x] Canvas, Carrier, Design, Design Version, Digital Asset, Region, Element, and Visualization are correctly separated;
- [x] Every Canvas belongs to exactly one Carrier;
- [x] One Carrier may have multiple Canvases when design faces or mappings are independently managed;
- [x] Canvas defines explicit coordinates, extent, unit, orientation, and geometry source;
- [x] Canvas coordinates and physical measurements require explicit mapping;
- [x] Draft → Active → Superseded → Archived is correct;
- [x] Active Canvas does not mean approved design content;
- [x] Geometry or aspect-ratio mismatch cannot be hidden by silently stretching or cropping approved content;
- [x] Frozen and approved downstream work preserves the exact Canvas version;
- [x] MVP rectangular 2D simplification is acceptable and explicit;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling CAD/vector editing, complex 3D geometry, or production engineering forward;
- [x] Examples reflect real design-coordinate boundaries.

---

## 11. Business Object 008 – Region（业务对象008：设计区域）

### 11.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Region` |
| Canonical Chinese Name（标准中文名） | 设计区域 |
| Entry ID（词条编号） | `BO-008` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 区域、标注区域（仅在设计或材质标注界面） |
| Prohibited Ambiguous Terms（禁止混用） | 位置、载体、画布、墙面分段、设计元素、物料、施工部件、图片蒙版 |

### 11.2 Definition（定义）

A Region is a versioned, purpose-defined geometric subdivision within exactly one Canvas and one Design Version context. It groups, constrains, protects, or assigns meaning, material, process, or behavior to part of the design space.

Region（设计区域）是在一个 Canvas（设计画布）和一个 Design Version（设计版本）上下文中，为特定目的建立的、带版本的几何划分。它用于对设计空间的一部分进行分组、约束、保护，或赋予内容、材料、工艺及行为含义。

A Region may be represented by a rectangle, polygon, path, mask, or another supported geometry. Geometry alone is not enough: every Region must state its business purpose.

Common Region Purposes include:

- `Content Region（内容区域）`: groups related text, image, logo, or decorative Elements;
- `Material Region（材质区域）`: receives a Material Assignment and related process intent;
- `Protected Region（保护区域）`: content or geometry must not be altered by AI or automated fitting;
- `Exclusion Region（禁止区域）`: design, generation, drilling, or installation must avoid the area according to its rule;
- `Process Region（工艺区域）`: identifies a distinct fabrication or installation treatment;
- `Reference Region（参考区域）`: supports alignment, calibration, or review without becoming final content.

Region is distinct from:

- Location（位置）and Carrier（载体）: physical reality;
- Canvas（设计画布）: the complete coordinate surface containing Regions;
- Element（设计元素）: an individual design object inside or associated with a Region;
- Material Definition（材料定义）: the standardized material knowledge record;
- Material Assignment（材料指派）: the decision linking a Material Definition and parameters to a Region;
- Component（制作部件）: a future production object derived through explicit planning, not automatically identical to a Region;
- Image Mask（图片蒙版）: one technical representation that may encode Region geometry but is not the business identity itself.

### 11.3 Purpose（目的）

Region exists to:

1. Let users explicitly mark which part of an approved design uses which material or process;
2. Protect text, logos, layout, key shapes, and other confirmed content from uncontrolled AI changes;
3. Separate semantic design meaning from raw pixels and file layers;
4. Provide controlled input for visualization, consistency checking, quotation/BOM evolution, and production planning;
5. Express exclusion, obstacle, safe, alignment, and process zones without changing Carrier identity;
6. Preserve exact boundaries, purposes, assignments, and source Design Version used by downstream output;
7. Support human review of AI-proposed segmentation and material mapping.

### 11.4 Creation Rule（创建规则）

A Region may be created when part of a Canvas must be independently identified for content grouping, protection, material assignment, process treatment, exclusion, calibration, or review.

Creation requires at minimum:

- Exactly one Canvas（所属设计画布）;
- Exactly one Design Version context（所属设计版本上下文）;
- Region Name or stable label（区域名称或稳定标签）;
- Region Purpose（区域用途）;
- Explicit geometry in Canvas coordinates（画布坐标中的明确几何边界）;
- Geometry source: manual, imported, AI-proposed, or derived（几何来源）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

Optional information includes contained Elements, z-order, parent Region, protection policy, overlap rule, Material Assignment, process intent, confidence, review status, and notes.

If AI proposes a Region, it remains Draft and visibly AI-proposed until an authorized human confirms purpose and geometry.

### 11.5 Lifecycle（生命周期）

The canonical Region lifecycle is:

```text
Draft（草稿）
→ Active（有效）
→ Superseded（已被替代）
→ Archived（已归档）
```

Lifecycle meanings:

- `Draft（草稿）`: geometry, purpose, containment, overlap, and assignments may be edited and reviewed.
- `Active（有效）`: the Region is the current valid definition for authorized work in its Design Version context.
- `Superseded（已被替代）`: a newer Region or Region Version replaces it for new downstream work while historical references remain.
- `Archived（已归档）`: the superseded Region is hidden from normal selection but retained for history and provenance.

Rules:

- Region lifecycle is not customer design-approval lifecycle.
- A Region included in an Approved Design Version, Frozen Package Version, or approved Visualization is immutable in that referenced snapshot.
- Changing geometry, purpose, protection, containment, or a business-significant assignment after official use creates a new Region Version or Design Version.
- Archiving a Region does not delete Elements, assignments, decisions, or downstream output that historically referenced it.

### 11.6 Business Rules（业务规则）

1. Every Region belongs to exactly one Canvas and one Design Version context.
2. Region geometry is expressed in the Canvas coordinate system and must identify the Canvas Version used.
3. Every Region has at least one explicit business purpose; an unnamed arbitrary selection is not an official Region.
4. Region is design representation, not physical Carrier identity and not automatically a production Component.
5. A Region may contain zero or more Elements. An Element's membership and positioning must be explicit.
6. Regions may be nested when containment has clear business meaning; cycles are prohibited.
7. Overlap is permitted only when purposes and precedence are explicit. Accidental or unresolved overlap must be flagged.
8. Material Regions that overlap with conflicting Material Assignments must not proceed to approved visualization or downstream planning until resolved.
9. Protected Regions prevent unauthorized automated changes to included content, boundary, proportions, and required relationships.
10. Exclusion Regions must state what is excluded, such as design content, drilling, installation, or generation, and why.
11. Changing a Region boundary must not silently move, crop, distort, omit, or reassign approved Elements.
12. Region names are not stable identity. Stable ID and version distinguish similarly named areas.
13. Alternative Design Versions have separate Region definitions even when copied from a common source.
14. Material Assignment, process intent, and protection policy remain separate records or explicit attributes with their own provenance; they are not inferred solely from color or appearance.
15. A Region may be derived from imported file layers or masks, but imported technical structure requires human validation before becoming business truth.
16. Frozen downstream work preserves exact Region geometry, purpose, assignments, source Design Version, and Canvas Version.
17. Region records referenced by approved or frozen work are not destructively deletable.

### 11.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Canvas（设计画布） | Every Region belongs to exactly one Canvas and uses its coordinate system and version. |
| Design Version（设计版本） | Every Region belongs to one Design Version context; alternatives and revisions preserve separate Region history. |
| Parent / Child Region（父 / 子区域） | Regions may form an acyclic hierarchy when containment is meaningful. |
| Element（设计元素） | Regions may group or constrain Elements; exact membership and protection are explicit. |
| Material Assignment（材料指派） | A Material Region may receive one current compatible assignment per applicable layer or purpose. |
| Process（工艺） | A Process Region may state intended fabrication or installation treatment without yet becoming a production Component. |
| Protected Content（受保护内容） | Protected Regions and protected Elements define content and geometry that automation must preserve. |
| Exclusion / Obstacle Rule（禁止 / 障碍规则） | Exclusion Regions identify areas to avoid with a stated scope and reason. |
| Digital Asset（数字资产） | Masks, layer files, previews, and annotations may represent Region geometry but do not replace Region identity. |
| Visualization（效果图） | Visualization uses exact Regions, assignments, protection rules, and Canvas mapping as controlled input. |
| Package Version（资料包版本） | Frozen packages preserve Region references and business-significant configuration used downstream. |

### 11.8 AI Responsibilities（AI职责）

AI may:

- Propose Region boundaries and purposes from authorized design previews, layers, masks, annotations, and user instructions;
- Detect text, logo, image, decoration, background, empty, obstacle, and candidate material areas;
- Suggest nested structure, Element grouping, protection, exclusion, and material-zone candidates;
- Identify gaps, accidental overlap, conflicting assignments, out-of-bounds geometry, or missing protection;
- Compare Region geometry across Design Versions and summarize changes;
- Assist consistency checking between approved design content and generated Visualization;
- Produce confidence and source information for every AI-proposed Region.

AI must not:

- Activate, supersede, archive, merge, split, or delete an official Region without human confirmation;
- Change Region geometry, purpose, protection, containment, or assignment referenced by approved or frozen work;
- Infer material or process solely from color, texture, or visual similarity as confirmed fact;
- Move, crop, stretch, omit, redraw, rewrite, or regroup approved Elements to fit a proposed Region;
- Remove or weaken a Protected or Exclusion Region autonomously;
- Resolve conflicting overlapping material regions without authorized human decision;
- Convert imported layers or generated masks directly into business truth without validation;
- Expose customer design segmentation or content to unauthorized contexts.

### 11.9 MVP Scope（MVP范围）

The MVP includes:

- Create rectangular or polygonal Regions on a 2D Canvas;
- Support Content, Material, Protected, Exclusion, Process, and Reference purposes;
- Record name, purpose, geometry, Canvas Version, Design Version, source, creator, status, confidence, and history;
- Support manual drawing and AI-proposed Regions with visible provenance;
- Attach or associate Elements where available;
- Assign one or more non-conflicting business purposes to a Region;
- Assign a Material Definition and basic parameters through Material Assignment;
- Define simple parent/child containment;
- Detect out-of-bounds geometry, invalid polygons, accidental overlap, material conflicts, and missing protection;
- Preserve Region versions and exact references in Visualizations and frozen downstream work;
- Supersede or archive through explicit audited actions;
- Require human confirmation before AI-proposed Regions become Active.

The MVP does not require:

- Full vector-object editing or automatic parsing of every CDR/AI layer;
- Arbitrary 3D volumetric segmentation;
- Automatic production-component decomposition;
- Complete nesting, cutting, machining, or installation planning;
- Autonomous material/process confirmation;
- Pixel-perfect semantic segmentation for every input without human correction.

### 11.10 Future Evolution（未来演进）

Later phases may add:

- Curved, multi-plane, volumetric, and 3D Regions;
- Rich vector paths, boolean operations, layer import, and editable masks;
- Parametric Regions and reusable material/process templates;
- Production Components derived through controlled planning;
- Cutting, routing, printing, lighting, electrical, mounting, and installation zones;
- Region-level quantity, area, perimeter, thickness, weight, cost, and tolerance calculations;
- Automated BOM and quotation assistance with human-confirmed rules;
- Advanced overlap, z-order, occlusion, and assembly relationships;
- Region knowledge reuse and design/material recommendation.

Future evolution must preserve Region purpose, geometry version, source, protected content, Canvas/Design references, material/process provenance, and downstream traceability.

### 11.11 Examples（示例）

#### Valid Region Examples（正确示例）

- `主标题文字保护区 – Protected Region`
- `Logo亚克力字区域 – Material Region + Protected Region`
- `背景PVC板区域 – Material Region`
- `墙面插座避让区 – Exclusion Region`
- `灯带安装区域 – Process Region`
- `画布定位参考框 – Reference Region`

#### Not a Region（不应作为设计区域的示例）

- “会议室主背景墙” — this is a Carrier;
- “正面设计画布” — this is a Canvas;
- “党建标题文字” — this is an Element;
- “3mm红色亚克力” — this is a Material Definition or assignment parameter;
- “效果图V2” — this is a Visualization;
- “平面稿.jpg中的红色像素” — raw pixels are not automatically a business Region;
- “宽1200mm×高300mm” — this is geometry or measurement, not Region identity.

#### Boundary Examples（边界示例）

1. One long wall remains one Carrier and one Canvas; the title, logo, background panel, and light strip can be separate Regions.
2. A Logo may be one protected Element inside a Material Region that assigns acrylic lettering.
3. A power socket shown in a site photo is physical reality. Its avoid area becomes an Exclusion Region only after mapped into the Canvas with confirmed purpose.
4. If two Material Regions overlap and specify different materials for the same layer, the conflict must be resolved before visualization approval.
5. Changing the boundary of an approved Logo Region requires a new Design Version; it cannot silently modify the approved version.
6. An AI-generated mask remains a proposed technical artifact until a human confirms it as a Region.

### 11.12 BO-008 Review Checklist（BO-008审核清单）

- [x] Region is a purpose-defined geometric subdivision within one Canvas and Design Version context;
- [x] Region, Carrier, Canvas, Element, Material Definition, Material Assignment, production Component, and image mask are correctly separated;
- [x] Every Region belongs to exactly one Canvas and one Design Version context;
- [x] Content, Material, Protected, Exclusion, Process, and Reference purposes are correct;
- [x] Region geometry uses exact Canvas coordinates and version;
- [x] Nested Regions are acyclic and overlapping Regions require explicit purpose and precedence;
- [x] Conflicting Material Assignments block approved downstream use;
- [x] Protected and Exclusion Regions cannot be weakened by AI;
- [x] Draft → Active → Superseded → Archived is correct;
- [x] Region lifecycle is separate from customer design approval;
- [x] Boundary changes cannot silently alter approved Elements;
- [x] Frozen work preserves exact Region geometry, purpose, assignments, and source versions;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling full vector editing, 3D segmentation, or production decomposition forward;
- [x] Examples reflect real material, content, protection, and exclusion boundaries.

---

## 12. Business Object 009 – Element（业务对象009：设计元素）

### 12.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Element` |
| Canonical Chinese Name（标准中文名） | 设计元素 |
| Entry ID（词条编号） | `BO-009` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 元素、设计对象（仅在设计界面上下文明确时） |
| Prohibited Ambiguous Terms（禁止混用） | 区域、图层、像素、数字资产、材料、制作部件、效果图对象 |

### 12.2 Definition（定义）

An Element is an identifiable design-content object positioned within exactly one Canvas and one Design Version context. It represents content that users recognize and may need to preserve, review, group, style, version, or trace independently.

Element（设计元素）是在一个 Canvas（设计画布）和一个 Design Version（设计版本）上下文中定位的、可识别的设计内容对象。它代表用户能够识别，并可能需要独立保护、审核、分组、设定样式、版本化或追溯的内容。

Common Element Types include:

- `Text Element（文字元素）`;
- `Logo Element（Logo元素）`;
- `Image Element（图片元素）`;
- `Icon / Symbol Element（图标 / 符号元素）`;
- `Shape Element（形状元素）`;
- `Line / Path Element（线条 / 路径元素）`;
- `Decoration Element（装饰元素）`;
- `Group Element（组合元素）` when supported by explicit child relationships.

Element is distinct from:

- Region（设计区域）: a purpose-defined geometric subdivision that may contain or constrain Elements;
- Digital Asset（数字资产）: a file or stored binary used by or representing an Element;
- File Layer（文件图层）: a technical structure imported from a design application;
- Pixel / Mask（像素 / 蒙版）: technical representations, not business identity;
- Material Assignment（材料指派）: a material/process decision applied through a Region or explicit target;
- Production Component（制作部件）: a future fabrication object derived through controlled planning;
- Visualization Object（效果图对象）: a rendered representation derived from the Element and related configuration.

### 12.3 Purpose（目的）

Element exists to:

1. Protect exact customer-approved text, logos, images, layout objects, and key design content;
2. Make missing, changed, moved, distorted, or rewritten content detectable;
3. Preserve each important object's identity, type, source, geometry, order, and version;
4. Connect design content to Regions, protection policies, assets, material intent, review decisions, and Visualizations;
5. Support strict fidelity checking between approved flat design and generated output;
6. Allow human correction of AI-proposed extraction without requiring full source-file parsing;
7. Distinguish real design objects from raw pixels, imported layers, and production components.

### 12.4 Creation Rule（创建规则）

An Element may be created when a recognizable content object must be individually preserved, reviewed, grouped, mapped, compared, or traced.

An Element may originate from:

- Manual annotation on a design preview;
- Imported supported vector/layer data;
- A customer-provided Digital Asset such as a logo or image;
- AI-proposed detection or OCR requiring human confirmation;
- Copying from a prior Design Version with explicit lineage.

Creation requires at minimum:

- Exactly one Canvas（所属设计画布）;
- Exactly one Design Version context（所属设计版本上下文）;
- Element Type（元素类型）;
- Element Name or stable label（元素名称或稳定标签）;
- Position and geometry in Canvas coordinates（画布坐标中的位置与几何）;
- Content source and extraction method（内容来源与提取方式）;
- Protection status or policy（保护状态或策略）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

Type-specific minimum information:

- Text Element: exact original text or explicit `Unreadable / Unknown`, writing direction, and source;
- Logo/Image Element: exact source Asset reference or explicit visual-source region;
- Shape/Path Element: geometry or a source representation sufficient for the current workflow;
- Group Element: explicit child relationships and ordering without cycles.

AI-proposed Elements remain Draft with confidence and source until an authorized human confirms identity, content, geometry, and protection.

### 12.5 Lifecycle（生命周期）

The canonical Element lifecycle is:

```text
Draft（草稿）
→ Active（有效）
→ Superseded（已被替代）
→ Archived（已归档）
```

Lifecycle meanings:

- `Draft（草稿）`: identity, type, content, geometry, grouping, and protection may be corrected and reviewed.
- `Active（有效）`: the Element is the current valid definition in its Design Version context.
- `Superseded（已被替代）`: a newer Element or Element Version replaces it for new downstream use while historical references remain.
- `Archived（已归档）`: the superseded Element is removed from normal active selection but retained for provenance and reconstruction.

Rules:

- Element lifecycle is not customer approval lifecycle.
- Elements inside an Approved Design Version or Frozen Package Version are immutable in that referenced snapshot.
- Changing text, source image, logo, geometry, scale, orientation, grouping, z-order, or protection after approval requires a new Design Version or explicit successor Element.
- Removing an approved Element is a business-significant change, not a deletion shortcut.

### 12.6 Business Rules（业务规则）

1. Every Element belongs to exactly one Canvas and one Design Version context.
2. Every Element has a stable identity independent of display name, imported file layer name, pixel location, or storage path.
3. Element geometry is expressed in an exact Canvas coordinate system and version.
4. An Element may belong to or be referenced by one or more Regions when purposes differ, but containment, overlap, and protection effects must be explicit.
5. Element groups form an acyclic structure. An Element cannot contain itself directly or indirectly.
6. Exact text content is protected data. AI must not correct spelling, paraphrase, translate, add, omit, reorder, or replace characters without an authorized new Design Version.
7. Text extraction uncertainty must remain visible. Unreadable text must not be guessed and stored as confirmed content.
8. A Logo Element must preserve its approved source, proportions, orientation, colors where protected, and clear-space or brand rules when provided.
9. Image Elements preserve exact source Asset version, crop, placement, aspect ratio, and transformation used by approved design.
10. Geometry, scale, rotation, z-order, opacity, and grouping changes are versioned design changes when they affect visible output.
11. Protected Elements cannot be redrawn by a generative model as a substitute for exact compositing or controlled rendering.
12. Decorative appearance does not make an Element optional. An approved Element remains required unless an authorized change removes it.
13. A file layer may map to zero, one, or many Elements; import mapping requires validation and provenance.
14. Raster design previews may still define protected Elements through manual or AI-assisted annotation even when source objects cannot be parsed.
15. Material and process are not inferred as confirmed facts solely from Element color or visual appearance.
16. Direct Material Assignment to an Element is allowed only when the material model explicitly supports it; otherwise assignment occurs through a Material Region containing the Element.
17. Frozen downstream work preserves exact Element identity, content, source Asset version, geometry, order, grouping, protection, Canvas Version, and Design Version.
18. Elements referenced by approved or frozen work are not destructively deletable.

### 12.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Canvas（设计画布） | Every Element is positioned within exactly one Canvas and uses its exact coordinate version. |
| Design Version（设计版本） | Every Element belongs to one Design Version context and is frozen with approved design snapshots. |
| Region（设计区域） | Regions may contain, group, protect, exclude, or assign material/process intent to Elements. |
| Parent / Child Element（父 / 子元素） | Group Elements may contain ordered children through an acyclic explicit relationship. |
| Digital Asset（数字资产） | Logos, images, source files, previews, fonts, or masks may be source Assets; the Asset is not the Element identity itself. |
| Protected Content（受保护内容） | Protection policy defines which content, geometry, appearance, and relationships automation must preserve. |
| Material Assignment（材料指派） | Material is normally assigned through a Region; direct Element targeting requires explicit supported semantics. |
| Approval / Design Confirmation（审核批准 / 设计确认） | Approval targets an exact Design Version containing exact Element snapshots. |
| Visualization（效果图） | Visualization must represent every required protected Element using exact source and mapping provenance. |
| Consistency Check（一致性检查） | Checks compare presence, text, source identity, geometry, proportions, placement, and protected appearance. |

### 12.8 AI Responsibilities（AI职责）

AI may:

- Propose Element detection, type, bounding geometry, grouping, reading order, z-order, and Region membership;
- Perform OCR and logo/image matching with confidence and exact source references;
- Identify possibly missing, duplicated, moved, distorted, cropped, recolored, or rewritten Elements;
- Compare Elements across Design Versions and summarize changes;
- Suggest which Elements require protection based on customer approval and business rules;
- Assist conversion of supported file layers into proposed Elements;
- Generate consistency-check evidence for human review.

AI must not:

- Activate, supersede, archive, merge, split, group, ungroup, or delete an official Element without human confirmation;
- Correct, rewrite, translate, paraphrase, add, omit, reorder, or guess approved text;
- Redraw or substitute an approved Logo or Image when exact source compositing is required;
- Change position, size, proportions, rotation, z-order, crop, color, opacity, grouping, or protection of approved Elements;
- Mark an unreadable or low-confidence extraction as confirmed content;
- Decide that an approved decorative Element is unimportant and may be removed;
- Infer confirmed material/process from visual appearance alone;
- Change Element snapshots referenced by Approved Design Versions, Frozen Package Versions, or approved Visualizations;
- Expose protected customer content or source Assets to unauthorized contexts.

### 12.9 MVP Scope（MVP范围）

The MVP includes:

- Manually create or AI-propose Text, Logo, Image, Icon/Symbol, Shape, Line/Path, Decoration, and simple Group Elements on a 2D Canvas;
- Record name, type, exact content or source Asset, geometry, transformation, z-order, Region membership, protection policy, source, creator, confidence, status, and history;
- Support exact text storage with visible OCR confidence and human correction before confirmation;
- Protect approved text, logos, images, proportions, layout, and key decorative Elements;
- Support simple parent/child grouping without cycles;
- Compare required Element presence and basic geometry between approved design input and generated Visualization;
- Preserve Element snapshots and exact references in approved/frozen downstream work;
- Supersede or archive through explicit audited actions;
- Let AI propose extraction and consistency findings while requiring human confirmation.

The MVP does not require:

- A complete online vector-design editor;
- Guaranteed object-level parsing of every CDR/AI file;
- Full font licensing, font substitution, or typography engine automation;
- Automatic recreation of missing source vectors or logos;
- Production-component and machining decomposition;
- Autonomous correction of customer text or design content;
- Perfect object extraction from every raster image without human annotation.

### 12.10 Future Evolution（未来演进）

Later phases may add:

- Rich vector paths, editable typography, layer import, symbols, components, and reusable design systems;
- Font packaging, licensing checks, outline conversion, and production-safe text handling;
- Brand-rule validation for logos, colors, clear space, and proportions;
- Parametric Elements and responsive layout rules;
- Element-to-production-component derivation with material, process, thickness, mounting, and quantity;
- Advanced OCR, logo matching, image provenance, and semantic comparison;
- Multi-plane and 3D Elements;
- Design reuse, template intelligence, and cross-Project recommendations.

Future evolution must preserve exact content, source rights, identity, geometry version, protected state, Design/Canvas context, approval history, and downstream provenance.

### 12.11 Examples（示例）

#### Valid Element Examples（正确示例）

- `“党建引领” – Text Element – Protected`
- `客户单位Logo – Logo Element – Protected`
- `人物照片01 – Image Element – Protected`
- `五角星图标 – Icon/Symbol Element`
- `红色飘带造型 – Shape/Decoration Element`
- `标题文字组合 – Group Element`

#### Not an Element（不应作为设计元素的示例）

- “Logo保护区” — this is a Region;
- “正面设计画布” — this is a Canvas;
- “客户Logo.ai” — this is a Digital Asset;
- “3mm亚克力” — this is a Material Definition or parameter;
- “亚克力Logo制作件” — this is a future production Component;
- “效果图里的Logo像素” — this is rendered output evidence, not the source Element identity.

#### Boundary Examples（边界示例）

1. A title containing six Chinese characters may be one Text Element when reviewed and positioned as one object; per-character production parts may be derived later without changing the design Element.
2. A Logo Element references the exact approved logo Asset. AI must composite or render from that source rather than invent a visually similar logo.
3. A raster JPG without editable layers can still have manually marked Text and Logo Elements with protected geometry and source regions.
4. A group of decorative stars may be separate Elements or one Group Element depending on whether they require independent identity, positioning, review, or downstream handling.
5. If the customer changes one word in approved text, create a new Design Version and successor Text Element rather than editing the approved snapshot.
6. A Material Region may contain several Elements sharing one material assignment while each Element remains independently checkable for presence and position.

### 12.12 BO-009 Review Checklist（BO-009审核清单）

- [x] Element is an identifiable design-content object within one Canvas and Design Version context;
- [x] Element, Region, Digital Asset, file layer, pixel/mask, Material Assignment, production Component, and rendered object are correctly separated;
- [x] Text, Logo, Image, Icon/Symbol, Shape, Line/Path, Decoration, and Group types are correct;
- [x] Every Element belongs to exactly one Canvas and one Design Version context;
- [x] Element geometry uses exact Canvas coordinates and version;
- [x] Group relationships are explicit and acyclic;
- [x] Exact text cannot be corrected, translated, guessed, added, omitted, or reordered by AI;
- [x] Approved Logo and Image sources, proportions, crop, placement, and protected appearance are preserved;
- [x] Draft → Active → Superseded → Archived is correct;
- [x] Element lifecycle is separate from customer design approval;
- [x] Approved or frozen Element snapshots are immutable;
- [x] Raster previews may still define protected Elements without full source-file parsing;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling full vector editing, universal CDR/AI parsing, typography automation, or production decomposition forward;
- [x] Examples reflect real content-identity and protection boundaries.

---

## 13. Business Object 010 – Survey Activity（业务对象010：现场勘查活动）

### 13.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Survey Activity` |
| Canonical Chinese Name（标准中文名） | 现场勘查活动 |
| Entry ID（词条编号） | `BO-010` |
| Domain（所属领域） | Survey Domain（勘查领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 勘查任务、现场勘查（在任务或流程界面） |
| Prohibited Ambiguous Terms（禁止混用） | 到访记录、勘查包、现场照片、测量记录、位置、载体、验收活动 |

### 13.2 Definition（定义）

A Survey Activity is a planned and managed Project activity whose purpose is to collect, verify, organize, and assess physical-site facts and customer-side requirements needed for downstream design and delivery work.

Survey Activity（现场勘查活动）是 Project（项目）中的一种计划和管理活动，其目的是采集、核实、组织并评估后续设计与交付所需的现场物理事实和客户方要求。

A Survey Activity may contain one or more Visits, may cover one or more Locations and Carriers, and may require supplemental work before it is considered complete.

Survey Activity is distinct from:

- Visit（到访记录）: one actual occurrence of people attending or remotely verifying a site at a specific time;
- Survey Observation（勘查观察）: one time-specific recorded fact, measurement, condition, constraint, or statement;
- Digital Asset（数字资产）: a photo, video, audio, sketch, annotated image, or document captured or received;
- Survey Package（现场勘查包）: a controlled handoff package assembled from selected survey information and other sources;
- Package Freeze（资料包冻结）: the human-authorized act making a Package Version official and immutable;
- Acceptance / Inspection（验收 / 检查）: later verification of delivered work, not the initial survey purpose.

### 13.3 Purpose（目的）

Survey Activity exists to:

1. Turn informal site visits and verbal notes into a planned, accountable, traceable business activity;
2. Define what must be inspected, measured, photographed, discussed, or confirmed before design begins;
3. Coordinate assigned people, planned dates, Locations, Carriers, checklists, Visits, and open questions;
4. Preserve time-specific physical reality and customer statements without overwriting earlier observations;
5. Identify missing, conflicting, uncertain, or unsafe information before formal handoff;
6. Provide structured source information for Survey Package, Design Package, AI Design Brief, and visualization;
7. Reduce repeated clarification, forgotten dimensions, missing angles, wrong scope, and preventable return visits.

### 13.4 Creation Rule（创建规则）

A Survey Activity may be created when a Project needs structured collection or verification of site facts or customer requirements.

Creation requires at minimum:

- Exactly one Project（所属项目）;
- Survey Purpose / Type（勘查目的或类型）;
- Survey Scope summary（勘查范围摘要）;
- Responsible Stakeholder / Survey Owner（负责人）;
- Planned or required timeframe（计划或要求时间）;
- At least one target Location, target Carrier, or explicit “to be identified” scope（目标位置、载体或待识别范围）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

Optional information includes assigned participants, customer contact, checklist template, access appointment, equipment, safety notes, expected photo angles, required measurements, old-content removal questions, budget/style questions, and prerequisites.

Common Survey Types include:

- `Initial Survey（首次勘查）`;
- `Supplemental Survey（补充勘查）`;
- `Verification Survey（复核勘查）`;
- `Pre-design Survey（设计前勘查）`;
- `Pre-installation Verification（安装前复核，后续阶段）`.

AI may prepare a Survey Activity Draft and checklist from authorized Project context, but an authorized human confirms official scope, assignment, and schedule.

### 13.5 Lifecycle（生命周期）

The canonical Survey Activity lifecycle is:

```text
Draft（草稿）
→ Planned（已计划）
→ In Progress（进行中）
→ Completed（已完成）
→ Archived（已归档）

Draft / Planned / In Progress
→ Cancelled（已取消）
→ Archived（已归档）
```

Lifecycle meanings:

- `Draft（草稿）`: purpose, scope, assignment, checklist, and schedule are being prepared.
- `Planned（已计划）`: responsible person, intended scope, and planned execution basis are confirmed sufficiently to proceed.
- `In Progress（进行中）`: at least one Visit or active collection/verification task has started, while survey work remains open.
- `Completed（已完成）`: an authorized human has concluded the planned survey activity and recorded completeness, missing information, conflicts, and follow-up needs.
- `Cancelled（已取消）`: the activity will not proceed or continue; reason and impact are recorded.
- `Archived（已归档）`: the completed or cancelled activity is removed from normal active work views while retained for history.

Rules:

- Completed does not mean every desired fact is known. Missing or unresolved information must remain explicit.
- Completion of Survey Activity does not freeze a Survey Package and does not authorize design automatically.
- Reopening a Completed Survey Activity requires an explicit decision, or a new Supplemental/Verification Survey Activity may be created.
- Cancelled activities retain Visits, observations, assets, commitments, costs, and reasons already recorded.
- Project pause or closure does not silently change Survey Activity status without an explicit workflow decision.

### 13.6 Business Rules（业务规则）

1. Every Survey Activity belongs to exactly one Project.
2. One Project may contain multiple Survey Activities for different scopes, times, Locations, Carriers, or purposes.
3. One Survey Activity may contain zero or more Visits while Draft/Planned and one or more Visits or explicit remote-verification records when Completed, unless cancellation explains otherwise.
4. A Visit is one execution occurrence; Survey Activity is the broader managed task and may span several Visits.
5. Survey scope must identify included Locations, Carriers, questions, required evidence, and known exclusions or uncertainty.
6. Survey Activity Owner is accountable for planning and completion assessment; individual observations still preserve their actual recorder.
7. Planned checklist items may be changed before completion, but reason and history are retained when the change affects scope or promised coverage.
8. Physical observations are time-specific. Current truth may change, but prior Visit facts are not overwritten.
9. Customer statements collected during survey must identify speaker, time, source, confidence, and whether they are confirmed requirements, assumptions, or pending decisions.
10. Measurements preserve unit, precision, method, recorder, time, and target Location/Carrier.
11. Photos and other assets preserve capture time, source, target context, viewpoint or category where available, and upload integrity.
12. Conflicting observations or measurements are preserved and explicitly resolved; the system must not silently choose the newest value.
13. Completing a Survey Activity requires a completeness assessment against its scope and checklist.
14. Missing information must produce an explicit gap, risk, follow-up task, or accepted exception.
15. Only selected, reviewed information becomes part of a Survey Package Version; raw survey history remains broader than the handoff package.
16. AI-generated extraction and summaries remain proposals until human confirmation.
17. Survey Activity records referenced by frozen downstream work are not destructively deletable.

### 13.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Every Survey Activity belongs to exactly one Project; one Project may contain many Survey Activities. |
| Stakeholder（项目相关方） | Survey Owner, survey operators, customer contacts, and other participants hold explicit scoped roles. |
| Location（位置） | A Survey Activity may cover one or more Locations and may identify new proposed Locations. |
| Carrier（载体） | A Survey Activity may inspect one or more Carriers and propose new Carrier records for confirmation. |
| Visit（到访记录） | One Survey Activity may contain multiple actual Visits or verification occurrences. |
| Observation / Measurement（观察 / 测量记录） | Time-specific facts are collected within Visit and target context, not stored as timeless activity text only. |
| Digital Asset（数字资产） | Photos, videos, audio, annotated images, sketches, and customer documents are linked with source and context. |
| Requirement / Constraint（需求 / 约束） | Survey may collect proposed or confirmed requirements and physical constraints with status and provenance. |
| Survey Package（现场勘查包） | Selected reviewed information from one or more Survey Activities may be assembled into a controlled Package Version. |
| Decision / Exception（决策 / 异常） | Scope changes, unresolved gaps, accepted risks, and completion decisions are explicit records. |
| AI Design Brief（AI设计简报） | AI uses only authorized, versioned, reviewed inputs rather than treating the raw activity as automatically confirmed truth. |

### 13.8 AI Responsibilities（AI职责）

AI may:

- Draft survey scope, checklist, photo-angle requirements, measurement needs, questions, and risk prompts from authorized Project context;
- Transcribe authorized audio and extract proposed Locations, Carriers, dimensions, conditions, obstacles, requirements, contacts, and commitments;
- Classify photos and group them by proposed Location, Carrier, viewpoint, or purpose;
- Detect missing photo angles, measurements, scope answers, customer content, or confirmation evidence;
- Identify inconsistent dimensions, contradictory statements, low-quality photos, possible old-wall removal issues, and safety/access risks;
- Summarize Visits, open questions, completeness, and follow-up suggestions;
- Prepare draft Survey Package content for human selection and review.

AI must not:

- Create, plan, start, complete, cancel, archive, or reopen an official Survey Activity without authorized human action;
- Confirm a Location, Carrier, measurement, physical condition, requirement, commitment, or customer statement solely from inference;
- Mark the survey complete or sufficient for design;
- Choose between conflicting measurements or statements as final truth without human resolution;
- Guess unreadable dimensions, hidden conditions, missing photos, speaker identity, or customer intent;
- Freeze a Survey Package or authorize design start;
- Rewrite earlier observations when newer information appears;
- Expose customer site photos, addresses, contact details, or survey data to unauthorized contexts.

### 13.9 MVP Scope（MVP范围）

The MVP includes:

- Create Initial, Supplemental, or Verification Survey Activities under a Project;
- Record purpose, type, scope, owner, participants, target Locations/Carriers, planned time, checklist, prerequisites, status, and history;
- Plan and record multiple Visits;
- Capture photos, dimensions, conditions, obstacles, existing content, removal/restoration needs, customer requirements, style/budget direction, access, and open questions;
- Support mobile/PWA collection with local draft, visible synchronization status, resumable upload, and retry where technically feasible;
- Track checklist completion, missing information, conflicts, risks, exceptions, and follow-up needs;
- Complete or cancel through explicit audited actions;
- Preserve raw survey history separately from selected Survey Package content;
- Let AI transcribe, extract, classify, detect gaps, and summarize while requiring human confirmation.

The MVP does not require:

- Full construction inspection or engineering certification;
- Automatic physical-dimension confirmation from images;
- BIM, LiDAR, photogrammetry, or complete 3D reconstruction;
- Installation acceptance and warranty inspection workflows;
- Autonomous safety, structural, demolition, or production decisions;
- Automatic customer approval from recorded conversations.

### 13.10 Future Evolution（未来演进）

Later phases may add:

- Survey templates by project type, Carrier type, material, and process;
- Appointment scheduling, route planning, equipment, travel, cost, and attendance;
- Panorama, depth camera, LiDAR, photogrammetry, and spatial scanning;
- Construction, electrical, structural, fire-safety, access, and installation verification;
- Customer self-capture guidance with remote quality review;
- Offline-first field application and advanced conflict resolution;
- Pre-production, pre-installation, acceptance, warranty, and after-sales inspection activities;
- Survey quality scoring, operator learning, and cross-Project risk knowledge.

Future evolution must preserve activity scope, Visit history, observation provenance, human responsibility, customer-data protection, and frozen downstream references.

### 13.11 Examples（示例）

#### Valid Survey Activity Examples（正确示例）

- `某单位党建文化墙项目–首次现场勘查`
- `会议室主背景墙–尺寸补充勘查`
- `展厅升级项目–客户内容与现场限制复核`
- `大厅三面墙–设计前勘查`

#### Not a Survey Activity（不应作为现场勘查活动的示例）

- “2026-07-12上午到现场” — this is a Visit;
- “大厅主墙宽6000mm” — this is a Measurement / Observation;
- “现场照片01.jpg” — this is a Digital Asset;
- “一楼大厅” — this is a Location;
- “大厅主背景墙” — this is a Carrier;
- “勘查资料V2已冻结” — this is a Package Version and Freeze state;
- “安装完成验收” — this is a later Acceptance / Inspection activity.

#### Boundary Examples（边界示例）

1. One initial Survey Activity may require two Visits because the customer contact was unavailable during the first visit.
2. A missing wall height can be resolved through a Supplemental Survey Activity rather than rewriting the first Visit.
3. Completing the Survey Activity with one unresolved electrical question is allowed only when the gap and follow-up decision remain explicit; it does not automatically make a Survey Package ready to freeze.
4. Raw voice notes and photos remain survey Assets even when only selected facts enter the frozen Survey Package.
5. A later site change creates a new verification observation or Survey Activity; it does not rewrite the condition captured earlier.

### 13.12 BO-010 Review Checklist（BO-010审核清单）

- [x] Survey Activity is a managed Project activity for collecting and verifying site facts and customer requirements;
- [x] Survey Activity, Visit, Observation, Digital Asset, Survey Package, Freeze, and Acceptance are correctly separated;
- [x] Every Survey Activity belongs to exactly one Project;
- [x] One Survey Activity may contain multiple Visits and cover multiple Locations/Carriers;
- [x] Draft → Planned → In Progress → Completed / Cancelled → Archived is correct;
- [x] Completed does not mean all desired information is known or a Survey Package is frozen;
- [x] Observations, measurements, statements, and assets preserve source and time;
- [x] Conflicts are preserved and explicitly resolved rather than overwritten;
- [x] Completion requires checklist/scope assessment and explicit missing-information handling;
- [x] Raw survey history remains separate from selected Package content;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP mobile/weak-network collection scope is sufficient;
- [x] MVP scope does not pull engineering certification, full 3D reconstruction, installation acceptance, or autonomous decisions forward;
- [x] Examples reflect real survey-task boundaries.

---

## 14. Business Object 011 – Visit（业务对象011：到访记录）

### 14.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Visit` |
| Canonical Chinese Name（标准中文名） | 到访记录 |
| Entry ID（词条编号） | `BO-011` |
| Domain（所属领域） | Survey Domain（勘查领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 现场到访；远程核查记录（仅当Visit Mode为Remote-assisted时） |
| Prohibited Ambiguous Terms（禁止混用） | 现场勘查活动、预约、打卡、照片、测量记录、勘查包、验收记录 |

### 14.2 Definition（定义）

A Visit is one time-bounded execution occurrence within exactly one Survey Activity, during which identified participants attend a physical site or conduct an explicitly labeled remote-assisted site verification to collect or verify survey information.

Visit（到访记录）是在一个 Survey Activity（现场勘查活动）中发生的一次有明确时间边界的执行记录。参与人员在该次记录中实际到达现场，或以明确标记的远程协助方式核查现场并采集或验证勘查信息。

Visit Modes include:

- `On-site（现场到访）`: assigned participants physically attend the site;
- `Remote-assisted（远程协助核查）`: customer or another authorized person presents the site remotely while the survey operator guides and records the session;
- `Customer self-capture（客户自行采集）`: later or controlled use where the customer captures requested evidence under an approved checklist.

Visit is distinct from:

- Survey Activity（现场勘查活动）: the broader managed survey task that may contain several Visits;
- Appointment（预约）: the planned time and access arrangement before a Visit occurs;
- Observation / Measurement（观察 / 测量记录）: individual facts collected during the Visit;
- Digital Asset（数字资产）: photos, videos, audio, sketches, and files captured or received;
- Check-in（签到）: one optional operational event, not the complete Visit;
- Survey Package（现场勘查包）: selected reviewed information prepared for controlled handoff;
- Acceptance Visit（验收到访）: a later delivery/acceptance purpose that is outside the initial MVP Survey Visit definition.

### 14.3 Purpose（目的）

Visit exists to:

1. Preserve when, where, how, and by whom a survey execution occurrence happened;
2. Group time-specific observations, measurements, photos, customer statements, access outcomes, and participants;
3. Distinguish planned appointments from actual attendance and actual evidence collection;
4. Support several attempts or supplemental Visits within one Survey Activity;
5. Record unsuccessful access, partial collection, interruption, or customer unavailability without pretending the Visit never occurred;
6. Preserve offline capture and synchronization history for mobile field work;
7. Reconstruct the exact source context of facts later selected into a Survey Package.

### 14.4 Creation Rule（创建规则）

A Visit may be created before execution as a planned Visit, at execution start, or after execution as an explicitly marked retrospective record when immediate recording was impossible.

Creation requires at minimum:

- Exactly one Survey Activity（所属现场勘查活动）;
- Visit Mode（到访方式）;
- Planned time or actual occurrence time basis（计划时间或实际发生时间依据）;
- Responsible Survey Stakeholder（负责勘查人员）;
- At least one target Location, target Carrier, or explicit “to be identified” scope（目标位置、载体或待识别范围）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

Before a planned Visit begins, the record should include customer contact, access appointment, participants, meeting point, checklist, equipment, safety/access notes, and expected scope where known.

At completion, the Visit must record actual start/end time or best-known occurrence time, actual participants, outcome, covered scope, incomplete items, and synchronization status for locally captured data.

Retrospective creation must record why it was entered later and distinguish record-creation time from actual occurrence time.

AI may draft a Visit record or extract occurrence details, but a human confirms the official record, participants, time, mode, and outcome.

### 14.5 Lifecycle（生命周期）

The canonical Visit lifecycle is:

```text
Draft（草稿）
→ Planned（已计划）
→ In Progress（进行中）
→ Completed（已完成）
→ Archived（已归档）

Draft / Planned
→ Cancelled（已取消）
→ Archived（已归档）
```

Lifecycle meanings:

- `Draft（草稿）`: preliminary Visit details are being prepared and are not yet confirmed for execution.
- `Planned（已计划）`: time, responsible person, target scope, and access basis are sufficiently arranged.
- `In Progress（进行中）`: the on-site or remote-assisted execution has started.
- `Completed（已完成）`: the occurrence ended and actual time, participants, outcome, covered scope, and gaps were recorded.
- `Cancelled（已取消）`: the planned Visit did not begin; reason and impact are recorded.
- `Archived（已归档）`: the completed or cancelled Visit is removed from normal active views while retained for history.

Visit Outcome（到访结果） is separate from lifecycle and may include:

- `Successful（完成计划范围）`;
- `Partial（部分完成）`;
- `No Access（未能进入现场）`;
- `Customer Unavailable（客户方人员未到）`;
- `Interrupted（中途终止）`;
- `Not Applicable（不适用）`.

Rules:

- A Visit that began but failed to gain access is Completed with `No Access`, not Cancelled.
- Completed Visit does not mean Survey Activity is complete.
- A Completed Visit is an immutable occurrence record. Corrections use an amendment with reason, author, and timestamp rather than rewriting what was originally recorded.
- A second arrival, return trip, or distinct remote session creates another Visit.

### 14.6 Business Rules（业务规则）

1. Every Visit belongs to exactly one Survey Activity.
2. One Survey Activity may contain many Visits; a Visit cannot belong to multiple Survey Activities.
3. Visit Mode must be explicit. Remote-assisted or customer self-capture evidence must not be presented as direct on-site observation by the operator.
4. Planned time, actual occurrence time, record creation time, upload time, and synchronization time are distinct timestamps.
5. Actual participants and their Stakeholder roles are preserved; planned participants do not automatically become actual participants.
6. A Visit may cover many Locations and Carriers, but every Observation, Measurement, or Asset should reference the most specific known target context.
7. Observations reflect what was perceived or stated during the Visit, not timeless truth.
8. Measurements preserve target, value, unit, precision, method, recorder, occurrence time, and source evidence.
9. Customer statements preserve speaker, role, time, channel, wording or faithful record, and confirmation state.
10. Photo and video assets preserve capture source, time, target context, viewpoint/category where known, and integrity status.
11. Visit completion records covered checklist items, incomplete items, access limitations, interruptions, conflicts, and follow-up needs.
12. A failed or partial Visit remains a valuable historical record and must not be deleted merely because a new Visit succeeds later.
13. Offline-created local records must carry stable client identifiers, local creation time, sync status, and conflict handling to prevent duplication or silent loss.
14. Unsynchronized local data must not appear as confirmed server truth or enter a Frozen Package Version.
15. Duplicate uploads and late synchronization must be idempotent and must not create duplicate official Observations or Assets.
16. Retrospective Visit records are visibly labeled and preserve reason and recorder.
17. Recording audio, personal data, or sensitive site information must follow authorized privacy and customer-consent rules.
18. Completed Visit records referenced by frozen downstream work are not destructively deletable.

### 14.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Survey Activity（现场勘查活动） | Every Visit belongs to exactly one Survey Activity; one activity may contain many Visits. |
| Stakeholder（项目相关方） | Responsible operator, actual participants, customer contacts, and remote presenters are explicitly recorded. |
| Location（位置） | A Visit occurs at or remotely concerns one or more Locations. |
| Carrier（载体） | A Visit may inspect or identify multiple Carriers; observations link to the most specific target. |
| Observation / Measurement（观察 / 测量记录） | Facts are recorded with Visit source, target, time, recorder, method, and confidence. |
| Digital Asset（数字资产） | Photos, video, audio, sketches, and annotated images are linked with capture and synchronization provenance. |
| Appointment（预约） | An appointment may schedule a Visit, but cancellation or change of appointment does not rewrite an actual Visit. |
| Checklist（检查清单） | Planned items guide collection; completion records actual coverage and gaps. |
| Survey Package（现场勘查包） | Reviewed information from one or more Visits may be selected into a Package Version; raw Visit history remains broader. |
| Amendment（修订记录） | Corrections to a Completed Visit are additive and traceable rather than destructive edits. |

### 14.8 AI Responsibilities（AI职责）

AI may:

- Draft Visit schedule, checklist, participants, target scope, equipment, and questions from authorized Survey Activity context;
- Transcribe authorized audio and extract proposed occurrence time, participants, Locations, Carriers, observations, measurements, statements, and gaps;
- Classify and group photos by proposed target, viewpoint, sequence, and quality;
- Detect missing angles, duplicate images, inconsistent timestamps, conflicting measurements, or incomplete checklist coverage;
- Summarize Visit outcome, coverage, limitations, conflicts, and follow-up suggestions;
- Reconcile offline-upload candidates and flag possible duplicates for human review;
- Prepare retrospective draft records while preserving inferred versus confirmed fields.

AI must not:

- Create, plan, start, complete, cancel, archive, or amend an official Visit without authorized human action;
- Mark remote-assisted evidence as direct on-site observation;
- Guess actual attendance, time, speaker identity, dimension, hidden condition, location, or access outcome;
- Decide that a partial or failed Visit was successful;
- Treat planned participants as actual participants without evidence;
- Resolve synchronization conflicts or duplicate records by silently discarding evidence;
- Mark unsynchronized local data as confirmed server truth;
- Decide that a Survey Activity or Survey Package is complete or ready to freeze;
- Rewrite the historical record of a Completed Visit;
- Expose customer site, participant, audio, location, or contact data to unauthorized contexts.

### 14.9 MVP Scope（MVP范围）

The MVP includes:

- Create Draft or Planned Visits inside a Survey Activity;
- Support On-site and simple Remote-assisted modes; Customer self-capture may remain controlled/experimental;
- Record planned and actual time, responsible operator, planned/actual participants, customer contact, target Locations/Carriers, scope, access notes, checklist, status, outcome, gaps, and history;
- Start, complete, cancel, and archive through explicit actions;
- Record Successful, Partial, No Access, Customer Unavailable, and Interrupted outcomes;
- Capture photos, measurements, observations, customer statements, existing conditions, obstacles, and open questions;
- Support local mobile drafts, stable client IDs, upload progress, retry, resumable transfer, idempotent sync, and visible synchronization status;
- Preserve failed, partial, retrospective, and amended records;
- Select reviewed Visit information into later Survey Package Versions without deleting raw history;
- Let AI transcribe, extract, classify, detect gaps, and summarize while requiring human confirmation.

The MVP does not require:

- GPS attendance enforcement or employee timekeeping;
- Automatic proof that a person physically attended;
- Full customer self-service capture workflow;
- Continuous location tracking or surveillance;
- Perfect offline collaborative editing;
- Installation acceptance, warranty inspection, or workforce dispatch;
- Automatic dimension or completion confirmation from images.

### 14.10 Future Evolution（未来演进）

Later phases may add:

- Appointment calendars, route planning, travel, equipment, expense, and attendance support;
- Customer self-capture with guided quality gates and remote expert review;
- Advanced offline-first collaboration and conflict resolution;
- GPS/geofence evidence where lawful and justified;
- Panorama, depth, LiDAR, photogrammetry, and spatial-scan sessions;
- Live remote assistance, annotated video, and shared measurement guidance;
- Pre-production, pre-installation, installation, acceptance, warranty, and after-sales Visit types;
- Visit quality scoring, operator coaching, workload, and field-performance analytics.

Future evolution must preserve occurrence truth, mode, actual participants, privacy, offline provenance, source evidence, amendments, and frozen downstream references.

### 14.11 Examples（示例）

#### Valid Visit Examples（正确示例）

- `2026-07-12 09:30–11:00 – 某单位一楼大厅 – On-site – Partial`
- `2026-07-13 15:00–15:30 – 会议室补充尺寸 – Remote-assisted – Successful`
- `2026-07-14 10:00 – 展厅入口 – On-site – No Access`

#### Not a Visit（不应作为到访记录的示例）

- “首次现场勘查” — this is a Survey Activity;
- “下周二上午见” — this is an Appointment or planned time;
- “大厅主墙宽6000mm” — this is a Measurement;
- “现场照片01.jpg” — this is a Digital Asset;
- “张经理” — this is a Stakeholder;
- “勘查资料包V1” — this is a Package Version;
- “项目验收” — this is a later Acceptance activity.

#### Boundary Examples（边界示例）

1. The team arrives but the room is locked. Record a Completed Visit with `No Access`, then create another Visit when access is arranged.
2. The first Visit captures photos but misses wall height. Keep it `Partial`; a later Visit records the missing measurement.
3. A customer shows the wall through a video call. Record `Remote-assisted`, identify who presented it, and do not label hidden conditions as directly observed.
4. A phone upload synchronizes the next day. Preserve actual capture time, local creation time, upload time, and sync time separately.
5. If a Completed Visit contains an incorrectly typed participant name, add an amendment rather than rewriting historical actor information without trace.

### 14.12 BO-011 Review Checklist（BO-011审核清单）

- [x] Visit is one time-bounded execution occurrence within one Survey Activity;
- [x] Visit, Survey Activity, Appointment, Observation, Digital Asset, Check-in, Survey Package, and Acceptance are correctly separated;
- [x] On-site and Remote-assisted modes are explicitly distinguished;
- [x] Every Visit belongs to exactly one Survey Activity;
- [x] Draft → Planned → In Progress → Completed / Cancelled → Archived is correct;
- [x] Visit Outcome is separate from lifecycle status;
- [x] A started Visit with no site access is Completed with No Access rather than Cancelled;
- [x] Completed Visit does not mean Survey Activity is complete;
- [x] Planned time, actual time, record time, upload time, and sync time remain separate;
- [x] Actual participants and source facts remain explicit;
- [x] Failed, partial, retrospective, offline, and amended records preserve history;
- [x] Unsynchronized local data cannot enter frozen official truth;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling attendance surveillance, full self-service capture, installation acceptance, or automatic dimension confirmation forward;
- [x] Examples reflect real Visit boundaries and outcomes.

---

## 15. Business Object 012 – Package（业务对象012：资料包）

### 15.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Package` |
| Canonical Chinese Name（标准中文名） | 资料包 |
| Entry ID（词条编号） | `BO-012` |
| Domain（所属领域） | Package Domain（资料包领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 工作包、交接包（仅在明确具体Package Type时） |
| Prohibited Ambiguous Terms（禁止混用） | 文件夹、压缩包、资料包版本、附件集合、项目、勘查活动、设计任务 |

### 15.2 Definition（定义）

A Package is a stable, typed, purpose-defined controlled handoff container within exactly one Project. It owns an ordered history of Package Versions that assemble exact source references, decisions, requirements, constraints, assets, and other approved inputs for a defined downstream consumer or business purpose.

Package（资料包）是在一个 Project（项目）内，为明确业务目的和下游接收方建立的、具有稳定身份和类型的受控交接容器。它拥有一系列按顺序演进的 Package Version（资料包版本），每个版本汇集准确的来源引用、决策、需求、约束、资产及其他经过选择的输入。

Package is the continuing business identity of the handoff. Package Version is the exact content snapshot at one point in that history.

Package is distinct from:

- Folder / ZIP Archive（文件夹 / 压缩包）: storage or transfer formats without required business semantics;
- Package Version（资料包版本）: one exact versioned manifest and content snapshot;
- Survey Activity（现场勘查活动）: the work that gathers source information;
- Digital Asset（数字资产）: an individual file referenced by a Package Version;
- Project（项目）: the complete customer delivery objective containing many Packages;
- Design Package（设计任务包）: a specialized Package type for design handoff;
- Freeze（冻结）: the authorized transition that makes a Package Version immutable and official.

### 15.3 Purpose（目的）

Package exists to:

1. Create an explicit boundary between upstream preparation and downstream execution;
2. Give a continuing identity to a handoff while preserving every exact historical version;
3. Ensure downstream users know which facts, decisions, requirements, constraints, and assets they are authorized to use;
4. Prevent downstream work from relying on changing chat messages, personal notes, loose files, or an undefined “latest” state;
5. Support review, approval, freeze, supersession, comparison, impact analysis, and audit;
6. Preserve source provenance without destructively copying or rewriting original business records;
7. Allow different Package types to enforce their own required content and validation rules.

### 15.4 Creation Rule（创建规则）

A Package may be created when a Project needs a repeatable, controlled handoff for a defined purpose, scope, and downstream consumer.

Creation requires at minimum:

- Exactly one Project（所属项目）;
- Package Type（资料包类型）;
- Package Name or stable purpose label（资料包名称或稳定用途标签）;
- Business Purpose（业务目的）;
- Scope summary（范围摘要）;
- Intended Consumer / Downstream Use（目标接收方或下游用途）;
- Package Owner（资料包负责人）;
- Record Creator（记录创建人）;
- Creation timestamp（创建时间）;
- Lifecycle status（生命周期状态）.

The Package itself does not store changing handoff content directly. Creating or changing content occurs through Package Versions.

Common Package Types include:

- `Survey Package（现场勘查包）`;
- `Design Package（设计任务包）`;
- `Proposal Package（提案包，后续阶段）`;
- `Production Package（生产包，后续阶段）`;
- `Installation Package（安装包，后续阶段）`.

A new business purpose, independently managed scope, or independently consumed handoff normally creates a new Package rather than overloading an unrelated Package.

AI may draft a proposed Package structure and first Package Version, but a human confirms official creation, purpose, type, scope, owner, and consumer.

### 15.5 Lifecycle（生命周期）

The canonical Package lifecycle is:

```text
Active（有效）
→ Closed（已关闭）
→ Archived（已归档）

Active（有效）
→ Cancelled（已取消）
→ Archived（已归档）
```

Lifecycle meanings:

- `Active（有效）`: the Package may create new Package Versions and participate in its intended handoff process.
- `Closed（已关闭）`: the Package no longer accepts normal new versions because its handoff purpose is complete or no longer evolving; existing versions remain usable according to their own status.
- `Cancelled（已取消）`: the Package purpose was abandoned before normal closure; reason and downstream impact are recorded.
- `Archived（已归档）`: the closed or cancelled Package is removed from normal active views while retained for history.

Rules:

- Package lifecycle is separate from Package Version lifecycle. A Package may remain Active while one of its versions is Frozen.
- Closing or cancelling a Package does not revoke, delete, or modify its historical versions automatically.
- Reopening a Closed Package requires an authorized decision and audit record; otherwise a new Package may be created.
- A Package with active downstream dependencies cannot be closed, cancelled, or archived without explicit impact review.

### 15.6 Business Rules（业务规则）

1. Every Package belongs to exactly one Project.
2. One Project may contain many Packages of the same or different types and scopes.
3. A Package has one stable identity and zero or more ordered Package Versions.
4. Changing Package content always creates or edits a Draft Package Version; content is not edited directly on the Package identity.
5. Every Package Type defines required fields, allowed content kinds, validation rules, approval needs, and intended consumers.
6. Every Package Version must reference exact source identities and versions; vague references such as “latest photo,” “current design,” or “the customer file” are prohibited in official handoff.
7. A Package Version manifest may reference source records and Assets rather than copy them, but referenced content must remain reconstructable and immutable for frozen use.
8. The Package identifies a current effective official version only through an explicit pointer or decision; “highest version number” does not automatically mean effective.
9. Draft, Review, Approved, and Frozen are Package Version states, not Package states.
10. A Frozen Package Version is immutable. Corrections create a new Package Version with reason, lineage, and impact review.
11. Superseded, Revoked, or Invalidated versions remain historical and must not be deleted or silently hidden from audit.
12. Downstream work must reference the exact Package Version it consumed, not the Package identity alone.
13. A Package may serve one or more named downstream consumers only when their required rules are compatible and explicit.
14. Raw source history remains outside the Package Version when not selected; omission from a Package does not delete or invalidate the source record.
15. Access to a Package and its versions follows Project, Package Type, Asset, and consumer authorization rules.
16. Closing, cancelling, or archiving a Package is auditable and must preserve all versions, decisions, approvals, and dependencies.
17. Package records referenced by official downstream work are not destructively deletable.

### 15.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Every Package belongs to exactly one Project; one Project may own many Packages. |
| Package Version（资料包版本） | A Package owns an ordered history of exact content versions; every version belongs to one Package. |
| Package Type（资料包类型） | Type defines purpose-specific schema, validation, approval, and consumer rules. |
| Survey Activity / Visit（现场勘查活动 / 到访记录） | Survey Packages may select reviewed facts and Assets sourced from one or more activities and Visits. |
| Digital Asset（数字资产） | Package Versions reference exact Asset versions with role, provenance, and integrity. |
| Requirement / Constraint（需求 / 约束） | Versions include exact selected states and source references rather than loose summaries alone. |
| Decision / Approval（决策 / 审核批准） | Review, approval, freeze, revoke, and effective-version decisions target exact Package Versions. |
| Freeze（冻结） | Freeze makes one Approved Package Version official and immutable under defined rules. |
| Downstream Work（下游工作） | Design, visualization, proposal, production, or installation work references the exact consumed Package Version. |
| Change Request（变更请求） | Changes after official use create new versions and may require downstream impact decisions. |

### 15.8 AI Responsibilities（AI职责）

AI may:

- Suggest an appropriate Package Type, scope, consumer, required sections, and validation checklist;
- Draft a Package and initial Package Version from authorized Project context;
- Recommend source facts, Assets, decisions, requirements, and constraints for inclusion;
- Identify missing required content, unresolved conflicts, stale references, duplicate material, or incompatible consumer needs;
- Compare Package Versions and summarize additions, removals, changes, risks, and downstream impact;
- Generate a human-readable summary while preserving exact source references;
- Prepare review questions and proposed correction versions.

AI must not:

- Create, close, cancel, archive, reopen, merge, or delete an official Package without authorized human action;
- Decide the official Package Type, purpose, scope, consumer, owner, or effective version autonomously;
- Add unverified facts, guessed content, or unauthorized Assets to an official Package Version;
- Replace exact source references with an untraceable summary;
- Approve, freeze, revoke, invalidate, or supersede a Package Version;
- Modify a Frozen Package Version or redirect downstream work to another version silently;
- Treat the newest version number as automatically approved or effective;
- Expose Package content or referenced Assets to unauthorized consumers or AI contexts.

### 15.9 MVP Scope（MVP范围）

The MVP includes:

- Create Survey Package and Design Package identities under a Project;
- Record Package Type, name, purpose, scope, intended consumer, owner, creator, lifecycle, and history;
- Create and list ordered Package Versions;
- Define type-specific required content and validation rules;
- Assemble exact references to source facts, decisions, constraints, Locations, Carriers, Stakeholders, and Asset versions;
- Track one explicitly designated current effective Frozen Version where applicable;
- Compare versions and show added, removed, or changed references;
- Close, cancel, reopen, or archive through explicit audited actions;
- Preserve downstream dependencies and exact consumed-version references;
- Let AI propose structure, content, gaps, comparisons, and summaries while requiring human confirmation.

The MVP does not require:

- General-purpose document management for every company file;
- ZIP export as the primary business model;
- Proposal, production, installation, factory, or logistics Packages beyond minimal future-compatible boundaries;
- Automated cross-company delivery or customer portal distribution;
- Autonomous approval, freeze, effective-version selection, or downstream release.

### 15.10 Future Evolution（未来演进）

Later phases may add:

- Proposal, quotation, production, factory, logistics, installation, acceptance, warranty, and archive Package types;
- Customer-facing and partner-facing delivery portals;
- Digital signatures, acknowledgements, expiration, and contractual evidence;
- Package templates by customer, project type, material, process, and factory;
- Dependency graphs and automatic downstream impact simulation;
- Secure export, watermarking, offline delivery, and external receipt tracking;
- Cross-organization Package exchange with policy enforcement;
- Package quality scoring, reuse, and knowledge recommendations.

Future evolution must preserve Package identity, exact version history, source provenance, authorization, effective-version decisions, downstream dependencies, and immutable frozen content.

### 15.11 Examples（示例）

#### Valid Package Examples（正确示例）

- `某项目–现场勘查包`
- `某项目–大厅背景墙设计任务包`
- `某项目–展厅区域补充勘查包`

Each Package may have V1, V2, and later versions without changing the Package identity.

#### Not a Package（不应作为资料包的示例）

- “现场资料”文件夹 — this is a storage folder without controlled semantics;
- “勘查照片.zip” — this is a transfer Asset or archive;
- “勘查包V2” — this is a Package Version;
- “首次现场勘查” — this is a Survey Activity;
- “现场照片01.jpg” — this is a Digital Asset;
- “设计师开始设计” — this is an activity or transition;
- “已冻结” — this is a Package Version state/decision.

#### Boundary Examples（边界示例）

1. One Survey Package may evolve from V1 to V2 after a supplemental Visit; the original Package identity remains.
2. A separate building with an independently managed design team and handoff scope may use a separate Design Package even within one Project.
3. Adding a missing measurement after V1 was Frozen creates V2; V1 remains immutable and downstream work records whether it continues or switches.
4. Raw photos remain Assets and Visit history. Only selected exact Asset versions and observations enter a Package Version.
5. A Package may be Active while V1 is Frozen and V2 is being drafted; the effective official version remains explicitly identified.

### 15.12 BO-012 Review Checklist（BO-012审核清单）

- [x] Package is a stable, typed, purpose-defined controlled handoff container within one Project;
- [x] Package, folder/ZIP, Package Version, Survey Activity, Digital Asset, Project, Design Package, and Freeze are correctly separated;
- [x] Every Package belongs to exactly one Project;
- [x] One Package owns an ordered history of Package Versions;
- [x] Package content exists in Package Versions rather than directly on Package identity;
- [x] Active → Closed / Cancelled → Archived is correct;
- [x] Package lifecycle is separate from Package Version lifecycle;
- [x] A Package may remain Active while one version is Frozen;
- [x] Official handoff references exact source and Asset versions rather than vague “latest” content;
- [x] Effective official version requires an explicit decision, not merely the highest number;
- [x] Frozen corrections create a new version and preserve lineage and impact;
- [x] Downstream work records the exact consumed Package Version;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling general document management, portals, production/factory/logistics Packages, or autonomous release forward;
- [x] Examples reflect real controlled-handoff boundaries.

---

## 16. Business Object 013 – Package Version（业务对象013：资料包版本）

### 16.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Package Version` |
| Canonical Chinese Name（标准中文名） | 资料包版本 |
| Entry ID（词条编号） | `BO-013` |
| Domain（所属领域） | Package Domain（资料包领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 包版本、交接版本（仅在明确Package上下文时） |
| Prohibited Ambiguous Terms（禁止混用） | 资料包、文件版本、项目版本、设计版本、最新资料、冻结包、附件快照 |

### 16.2 Definition（定义）

A Package Version is one numbered, reconstructable, type-validated content manifest belonging to exactly one Package. It records the exact source records, source versions, Assets, decisions, requirements, constraints, metadata, and validation state assembled for review and possible official downstream use.

Package Version（资料包版本）是属于一个 Package（资料包）的、带有唯一顺序编号、可以重建并经过类型规则校验的内容清单。它记录为审核及可能的正式下游使用而汇集的准确来源记录、来源版本、资产、决策、需求、约束、元数据和校验状态。

A Package Version is mutable only while its lifecycle permits editing. Once Frozen, its manifest, content references, metadata required for meaning, and integrity evidence are immutable.

Package Version is distinct from:

- Package（资料包）: the stable continuing identity that owns the version history;
- Digital Asset Version（数字资产版本）: one file version that may be referenced as a content item;
- Design Version（设计版本）: one snapshot of design content;
- Version Number（版本号）: an ordered label, not the business object itself;
- Freeze（冻结）: the authorized transition making an Approved Package Version official and immutable;
- Effective Version Decision（生效版本决定）: the explicit decision identifying which Frozen version downstream should treat as current official input;
- Export / ZIP（导出文件 / 压缩包）: a derived transfer representation of a Package Version.

### 16.3 Purpose（目的）

Package Version exists to:

1. Make every controlled handoff reconstructable at the exact state used downstream;
2. Preserve which facts, requirements, decisions, constraints, Assets, and versions were included or excluded;
3. Support Draft preparation, Review, Approval, Freeze, comparison, supersession, revocation, invalidation, and audit;
4. Prevent mutable “latest” references from silently changing official downstream inputs;
5. Allow corrections through new versions while preserving historical truth;
6. Support automated validation without allowing automation to make business approval decisions;
7. Provide integrity evidence, provenance, and downstream dependency tracking.

### 16.4 Creation Rule（创建规则）

A Package Version may be created:

- As the first version of an Active Package;
- As a new Draft after a prior version is Frozen, Rejected, Superseded, Revoked, or Invalidated;
- When business-significant content, scope, source version, decision, requirement, constraint, or intended handoff changes;
- As a correction or successor version with explicit lineage and reason.

Creation requires at minimum:

- Exactly one Package（所属资料包）;
- Unique monotonically increasing Version Number within that Package（包内唯一递增版本号）;
- Package Type schema/version（资料包类型规则版本）;
- Version Creator（版本创建人）;
- Creation timestamp（创建时间）;
- Creation reason（创建原因）;
- Base or predecessor Package Version when applicable（基础或前序版本）;
- Lifecycle state `Draft`（初始状态为草稿）.

Before Review, the version requires:

- Exact content manifest items with roles and order where relevant;
- Exact source object and source-version references;
- Exact Asset-version references and integrity identifiers where applicable;
- Required metadata and Package-Type validation results;
- Known gaps, conflicts, exceptions, assumptions, and unresolved decisions;
- Human-readable summary generated or confirmed from the exact manifest.

Version numbers are never reused, even when a Draft is abandoned or rejected.

AI may prepare a Draft Package Version and proposed manifest, but a human confirms content, submission to Review, Approval, Freeze, and effective use.

### 16.5 Lifecycle（生命周期）

The canonical Package Version lifecycle is:

```text
Draft（草稿）
→ Review（审核中）
→ Approved（已批准）
→ Frozen（已冻结）
```

Review outcomes and correction paths:

```text
Review（审核中） → Draft（退回修改）
Review（审核中） → Rejected（已拒绝）
Approved（已批准） → Draft（批准失效后修改）
```

Post-freeze status overlays:

```text
Frozen（已冻结） → Superseded（已被替代）
Frozen（已冻结） → Revoked（已撤销）
Frozen（已冻结） → Invalidated（已失效）
```

Lifecycle meanings:

- `Draft（草稿）`: authorized editors may change manifest content; all changes remain audited.
- `Review（审核中）`: submitted content is held stable for review; requested changes return it to Draft or reject it.
- `Approved（已批准）`: an authorized human has approved the exact reviewed content as eligible for Freeze; it is not yet immutable official input.
- `Frozen（已冻结）`: the exact version is official, immutable, integrity-protected, and eligible for explicit downstream use.
- `Rejected（已拒绝）`: the submitted version is not accepted for official use; reason and review history remain.
- `Superseded（已被替代）`: another Frozen version has explicitly replaced it as current effective input for a defined scope.
- `Revoked（已撤销）`: authorized governance declares the version must no longer be used for new downstream work.
- `Invalidated（已失效）`: a proven defect, corruption, unauthorized content, or unsafe fact makes the version unsuitable for continued use.

Rules:

- Rejected, Superseded, Revoked, and Invalidated versions remain immutable historical records.
- Any content change after Approval invalidates that approval and returns the version to Draft.
- Frozen content never returns to Draft. Corrections create a new Package Version.
- Supersede, Revoke, and Invalidate require explicit decision, reason, actor, time, scope, and downstream impact handling.
- Frozen does not automatically mean current effective. Effective use requires an explicit decision or pointer.

### 16.6 Business Rules（业务规则）

1. Every Package Version belongs to exactly one Package.
2. Version Number is unique and monotonically increasing within the Package and is never reused.
3. Version identity is a stable ID; the displayed Version Number is not sufficient for global identity.
4. The manifest records exact content item type, role, order where relevant, source object ID, source version, inclusion reason, and integrity evidence.
5. Official versions must not contain unresolved mutable references such as “latest,” “current file,” or an unversioned external link.
6. Package Type schema/version used for validation is recorded so the version can be interpreted later.
7. Draft edits are allowed only for authorized users and remain auditable.
8. Review content is stable. Any requested content change returns it to Draft and preserves review history.
9. Approval targets the exact reviewed manifest and expires if that manifest changes.
10. Freeze targets an Approved exact manifest and records actor, authority, time, reason, integrity hash, and schema state.
11. Frozen manifest, references, business-significant metadata, summaries required for meaning, and integrity evidence are immutable.
12. A new version may copy references from a predecessor, but every copied reference remains explicit and independently reconstructable.
13. Package Version comparison identifies additions, removals, replacements, metadata changes, validation changes, and unresolved impact.
14. Highest Version Number does not automatically mean Approved, Frozen, effective, or safe.
15. One Package may have several Frozen historical versions, but effective scope and predecessor/successor relationships are explicit.
16. Downstream work records exact consumed Package Version and consumption time; switching versions requires an explicit impact decision.
17. Superseding a version does not automatically cancel downstream work already based on it.
18. Revoked or Invalidated versions trigger visible downstream impact review and prohibit new use within the defined scope.
19. Source records omitted from a version remain in their source history; omission is not deletion or rejection unless explicitly decided.
20. Export files are derived Assets and must identify the exact Package Version and export process used.
21. Package Versions referenced by official work are not destructively deletable.

### 16.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Package（资料包） | Every Package Version belongs to one Package; the Package owns the ordered version history. |
| Predecessor / Successor Version（前序 / 后继版本） | New versions preserve lineage, creation reason, and relationship to earlier versions. |
| Manifest Item（清单项） | Each item records exact source identity/version, role, order, inclusion metadata, and integrity where applicable. |
| Digital Asset Version（数字资产版本） | Versions reference exact file versions and hashes rather than filenames alone. |
| Requirement / Constraint / Decision（需求 / 约束 / 决策） | Exact selected states and versions are included with provenance. |
| Approval（审核批准） | Review and Approval target one exact manifest and become invalid if content changes. |
| Freeze（冻结） | Freeze transitions one Approved version into immutable official state. |
| Effective Version Decision（生效版本决定） | Explicitly identifies which Frozen version is current for a defined downstream scope. |
| Change Request（变更请求） | Changes after official use create successor versions and downstream impact decisions. |
| Downstream Work（下游工作） | Design, visualization, proposal, production, or installation records exact consumed Package Version. |
| Export Asset（导出资产） | A PDF, ZIP, or other export is derived from one exact version with process provenance. |

### 16.8 AI Responsibilities（AI职责）

AI may:

- Assemble a proposed Draft manifest from authorized source records and exact versions;
- Suggest item roles, order, summaries, missing requirements, stale references, conflicts, and validation issues;
- Compare versions and explain additions, removals, replacements, and possible downstream impact;
- Recommend questions, correction candidates, or a successor Draft;
- Generate a human-readable summary tied to exact manifest items;
- Verify technical completeness, hash presence, schema conformance, and reference availability;
- Flag possible unauthorized, sensitive, duplicated, or low-confidence content for human review.

AI must not:

- Submit to Review, Approve, Freeze, Reject, Supersede, Revoke, Invalidate, or designate an effective version;
- Modify Review, Approved, Frozen, Rejected, Superseded, Revoked, or Invalidated content;
- Replace exact source references with guessed, summarized, or mutable references;
- Hide missing, conflicting, stale, low-confidence, or unauthorized content;
- Treat schema validation as business approval;
- Select between conflicting source facts as final truth;
- Redirect downstream work to a newer version autonomously;
- Delete rejected or historical versions;
- Expose manifest content or referenced Assets to unauthorized contexts.

### 16.9 MVP Scope（MVP范围）

The MVP includes:

- Create ordered Package Versions under Survey and Design Packages;
- Assign unique monotonically increasing Version Numbers;
- Record Package-Type schema version, creator, reason, predecessor, state, and history;
- Build manifests from exact references to facts, Locations, Carriers, Stakeholders, requirements, constraints, decisions, observations, and Asset versions;
- Validate required content and record gaps, conflicts, exceptions, and unresolved decisions;
- Support Draft → Review → Approved → Frozen with explicit human actions;
- Return Review or Approved content to Draft when changes are required, preserving history;
- Support Rejected, Superseded, Revoked, and Invalidated historical states/overlays;
- Compute and store manifest integrity evidence at Freeze;
- Compare versions and show exact changes;
- Record effective Frozen version and downstream consumption references;
- Create correction/successor Drafts without modifying Frozen versions;
- Let AI assemble, validate, compare, summarize, and flag risks while prohibiting business transitions.

The MVP does not require:

- Cryptographic digital signatures or blockchain;
- General document versioning for every company file;
- Automated legal approval or customer signature;
- Cross-company Package exchange protocol;
- Autonomous Freeze, effective-version selection, or downstream migration;
- Complete proposal, production, factory, installation, or logistics version schemas.

### 16.10 Future Evolution（未来演进）

Later phases may add:

- Digital signatures, acknowledgements, legal evidence, expiration, and retention policy;
- Fine-grained manifest item approvals and multi-party review;
- Cross-organization exchange, receipts, and partner verification;
- Automated dependency graphs and downstream impact simulation;
- Conditional effective scope by Carrier, phase, partner, or deliverable;
- Secure offline exports, watermarks, access expiration, and external revocation;
- Migration and compatibility across Package schema versions;
- Policy-driven proposal, production, factory, installation, acceptance, warranty, and archive Package Versions.

Future evolution must preserve immutable frozen content, exact provenance, schema interpretation, approval authority, integrity, lineage, effective scope, and downstream dependencies.

### 16.11 Examples（示例）

#### Valid Package Version Examples（正确示例）

- `现场勘查包 V1 – Frozen – Effective`
- `现场勘查包 V2 – Draft – 补充墙高和插座位置`
- `设计任务包 V3 – Review – 等待项目负责人审核`
- `现场勘查包 V1 – Superseded by V3`

#### Not a Package Version（不应作为资料包版本的示例）

- “现场勘查包” — this is a Package;
- “现场照片V2.jpg” — this is a Digital Asset Version;
- “平面设计V3” — this is a Design Version;
- “最新资料” — this is an ambiguous, prohibited reference;
- “勘查资料.zip” — this is an Export Asset;
- “已批准” — this is a lifecycle state, not the version identity.

#### Boundary Examples（边界示例）

1. V1 is Frozen and used by design. A missing dimension is later found. Create V2 Draft based on V1, add the exact measurement source, review, approve, and freeze it; never edit V1.
2. V2 has the highest number but remains Draft. V1 remains the effective official version until an explicit decision changes it.
3. Review finds an incorrect customer logo. Return the exact version to Draft, replace the Asset reference, and require new review; the previous approval cannot carry over.
4. V3 is Frozen and designated effective. V1 becomes Superseded, but an existing Design Version based on V1 remains traceable and requires an explicit switch or continue decision.
5. A frozen version later contains a corrupted file hash. Mark it Invalidated through an authorized decision, block new use, assess downstream impact, and create a correction version.

### 16.12 BO-013 Review Checklist（BO-013审核清单）

- [x] Package Version is one numbered, reconstructable, type-validated manifest within one Package;
- [x] Package Version, Package, Asset Version, Design Version, Version Number, Freeze, effective-version decision, and export file are correctly separated;
- [x] Version Numbers are unique, increasing, and never reused within a Package;
- [x] Exact source identities and versions replace vague “latest/current” references;
- [x] Draft → Review → Approved → Frozen is correct;
- [x] Review may return to Draft or become Rejected;
- [x] Changing Approved content invalidates approval and returns it to Draft;
- [x] Frozen content never returns to Draft and is immutable;
- [x] Superseded, Revoked, and Invalidated are immutable post-freeze historical states/overlays;
- [x] Frozen does not automatically mean current effective;
- [x] Highest Version Number does not imply Approved, Frozen, effective, or safe;
- [x] Downstream work records exact consumed version and does not switch automatically;
- [x] Freeze records integrity evidence, authority, actor, time, reason, and schema state;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling digital signatures, legal approval, cross-company exchange, or autonomous migration forward;
- [x] Examples reflect real version, correction, and downstream-impact boundaries.

---

## 17. Business Object 014 – Freeze（业务对象014：冻结）

### 17.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Freeze` |
| Canonical Chinese Name（标准中文名） | 冻结 |
| Entry ID（词条编号） | `BO-014` |
| Domain（所属领域） | Package Domain（资料包领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Abbreviation（缩写） | None（无） |
| Allowed Display Alias（允许显示别名） | 版本冻结、正式冻结（在Package Version上下文） |
| Prohibited Ambiguous Terms（禁止混用） | 保存、锁定、只读、批准、生效、发布、归档、关闭、签字 |

### 17.2 Definition（定义）

Freeze is an authorized, atomic, irreversible business transition that commits one exact Approved Package Version as an immutable official record eligible for explicit downstream use.

Freeze（冻结）是一项经过授权、原子执行且不可逆的业务转换动作，它将一个准确的 Approved Package Version（已批准资料包版本）提交为不可修改的正式记录，使其具备被明确用于下游工作的资格。

Successful Freeze creates or preserves all of the following as one consistent business result:

- Package Version state becomes `Frozen`;
- An immutable Freeze Record is created;
- Manifest integrity evidence is fixed;
- Actor, authority, time, reason, and validation basis are recorded;
- A `PackageFrozen` domain event is reliably published;
- The exact frozen version becomes eligible, but not automatically designated, as current effective input.

Freeze is distinct from:

- Save（保存）: persisting editable Draft work;
- Lock / Read-only UI（界面锁定 / 只读）: a technical or interface restriction;
- Approval（批准）: human acceptance that exact content is eligible for Freeze;
- Effective Version Decision（生效版本决定）: choosing which Frozen version downstream should currently use;
- Release / Publish（发布）: distributing or exposing approved output to a consumer;
- Revoke / Invalidate（撤销 / 失效）: later governance actions restricting a Frozen version;
- Digital Signature（数字签名）: optional legal or cryptographic evidence beyond MVP.

### 17.3 Purpose（目的）

Freeze exists to:

1. Establish an immutable official boundary between preparation and execution;
2. Guarantee that downstream work can reconstruct the exact input used;
3. Prevent approved handoff content from changing after execution begins;
4. Record accountable human authority and the basis for official use;
5. Create reliable audit and event evidence for downstream coordination;
6. Force corrections to create new versions rather than rewrite history;
7. Protect customer commitments, design inputs, asset provenance, and cross-domain traceability.

### 17.4 Creation Rule（创建 / 执行规则）

A Freeze may be requested only for one exact Package Version in `Approved` state.

Mandatory preconditions:

- Target Package is Active unless an accepted exception allows otherwise;
- Target Package Version is exactly `Approved` and has not changed since approval;
- Requesting actor is authenticated and has explicit Freeze authority for the Project, Package Type, and scope;
- Approval actor, authority, target manifest, and approval time are valid;
- Package-Type schema and required-content validation pass;
- Exact manifest, source versions, Asset versions, required metadata, and integrity inputs are available;
- No unresolved blocking conflict, missing mandatory item, unauthorized content, or unsynchronized local data remains;
- Known non-blocking gaps or exceptions are explicitly accepted by an authorized human;
- Freeze reason or handoff purpose is recorded;
- Concurrency check confirms the target has not changed or already been frozen by another request.

The system must evaluate all preconditions against one consistent version snapshot. Partial Freeze is prohibited.

An authorized human initiates or confirms the Freeze. The system executes validation and atomic commit. AI may assess readiness but cannot initiate, confirm, or complete the business decision.

### 17.5 Lifecycle（执行生命周期）

Freeze is an action with an execution lifecycle, not a long-lived editable content object:

```text
Requested（已请求）
→ Validating（校验中）
→ Committed（已提交）

Requested / Validating
→ Failed（失败）

Requested
→ Cancelled（已取消）
```

Lifecycle meanings:

- `Requested（已请求）`: an authorized request targets one exact Approved Package Version.
- `Validating（校验中）`: the system checks authority, manifest identity, schema, references, integrity, conflicts, and concurrency.
- `Committed（已提交）`: the version state, Freeze Record, integrity evidence, audit entry, and event-publication intent are atomically committed.
- `Failed（失败）`: no Freeze was committed; failure reason and diagnostics are retained.
- `Cancelled（已取消）`: an authorized pending request was cancelled before commit.

Rules:

- After `Committed`, Freeze cannot be cancelled, rolled back, edited, or “unfrozen.”
- Retrying the same Freeze request must be idempotent and must not create duplicate Freeze Records or domain events.
- A failed technical event delivery does not undo a committed Freeze; reliable outbox processing must publish the event later.
- If validation fails, the Package Version remains in its prior state and no partial official state is visible.

### 17.6 Business Rules（业务规则）

1. Freeze targets exactly one Package Version and exact approved manifest.
2. Only an authorized human decision can cause Freeze; AI, background jobs, and external integrations cannot hold final decision authority.
3. Approval and Freeze are separate actions. The same person may perform both in the internal MVP only when permission policy explicitly allows it, and both records remain distinct.
4. Freeze is atomic: Package Version state, Freeze Record, manifest integrity, audit, and event-publication intent succeed or fail together.
5. Freeze is irreversible. There is no ordinary Unfreeze operation.
6. Frozen manifest items, source-version references, business-significant metadata, validation snapshot, and integrity evidence are immutable.
7. A correction creates a successor Package Version with reason and lineage; it never modifies the Frozen version.
8. Freeze does not automatically select the version as current effective when governance requires a separate decision.
9. Freeze does not automatically migrate, restart, cancel, or invalidate downstream work using another version.
10. Freeze authority is scoped by actor, role, Project, Package Type, and applicable policy; job title alone is insufficient.
11. Accepted exceptions and non-blocking gaps are included in the Freeze Record and remain visible downstream.
12. Blocking validation errors cannot be overridden merely through UI confirmation; an accepted exception policy must explicitly classify what may be waived and by whom.
13. Concurrent Freeze attempts for the same target are serialized or safely rejected; only one committed result exists.
14. The Freeze Record preserves request ID, target IDs, manifest identity/hash, actor, authority, approval basis, reason, timestamps, validation/schema versions, exceptions, and result.
15. `PackageFrozen` is a completed-fact event and is reliably published through Transactional Outbox or an accepted equivalent.
16. Event consumers are idempotent and cannot alter the Frozen Package Version.
17. Revoking, invalidating, or superseding a Frozen version creates separate immutable governance records; it does not alter the original Freeze Record.
18. Failed and cancelled requests remain auditable but do not create a Frozen state.
19. Frozen versions and Freeze Records are not destructively deletable.

### 17.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Package Version（资料包版本） | Freeze targets one exact Approved Package Version and transitions it to Frozen. |
| Approval（审核批准） | A valid Approval of the exact manifest is a precondition; Approval remains a separate decision record. |
| Freeze Record（冻结记录） | Successful Freeze creates one immutable record of authority, target, basis, integrity, exceptions, and result. |
| Manifest Integrity（清单完整性） | Exact manifest identity/hash and required Asset/reference integrity are fixed at commit. |
| Effective Version Decision（生效版本决定） | A Frozen version is eligible for official use; an explicit decision may designate its effective scope. |
| PackageFrozen Event（资料包已冻结事件） | Successful commit reliably publishes a completed business fact for authorized consumers. |
| Downstream Work（下游工作） | Design or other work may begin only according to workflow rules and records the exact Frozen version consumed. |
| Change Request（变更请求） | Post-freeze corrections or scope changes create successor versions and impact decisions. |
| Revoke / Invalidate / Supersede（撤销 / 失效 / 替代） | Separate later governance actions restrict or replace use without editing the original Freeze. |
| Audit History（审计历史） | Request, validation, success/failure, actor, authority, and event processing remain traceable. |

### 17.8 AI Responsibilities（AI职责）

AI may:

- Assess Freeze readiness against an authorized checklist and Package-Type schema;
- Identify missing required items, stale references, conflicting facts, unauthorized Assets, unsynchronized data, or unresolved decisions;
- Explain validation errors, exceptions, version differences, and possible downstream impact;
- Generate a proposed Freeze summary and human review questions tied to exact manifest items;
- Recommend creation of a correction version rather than modification of Frozen content;
- Monitor and summarize technical processing status without changing business outcome.

AI must not:

- Request, initiate, confirm, approve, commit, cancel, retry as a decision maker, or simulate a successful Freeze;
- Grant or infer Freeze authority;
- Waive blocking validation errors or classify an exception as acceptable without authorized policy and human confirmation;
- Modify the Approved target manifest to make validation pass;
- Mark a Package Version Frozen, effective, Superseded, Revoked, or Invalidated;
- Change integrity evidence, validation results, actor attribution, time, reason, or exceptions;
- “Unfreeze” or rewrite Frozen content;
- Redirect downstream work to the newly Frozen version;
- Expose Package content, authority information, or referenced Assets to unauthorized contexts.

### 17.9 MVP Scope（MVP范围）

The MVP includes:

- Freeze Survey Package and Design Package Versions through explicit authorized human action;
- Require target state Approved and verify exact manifest identity;
- Validate Package-Type required content, exact references, authorization, integrity, conflicts, exceptions, and synchronization status;
- Use concurrency control so stale or duplicate requests cannot freeze changed content twice;
- Atomically commit Frozen state, immutable Freeze Record, integrity evidence, audit entry, and Transactional Outbox event;
- Publish `PackageFrozen` reliably and support idempotent consumers;
- Record actor, authority, approval basis, reason, request ID, timestamps, schema/validation versions, exceptions, and result;
- Display Failed/Cancelled requests and clear reasons without partial Freeze;
- Prohibit Unfreeze and create successor versions for corrections;
- Keep Freeze separate from effective-version selection and downstream migration;
- Let AI assess readiness and explain issues while prohibiting final action.

The MVP does not require:

- Legal electronic signature or qualified digital certificate;
- Blockchain or external timestamp authority;
- Multi-company notarization;
- Automatic customer approval from chat, email, or voice;
- AI-authorized exceptions or Freeze;
- Automatic migration of every downstream activity to the newest Frozen version.

### 17.10 Future Evolution（未来演进）

Later phases may add:

- Multi-party Freeze approval and separation-of-duties policy;
- Customer acknowledgement, digital signature, legal evidence, and external timestamping;
- Conditional Freeze by Carrier, deliverable, partner, phase, or jurisdiction;
- Policy-driven exception classes and risk acceptance;
- Cross-organization Package receipt and partner verification;
- Automatic dependency graph, notification, and downstream impact simulation;
- Emergency revoke/invalidate workflows with incident handling;
- Regulatory retention and tamper-evident audit evidence.

Future evolution must preserve human decision authority, atomicity, immutability, integrity, idempotency, exact scope, exception evidence, event reliability, and downstream traceability.

### 17.11 Examples（示例）

#### Valid Freeze Examples（正确示例）

- `项目负责人冻结现场勘查包V1，用于平面设计交接`
- `授权审核人冻结设计任务包V3，记录Logo文件版本和墙面尺寸来源`
- `冻结失败：仍有未同步现场照片和冲突尺寸`

#### Not a Freeze（不应称为冻结的示例）

- “保存草稿” — this is Save;
- “把页面设为只读” — this is a UI/permission control;
- “领导审核通过” — this is Approval;
- “V2作为当前设计输入” — this is an Effective Version Decision;
- “导出PDF并发给设计师” — this is Export / Release;
- “撤回错误版本” — this is Revoke or Invalidate;
- “解除锁定继续修改” — Unfreeze is prohibited for a committed Frozen version.

#### Boundary Examples（边界示例）

1. V1 is Approved, but one photo is still uploading. Freeze must fail because unsynchronized content cannot become official truth.
2. Two users press Freeze at nearly the same time. Concurrency control commits one idempotent result; the other receives the existing result or a safe conflict.
3. Freeze commits successfully, but the worker is temporarily unavailable. The version remains Frozen and the outbox publishes `PackageFrozen` when processing recovers.
4. After Freeze, a dimension is found wrong. Create V2 with lineage and impact review; never Unfreeze V1.
5. V2 is Frozen but not yet designated effective. Existing design based on V1 does not switch automatically.
6. A non-blocking accepted exception such as an unavailable optional angle must remain visible in the Freeze Record and downstream brief.

### 17.12 BO-014 Review Checklist（BO-014审核清单）

- [x] Freeze is an authorized, atomic, irreversible transition of one exact Approved Package Version;
- [x] Freeze, Save, UI Lock, Approval, effective-version decision, Release, Revoke/Invalidate, and digital signature are correctly separated;
- [x] Successful Freeze creates Frozen state, immutable Freeze Record, integrity evidence, audit, and reliable event intent together;
- [x] Requested → Validating → Committed / Failed / Cancelled is correct;
- [x] A committed Freeze cannot be cancelled, rolled back, edited, or unfrozen;
- [x] Target must be Approved and unchanged since Approval;
- [x] Authority, exact manifest, validation, integrity, conflicts, exceptions, synchronization, and concurrency are checked;
- [x] Partial Freeze is impossible;
- [x] Retry is idempotent and concurrent requests produce one committed result;
- [x] Event delivery failure does not undo committed Freeze;
- [x] Freeze does not automatically designate effective version or migrate downstream work;
- [x] Corrections create successor Package Versions;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope is sufficient without pulling legal signatures, blockchain, external notarization, or autonomous migration forward;
- [x] Examples reflect real freeze, failure, correction, and concurrency boundaries.

---

## 18. Business Object 015 – Design Package（业务对象015：设计任务包）

### 18.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Design Package` |
| Canonical Chinese Name（标准中文名） | 设计任务包 |
| Entry ID（词条编号） | `BO-015` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 设计交接包、设计输入包 |
| Prohibited Ambiguous Terms（禁止混用） | 勘查包、设计简报、设计方案、任务、文件夹、压缩包 |

### 18.2 Definition（定义）

A Design Package is a controlled handoff Package that converts one or more Frozen upstream inputs, especially Survey Package Versions, into an official design-start input for designers.

Design Package（设计任务包）是面向设计师的受控交接资料包，用于把一个或多个 Frozen（已冻结）的上游输入，特别是现场勘查包版本，组织成可正式开始设计的输入边界。

It is not the design output itself and is not merely a file bundle.

### 18.3 Purpose（目的）

Design Package exists to give designers one traceable, reviewed, versioned source of truth before design begins. It reduces missing photos, wrong dimensions, unclear scope, stale customer content, and repeated oral explanation.

### 18.4 Creation Rule（创建规则）

A Design Package may be created when a Project needs a separately managed, controlled design handoff for a defined scope and intended designer or design team.

Creation requires exactly one Project, Package Type `Design Package`, stable name, business purpose, intended consumer, Package Owner, target Carrier or Carrier group, design scope, creator, creation time, and Package lifecycle state.

The Design Package identity does not directly store changing handoff content. Exact survey facts, customer content, requirements, constraints, decisions, commitments, Assets, exceptions, and source Package Versions are assembled inside Design Package Versions.

A human confirms official Package creation and purpose. AI may draft structure and a first Design Package Version, but cannot create, approve, or freeze the official handoff autonomously.

### 18.5 Lifecycle（生命周期）

```text
Active（有效）
→ Closed（已关闭）
→ Archived（已归档）

Active（有效）
→ Cancelled（已取消）
→ Archived（已归档）
```

This is the Design Package identity lifecycle. Its Design Package Versions follow `Draft → Review → Approved → Frozen` and post-freeze governance states defined by Package Version.

A Design Package may remain Active while V1 is Frozen and V2 is Draft. Closing or cancelling the Package does not edit, revoke, or delete historical versions.

### 18.6 Business Rules（业务规则）

1. A Design Package belongs to exactly one Project.
2. Design Package is a specialized Package and inherits all Package identity, ownership, versioning, access, audit, closing, cancellation, and archival rules.
3. Formal design work must reference an exact Frozen Design Package Version when the controlled workflow requires it.
4. Design Package identity and Design Package Version lifecycle must not be mixed.
5. Every version references exact upstream Frozen Package Versions and exact Asset Versions; vague “latest/current” references are prohibited.
6. Required source photos, dimensions, scope, customer content, constraints, commitments, and open questions must be present or explicitly marked missing, conflicting, assumed, or accepted as an exception.
7. Guessed or AI-inferred information cannot appear as confirmed fact.
8. One independently managed scope or downstream consumer may require a separate Design Package even within the same Project.
9. Later corrections create successor Design Package Versions; they do not rewrite a Frozen version.
10. Freezing a Design Package Version does not automatically designate it effective, start design, assign a designer, or confirm designer readiness.
11. Designer Readiness Confirmation is a separate human action recording whether the intended designer can begin with the exact version.
12. Design Brief is a derived, human-reviewed summary; it never replaces exact Package Version sources.
13. A Design Package does not contain final Design Confirmation, Visualization approval, quotation approval, or production release.
14. Downstream Design records the exact Design Package Version consumed and any later switch/continue decision.
15. Closing, cancelling, or archiving the Design Package preserves all versions and downstream dependencies.

### 18.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Owns the Design Package. |
| Design Package Version（设计任务包版本） | Carries exact changing handoff content and follows Package Version rules. |
| Survey Package Version（现场勘查包版本） | Provides exact Frozen upstream facts and site evidence. |
| Design Brief（设计简报） | May be derived from one exact Design Package Version as a reviewed summary. |
| Design（设计方案） | Records the exact Frozen Design Package Version actually consumed. |
| Digital Asset / Asset Version（数字资产 / 资产版本） | Supplies exact photos, customer materials, references, and design-input files. |
| Approval / Freeze（审核批准 / 冻结） | Target exact Design Package Versions, not the Package identity. |
| Designer Readiness Confirmation（设计师就绪确认） | Records whether a named designer can begin from one exact Frozen version. |
| Change Request（变更请求） | Creates successor versions and explicit downstream impact decisions after official use. |

### 18.8 AI Responsibilities（AI职责）

AI may assemble a Draft Design Package Version, propose checklist items, identify missing or conflicting inputs, summarize exact sources, generate a Draft Design Brief, compare versions, and answer designer questions from authorized versioned context.

AI must not create the official Package, choose its effective version, approve, freeze, alter source facts, hide missing information, accept exceptions, assign a designer, mark the designer ready, or authorize design start.

### 18.9 MVP Scope（MVP范围）

The MVP includes Design Package identity and lifecycle, exact Design Package Versions, Frozen upstream references, required-content validation, missing/conflict/exception visibility, Review/Approval/Freeze, effective-version decision, AI Brief draft generation, designer readiness confirmation, and exact downstream consumption records.

The MVP does not require CAD/vector editing, production documents, quotation, factory handoff, customer portal distribution, automatic designer assignment, or autonomous design-start authorization.

### 18.10 Future Evolution（未来演进）

Later phases may add multi-designer assignment, customer approval routing, production-ready design handoff, reusable templates, and dependency impact simulation.

### 18.11 Examples（示例）

Valid examples: `一楼大厅文化墙设计任务包V1`, `三处门牌设计输入包V2`.

Not a Design Package: a random ZIP of photos, a finished CDR file, a customer feedback message, or a quotation.

### 18.12 BO-015 Review Checklist（BO-015审核清单）

- [x] Design Package is a specialized controlled-handoff Package, not a design output or file bundle;
- [x] Design Package identity lifecycle and Design Package Version lifecycle are separated;
- [x] Every Design Package belongs to exactly one Project;
- [x] Exact Frozen upstream Package Versions and Asset Versions are required;
- [x] Missing, conflicting, assumed, and accepted-exception information remains explicit;
- [x] Active → Closed / Cancelled → Archived is correct for Package identity;
- [x] Draft → Review → Approved → Frozen remains the version lifecycle;
- [x] Freeze, effective-version selection, designer assignment, readiness confirmation, and design start are separate actions;
- [x] Design Brief is derived and cannot replace exact sources;
- [x] Downstream Design records the exact consumed version and switch/continue decisions;
- [x] AI allowed and prohibited responsibilities are correct;
- [x] MVP scope does not pull CAD editing, quotation, production, factory handoff, portals, or autonomous start forward.

---

## 19. Business Object 016 – Design Brief（业务对象016：设计简报）

### 19.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Design Brief` |
| Canonical Chinese Name（标准中文名） | 设计简报 |
| Entry ID（词条编号） | `BO-016` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 设计说明、AI设计简报 |
| Prohibited Ambiguous Terms（禁止混用） | 设计任务包、设计方案、客户原文、需求确认书、提示词 |

### 19.2 Definition（定义）

A Design Brief is a structured, human-reviewed summary derived from authorized Project, Package, Asset, Decision, and Commitment sources to help designers understand the design task.

Design Brief（设计简报）是从授权的项目、资料包、资产、决策和承诺来源中整理出的结构化、经人工复核的设计说明。

### 19.3 Purpose（目的）

Design Brief exists to reduce interpretation cost, surface missing questions, preserve customer-confirmed content, and make design intent, scope, constraints, deliverables, and deadlines easy to understand.

### 19.4 Creation Rule（创建规则）

A Design Brief is created from one exact Design Package Version or approved preparation context. Required fields include source version, generator or author, reviewer, task objective, Carrier scope, customer requirements, constraints, required outputs, open questions, and timestamp.

### 19.5 Lifecycle（生命周期）

```text
Draft（草稿） → Reviewed（已复核） → Accepted（已接受） → Superseded（已被替代）
```

### 19.6 Business Rules（业务规则）

1. Design Brief is derived guidance, not the authoritative source of facts.
2. If Brief conflicts with Frozen sources, the source version wins.
3. AI-generated content must be marked as draft until human review.
4. Customer original text, logos, and confirmed wording must not be rewritten as if changed.
5. Each Brief references exact source versions and reviewer.
6. A changed source version requires a new Brief or explicit no-impact decision.
7. Brief acceptance does not equal design confirmation.

### 19.7 Relationships（关系）

### 19.7.1 Mandatory Review Rules（强制审核规则）

1. A Brief is always derived from one exact source context and must show source Package/Version references.
2. Customer original wording, names, slogans, numbers, and Logo text remain authoritative; any translation or paraphrase is a labeled derived view.
3. Uncertainty, assumptions, missing information, and AI interpretation must remain visibly separated.
4. Brief acceptance never changes the source truth and never equals Design Confirmation, Approval, or Freeze.
5. A changed source version requires a new Brief or an explicit no-impact decision.
6. The reviewer is accountable for confirming that the Brief did not introduce facts not present in the sources.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Design Package（设计任务包） | Main source and scope. |
| Digital Asset（数字资产） | Provides customer content and references. |
| Decision / Commitment（决策 / 承诺） | Supplies confirmed constraints and deadlines. |
| Design（设计方案） | Designers use the Brief as guidance. |
| AI Orchestration（AI编排） | May generate draft content with provenance. |

### 19.8 AI Responsibilities（AI职责）

AI may draft, summarize, classify requirements, highlight missing information, propose designer questions, and create a clearly labeled derived translation for human review. Customer original wording always remains authoritative; translation never replaces it. AI must not translate confirmed display text, slogans, names, or Logo text for design use unless an authorized human explicitly approves a new Design Version.

### 19.9 MVP Scope（MVP范围）

The MVP includes AI-drafted and human-reviewed Briefs for Design Packages, including objective, scope, Carrier list, sizes, customer content, style direction, constraints, deadline, missing questions, and source links.

### 19.10 Future Evolution（未来演进）

Later phases may add Brief templates by project type, multilingual outputs, customer-facing extracts, and quality scoring based on designer feedback.

### 19.11 Examples（示例）

Valid example: `基于冻结勘查包V1生成并复核的大厅文化墙设计简报`.

Not a Design Brief: raw chat history, unreviewed AI answer, final design file, or customer approval.

### 19.12 BO-016 Review Checklist（BO-016审核清单）

- [x] Brief is derived and source-linked;
- [x] Human review and conflict rules are clear;
- [x] AI cannot confirm facts.

---

## 20. Business Object 017 – Design（业务对象017：设计方案）

### 20.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Design` |
| Canonical Chinese Name（标准中文名） | 设计方案 |
| Entry ID（词条编号） | `BO-017` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 平面设计方案、方案 |
| Prohibited Ambiguous Terms（禁止混用） | 设计版本、设计任务包、效果图、源文件、画布 |

### 20.2 Definition（定义）

A Design is a managed proposal or solution for a Project's visual delivery scope, created from explicit inputs and represented through one or more Design Versions.

Design（设计方案）是针对项目视觉交付范围形成的受管理方案对象，它以一个或多个 Design Version（设计版本）承载具体内容。

### 20.3 Purpose（目的）

Design exists to organize design intent, versions, review state, customer feedback, protected content, and downstream visualization without treating loose files as the business object.

### 20.4 Creation Rule（创建规则）

A Design may be created after a designer accepts a Frozen Design Package or when an authorized workflow records a design effort. It requires Project, scope, responsible designer, source Design Package Version, target Carrier or Canvas, and initial state.

### 20.5 Lifecycle（生命周期）

```text
Drafting（设计中） → Submitted（已提交） → Under Review（审核中） → Selected（已选定） → Closed（已结束）
```

Rejected or abandoned versions remain as history rather than deleting the Design.

### 20.6 Business Rules（业务规则）

1. Design belongs to exactly one Project.
2. Design identity is separate from file identity.
3. A Design may have many Design Versions.
4. Design must reference the input Package Version used.
5. Customer-approved text, logos, layout, and key elements become protected facts after confirmation.
6. A Design may cover one or more Carriers, but each scope must be explicit.
7. Design selection or confirmation requires authorized human decision.
8. Design output does not become a Visualization automatically.

### 20.7 Relationships（关系）

### 20.7.1 Mandatory Review Rules（强制审核规则）

1. Design is a stable solution container; Design Version carries the actual versioned content.
2. Every Design must identify the exact Frozen Design Package Version used as input.
3. Design scope must identify Project, Carrier/Canvas scope, responsible designer, intended output, and current truth status.
4. Design lifecycle is separate from Design Version lifecycle and Design Confirmation.
5. A Design may contain alternative versions, but only an explicit human decision selects a version for a downstream purpose.
6. AI may assist comparison and checking, but cannot create the customer-approved Design or silently alter protected Elements.
7. Design does not become a Visualization, quotation, production package, or installation instruction automatically.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Owns the Design. |
| Design Package（设计任务包） | Provides official input. |
| Design Version（设计版本） | Carries actual versioned content. |
| Canvas / Region / Element（设计画布 / 区域 / 元素） | Represent design structure where available. |
| Digital Asset（数字资产） | Stores previews, source files, and exports. |
| Design Confirmation（设计确认） | Confirms a specific Design Version. |

### 20.8 AI Responsibilities（AI职责）

AI may summarize versions, compare changes, identify missing input, detect possible fidelity issues, and prepare review notes. AI must not create final customer-approved design content, alter protected content, or confirm a Design.

### 20.9 MVP Scope（MVP范围）

The MVP includes recording Designs, designers, source package links, preview assets, versions, review state, and approved flat preview used for visualization. It does not require online vector editing.

### 20.10 Future Evolution（未来演进）

Later phases may add structured design boards, reusable templates, deeper CDR/AI object parsing, collaborative review, and design analytics.

### 20.11 Examples（示例）

Valid: `大厅党建文化墙平面设计方案`.

Not a Design: a single JPG filename, a visualization render, a survey photo, or a quotation.

### 20.12 BO-017 Review Checklist（BO-017审核清单）

- [x] Design and Design Version are separated;
- [x] Input Package reference is mandatory;
- [x] Confirmation and Visualization are separate.

---

## 21. Business Object 018 – Design Version（业务对象018：设计版本）

### 21.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Design Version` |
| Canonical Chinese Name（标准中文名） | 设计版本 |
| Entry ID（词条编号） | `BO-018` |
| Domain（所属领域） | Design Domain（设计领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 方案版本、平面稿版本 |
| Prohibited Ambiguous Terms（禁止混用） | 文件版本、资产版本、效果图版本、设计确认 |

### 21.2 Definition（定义）

A Design Version is one identifiable revision of a Design with exact content, source asset references, change reason, creator, timestamp, and review state.

Design Version（设计版本）是某个设计方案的一次可识别修订，包含准确内容、来源资产引用、变更原因、创建人、时间和审核状态。

### 21.3 Purpose（目的）

Design Version exists to prevent wrong-version use, preserve design history, and define which exact flat preview or source files are used for confirmation and visualization.

### 21.4 Creation Rule（创建规则）

A Design Version is created when business-significant design content changes or a new submission is made. It requires parent Design, version label, creator, source Package Version, preview Asset, optional source Asset, change summary, and state.

### 21.5 Lifecycle（生命周期）

```text
Draft（草稿） → Submitted（已提交） → Reviewed（已审核） → Approved（已批准） → Confirmed（已确认）
```

Rejected, Superseded, or Invalidated states may restrict use while preserving history.

### 21.6 Business Rules（业务规则）

1. Design Version is immutable after submission except through controlled correction metadata.
2. Business-significant file replacement creates a new Design Version or Asset Version relationship.
3. Customer confirmation targets one exact Design Version.
4. Visualization must reference the exact confirmed or approved Design Version used.
5. Version labels are display aids; stable IDs are the identity.
6. Review comments do not change version content unless a new version is created.
7. Source files and JPG/PNG previews are separate Digital Assets.

### 21.7 Relationships（关系）

### 21.7.1 Mandatory Review Rules（强制审核规则）

1. Draft Design Versions may be edited; Submitted/Reviewed/Approved content is stable for that review cycle.
2. Customer Confirmation targets one exact Design Version, not the parent Design or a filename.
3. Any business-significant change to text, Logo, Element, Canvas, Region, layout, source Asset, or scope creates a successor Design Version.
4. A file revision and a Design Version are separate; one Design Version may reference multiple exact Assets.
5. Approved or Confirmed Design Version snapshots are immutable for downstream use.
6. Visualization must record the exact Design Version and all protected-content checks used.
7. Rejected, Superseded, or Invalidated Design Versions remain historical and cannot be silently removed.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Design（设计方案） | Parent object. |
| Digital Asset / Asset Version（数字资产 / 资产版本） | Holds preview and source file bytes. |
| Design Confirmation（设计确认） | May confirm a specific version. |
| Visualization（效果图） | Derived from exact version and site context. |
| Change Request（变更请求） | May require successor version. |

### 21.8 AI Responsibilities（AI职责）

AI may compare visual differences, extract text for checking, flag likely missing elements, and summarize change history. AI must not silently modify, submit, approve, or confirm a version.

### 21.9 MVP Scope（MVP范围）

The MVP supports version labels, preview upload, optional source-file archival, state tracking, change summary, confirmation target, and visualization provenance.

### 21.10 Future Evolution（未来演进）

Later phases may add object-level vector diff, automated down-version export records, and customer annotation layers.

### 21.11 Examples（示例）

Valid: `文化墙平面稿V3-客户确认版`.

Not a Design Version: `客户说可以`, `效果图第2张`, or a folder named `最终最终版`.

### 21.12 BO-018 Review Checklist（BO-018审核清单）

- [x] Exact version identity and content references are clear;
- [x] Customer confirmation targets a version;
- [x] File version and design version are not confused.

---

## 22. Business Object 019 – Design Confirmation（业务对象019：设计确认）

### 22.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Design Confirmation` |
| Canonical Chinese Name（标准中文名） | 设计确认 |
| Entry ID（词条编号） | `BO-019` |
| Domain（所属领域） | Approval Domain（审核领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 平面定稿确认、客户确认 |
| Prohibited Ambiguous Terms（禁止混用） | 审核意见、口头同意、设计版本、效果图确认、生产确认 |

### 22.2 Definition（定义）

Design Confirmation is an authorized decision that confirms one exact Design Version as approved for a defined downstream purpose, such as visualization or proposal preparation.

Design Confirmation（设计确认）是针对某一个准确设计版本作出的授权决定，确认其可用于指定下游目的，例如效果图生成或提案准备。

### 22.3 Purpose（目的）

Design Confirmation protects customer-approved content, defines the fidelity baseline, and prevents AI or downstream work from using an uncertain or wrong flat design.

### 22.4 Creation Rule（创建规则）

Design Confirmation requires exact Design Version, confirmer, authority basis, scope, confirmation channel or evidence, timestamp, decision result, and any conditions. Ambiguous feedback must remain feedback until confirmed.

### 22.5 Lifecycle（生命周期）

```text
Requested（已请求） → Confirmed（已确认）
Requested → Rejected（已拒绝） / Withdrawn（已撤回）
Confirmed → Superseded（已被替代） / Revoked（已撤销）
```

### 22.6 Business Rules（业务规则）

1. Confirmation targets one exact Design Version.
2. Confirmation scope must say what the version may be used for.
3. Customer-side and internal confirmation authority must be explicit.
4. Feedback is not confirmation unless it contains a clear approval decision.
5. Confirmed content becomes protected for AI visualization.
6. Revocation or replacement creates a separate record and impact review.
7. Confirmation does not approve materials, quotation, production, or installation unless explicitly scoped by later workflows.

### 22.7 Relationships（关系）

### 22.7.1 Mandatory Review Rules（强制审核规则）

1. Confirmation must identify exact Design Version, confirmation scope, customer-side actor, authority basis, evidence, and time.
2. Customer confirmation of layout/content does not automatically confirm materials, quotation, production, or installation.
3. Internal review and customer confirmation are separate records even when performed by the same person.
4. Casual wording, chat acknowledgement, or AI interpretation is not formal confirmation without an explicit decision.
5. Confirmation protects the exact approved content; later changes require a Change Request and successor Design Version.
6. Revocation or supersession does not edit the original confirmation record and requires downstream impact review.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Design Version（设计版本） | Exact confirmed target. |
| Approval（审核批准） | Generic approval pattern used for decision evidence. |
| Stakeholder（项目相关方） | Provides actor and authority context. |
| Visualization（效果图） | Uses confirmed version as protected input. |
| Change Request（变更请求） | May supersede confirmation. |

### 22.8 AI Responsibilities（AI职责）

AI may summarize feedback, detect possible approval language, compare confirmed versions, and warn about ambiguity. AI must not infer formal confirmation from casual wording or mark a version confirmed.

### 22.9 MVP Scope（MVP范围）

The MVP includes recording internal or customer confirmation for flat design versions before controlled visualization, with evidence, actor, scope, and protected-content baseline.

### 22.10 Future Evolution（未来演进）

Later phases may add multi-level customer approval chains, electronic signatures, portal-based approval, and conditional confirmations.

### 22.11 Examples（示例）

Valid: `张经理确认平面稿V3用于制作实景效果图`.

Not a Design Confirmation: `看起来还行`, `再改一下文字`, an AI summary, or production release.

### 22.12 BO-019 Review Checklist（BO-019审核清单）

- [x] Confirmation targets exact Design Version;
- [x] Scope, authority, and evidence are explicit;
- [x] AI cannot infer formal confirmation.

---

## 23. Business Object 020 – Digital Asset（业务对象020：数字资产）

### 23.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Digital Asset` |
| Canonical Chinese Name（标准中文名） | 数字资产 |
| Entry ID（词条编号） | `BO-020` |
| Domain（所属领域） | Asset Domain（资产领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 文件资产、项目文件 |
| Prohibited Ambiguous Terms（禁止混用） | 文件名、存储路径、附件、设计方案、资料包 |

### 23.2 Definition（定义）

A Digital Asset is a first-class business record representing a file or derived digital output with stable identity, ownership, class, metadata, lifecycle, permissions, and version relationships.

Digital Asset（数字资产）是表示文件或派生数字输出的一级业务记录，拥有稳定身份、归属、分类、元数据、生命周期、权限和版本关系。

### 23.3 Purpose（目的）

Digital Asset exists to keep site photos, logos, customer documents, source files, previews, AI outputs, and PDFs traceable beyond filenames and storage paths.

### 23.4 Creation Rule（创建规则）

A Digital Asset is created by upload, import, capture, conversion, generation, or archival action. It requires owner scope, asset class, media type, creator or source, checksum or integrity evidence when available, storage reference, lifecycle state, and access policy.

### 23.5 Lifecycle（生命周期）

Digital Asset uses separate status dimensions rather than one mixed lifecycle:

```text
Ingestion Status（接收状态）:
Pending → Uploading / Processing → Available
Pending / Uploading / Processing → Failed / Quarantined

Business Lifecycle（业务生命周期）:
Active → Archived
Active / Archived → Deleted or Redacted through controlled policy only

Review Status（审核状态）:
Unreviewed → Reviewed → Approved / Rejected
```

Upload success does not mean business approval. Approval does not change Asset class. Derived and original assets remain separate.

### 23.6 Business Rules（业务规则）

1. Filename and storage key are not asset identity.
2. Original, Working, Approved, Derived, and Archived asset classes are separate.
3. Business-significant byte replacement creates an Asset Version or related asset, not silent overwrite.
4. Protected customer data must not use permanent public URLs.
5. Derived assets reference all direct sources and producing workflow runs.
6. CDR/AI source files and PNG/JPG previews are separate linked assets.
7. Upload completion, validation, checksum, and synchronization status must be visible before formal use.
8. Deleting storage bytes without business and audit records is prohibited.
9. Ingestion Status, Business Lifecycle, Review Status, Asset Class, and access policy are independent dimensions.
10. Failed or Quarantined ingestion cannot become Available or enter Frozen truth without explicit successful processing and validation.

### 23.7 Relationships（关系）

### 23.7.1 Mandatory Review Rules（强制审核规则）

1. Asset identity, Asset Class, Ingestion Status, Business Lifecycle, Review Status, ownership, and access policy are separate dimensions.
2. Original customer files must remain distinct from Working, Approved, Derived, and Archived assets.
3. Every business-significant Asset Version must resolve to exact bytes, integrity evidence, source, creator, time, and ownership scope.
4. Protected assets cannot be replaced in place or exposed through permanent public URLs.
5. A Derived Asset records all direct input Asset Versions and the producing workflow/run.
6. Upload success does not equal approval, and approval does not make an asset customer-owned or production-ready.
7. Deletion, redaction, quarantine, and retention actions require explicit policy and audit evidence.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Customer Workspace / Project（客户工作空间 / 项目） | Provides ownership and access scope. |
| Asset Version（资产版本） | Represents revision relationship where needed. |
| Package Version（资料包版本） | May include exact asset versions. |
| Design Version（设计版本） | References preview and source assets. |
| Visualization（效果图） | May be a Derived Asset. |

### 23.8 AI Responsibilities（AI职责）

AI may classify, extract metadata, OCR, detect duplicates, describe content, and identify quality issues. AI must not merge, approve, delete, expose, or alter protected assets without authorized workflow.

### 23.9 MVP Scope（MVP范围）

The MVP includes uploads for site photos, customer content, logos, design previews, optional source archives, generated outputs, checksums where feasible, source links, permissions, and lifecycle state.

### 23.10 Future Evolution（未来演进）

Later phases may add advanced duplicate workbench, retention policy automation, external sharing portal, virus scanning integrations, and long-term archival tiers.

### 23.11 Examples（示例）

Valid: `现场照片IMG_1023`, `客户Logo.ai`, `平面稿V3预览图`, `效果图草稿1`.

Not a Digital Asset: a file path alone, a design decision, a package, or a customer workspace.

### 23.12 BO-020 Review Checklist（BO-020审核清单）

- [x] Asset identity is separate from filename and path;
- [x] Classes, lifecycle, ownership, and derived-source rules are clear;
- [x] Access and overwrite restrictions are explicit.

---

## 24. Business Object 021 – Asset Version（业务对象021：资产版本）

### 24.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Asset Version` |
| Canonical Chinese Name（标准中文名） | 资产版本 |
| Entry ID（词条编号） | `BO-021` |
| Domain（所属领域） | Asset Domain（资产领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 文件版本 |
| Prohibited Ambiguous Terms（禁止混用） | 设计版本、资料包版本、重新上传、覆盖文件 |

### 24.2 Definition（定义）

An Asset Version is a specific revision of a Digital Asset or an explicitly related replacement with exact bytes, metadata, checksum, creator, timestamp, and lineage.

Asset Version（资产版本）是数字资产的一次具体修订或明确关联的替代版本，包含准确文件内容、元数据、校验信息、创建人、时间和来源关系。

### 24.3 Purpose（目的）

Asset Version exists to ensure frozen packages, design versions, and visualizations can identify exactly which file content was used.

### 24.4 Creation Rule（创建规则）

An Asset Version is created when a file's business-significant content changes, a corrected file replaces a prior file, or a derived output is regenerated. It requires parent asset or predecessor, version label, checksum, storage reference, creator/source, reason, and state.

### 24.5 Lifecycle（生命周期）

```text
Pending（待完成） → Available（可用） → Approved（已确认） → Superseded（已被替代） / Archived（已归档）
Pending → Failed（失败）
```

### 24.6 Business Rules（业务规则）

1. Asset Version identity must resolve to exact bytes or a controlled missing/deleted state.
2. Overwriting bytes in place is prohibited for business-significant assets.
3. Packages and outputs must reference exact Asset Versions, not just parent assets.
4. Metadata extraction does not replace the original Asset Version.
5. A new export from the same source is a new derived Asset Version.
6. Superseding does not erase predecessor history.

### 24.7 Relationships（关系）

### 24.7.1 Mandatory Review Rules（强制审核规则）

1. An Asset Version is immutable once it is used by Approved, Frozen, Confirmed, or official Derived output.
2. Byte replacement, meaningful metadata correction, or regenerated output creates a new Asset Version or explicit successor.
3. Exact checksum, MIME/type, size, source, creator, capture/generation time, and lineage are preserved where technically available.
4. Asset Version status is separate from parent Asset lifecycle and review/approval state.
5. Frozen Packages, Design Versions, and Visualizations reference exact Asset Versions, never only parent Asset IDs.
6. Failed, quarantined, missing, or redacted versions remain visible as historical states and cannot silently become available.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Digital Asset（数字资产） | Parent or grouped business identity. |
| Package Version（资料包版本） | References exact asset versions. |
| Visualization Run（效果图生成任务） | Consumes and produces asset versions. |
| Audit History（审计历史） | Records creation, replacement, and use. |

### 24.8 AI Responsibilities（AI职责）

AI may compare versions, detect duplicates, extract text, and summarize differences. AI must not replace, supersede, approve, or delete versions.

### 24.9 MVP Scope（MVP范围）

The MVP includes exact version references for uploads and generated outputs, checksum or integrity metadata where feasible, predecessor/successor links, and immutable references in Frozen Package Versions.

### 24.10 Future Evolution（未来演进）

Later phases may add binary diff, object-level source-file lineage, retention locks, and legal hold.

### 24.11 Examples（示例）

Valid: `Logo.ai v2`, `现场照片原图v1`, `平面稿预览导出v3`.

Not an Asset Version: `设计方案V2` unless it points to exact asset bytes.

### 24.12 BO-021 Review Checklist（BO-021审核清单）

- [x] Exact bytes and lineage are defined;
- [x] Frozen references use exact versions;
- [x] Overwrite is prohibited.

---

## 25. Business Object 022 – Material Definition（业务对象022：材料定义）

### 25.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Material Definition` |
| Canonical Chinese Name（标准中文名） | 材料定义 |
| Entry ID（词条编号） | `BO-022` |
| Domain（所属领域） | Material Domain（材料领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 材质定义、工艺材料 |
| Prohibited Ambiguous Terms（禁止混用） | 材料指派、报价材料、供应商报价、提示词 |

### 25.2 Definition（定义）

A Material Definition is a versioned description of a material or process option used for design communication, visualization rendering, and later production planning.

Material Definition（材料定义）是对材料或工艺选项的版本化描述，用于设计沟通、效果图表现和后续生产规划。

### 25.3 Purpose（目的）

Material Definition exists to make material appearance and meaning stable enough for proposal communication instead of relying only on free-text prompts.

### 25.4 Creation Rule（创建规则）

A Material Definition may be created by an authorized user or imported from an accepted library. It requires name, category, visual characteristics, applicable processes, limitations, version, source, and status.

### 25.5 Lifecycle（生命周期）

```text
Draft（草稿） → Active（有效） → Deprecated（已废弃） → Archived（已归档）
```

### 25.6 Business Rules（业务规则）

1. Material Definition is not a supplier quote or purchasing item by itself.
2. Visual parameters, notes, and limitations are versioned.
3. Material Definition may be used for visualization before production-grade specification exists, if marked appropriately.
4. Deprecated definitions remain readable for historical outputs.
5. AI prompts may reference definitions but cannot replace them.
6. Production substitution requires later approval, not automatic material change.

### 25.7 Relationships（关系）

### 25.7.1 Mandatory Review Rules（强制审核规则）

1. Material Definition is a controlled knowledge definition, not a supplier quote, BOM row, or prompt phrase.
2. Visual appearance, physical characteristics, process notes, limitations, and confidence are versioned separately from price and supplier availability.
3. A material may be suitable for visualization before it is production-approved, but that limitation must be visible.
4. Material names must not hide thickness, finish, lighting, edge, mounting, or process assumptions when those affect appearance.
5. AI may recommend candidates but cannot create an Accepted Definition or silently substitute materials.
6. Deprecated definitions remain available for historical Visualizations and Assignments.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Region（设计区域） | May receive Material Assignments. |
| Material Assignment（材料指派） | Applies a definition to a scope. |
| Visualization Run（效果图生成任务） | Uses definitions as controlled parameters. |
| Digital Asset（数字资产） | May include swatches, samples, or reference images. |

### 25.8 AI Responsibilities（AI职责）

AI may suggest material categories, detect missing assignments, describe appearance, and warn about ambiguity. AI must not confirm material decisions, substitute materials, or invent official definitions without review.

### 25.9 MVP Scope（MVP范围）

The MVP includes a small controlled material library sufficient for culture-wall visualization, with versioned names, appearance hints, process notes, and limitations.

### 25.10 Future Evolution（未来演进）

Later phases may add supplier catalog links, cost ranges, production constraints, substitution rules, samples, and BOM integration.

### 25.11 Examples（示例）

Valid: `亚克力水晶字-镜面`, `PVC板UV打印`, `金属拉丝背板`.

Not a Material Definition: `便宜一点`, `报价单第3项`, or a prompt phrase.

### 25.12 BO-022 Review Checklist（BO-022审核清单）

- [x] Material Definition is versioned and separate from assignment;
- [x] Prompt text is not the source of truth;
- [x] Production and quotation are later-phase boundaries.

---

## 26. Business Object 023 – Material Assignment（业务对象023：材料指派）

### 26.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Material Assignment` |
| Canonical Chinese Name（标准中文名） | 材料指派 |
| Entry ID（词条编号） | `BO-023` |
| Domain（所属领域） | Material Domain（材料领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 材质标注、区域材料 |
| Prohibited Ambiguous Terms（禁止混用） | 材料定义、报价、生产用料、客户确认 |

### 26.2 Definition（定义）

A Material Assignment is the application of one exact Material Definition version to one explicit target in a Design Version, normally a Material Region and only an Element when the accepted material model explicitly supports direct Element targeting, with parameters and decision status.

Material Assignment（材料指派）是把某一个准确材料定义版本应用到设计版本中的明确目标，通常是 Material Region（材质区域），仅在已接受材料模型明确支持时才可直接指向 Element（设计元素）的业务记录。

### 26.3 Purpose（目的）

Material Assignment exists to make visualization and review know which area should look like which material, with traceable status and source.

### 26.4 Creation Rule（创建规则）

Creation requires target scope, Material Definition version, creator, source or reason, status, and optional parameters such as color, thickness, finish, lighting note, or uncertainty.

### 26.5 Lifecycle（生命周期）

```text
Proposed（建议） → Reviewed（已复核） → Confirmed（已确认） → Superseded（已被替代）
```

### 26.6 Business Rules（业务规则）

1. Assignment target and material version must be explicit.
2. Proposed assignment is not a confirmed material decision.
3. Visualization may use reviewed assignments, but official proposal output must show review status.
4. Changing assignment after confirmation creates a new record or successor.
5. Assignment does not equal quotation, procurement, or production release.
6. Conflicting assignments for the same scope must be resolved before formal output.
7. MVP Assignment must not target an ambiguous “Carrier area” or “Visualization scope”; physical mapping remains traceable through Region → Canvas → Carrier.

### 26.7 Relationships（关系）

### 26.7.1 Mandatory Review Rules（强制审核规则）

1. Assignment targets an exact Region in an exact Design Version; direct Element targeting is allowed only when explicitly supported by the accepted material model.
2. Carrier, Visualization, or free-text scope alone is not a sufficient MVP target.
3. Assignment records Material Definition Version, parameters, purpose, creator, source, status, and affected Canvas/Region.
4. Proposed, Reviewed, Confirmed, Superseded, and Rejected states are distinct; Confirmed does not equal quotation or production approval.
5. Conflicting assignments block official Visualization until a human resolves them.
6. Changing a Confirmed Assignment creates a new record/version and requires impact review on Visualizations, Design Confirmation, and future quotation.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Region / Element（设计区域 / 元素） | Target of assignment. |
| Material Definition（材料定义） | Source material version. |
| Visualization Run（效果图生成任务） | Consumes assignment configuration. |
| Decision / Approval（决策 / 审核批准） | May confirm or reject assignment. |

### 26.8 AI Responsibilities（AI职责）

AI may suggest assignments from design notes or visual cues, detect unassigned regions, and explain expected appearance. AI must not confirm assignments or change protected design content.

### 26.9 MVP Scope（MVP范围）

The MVP includes region-level material assignments for controlled visualization, status tracking, conflict warnings, and source links.

### 26.10 Future Evolution（未来演进）

Later phases may add cost impact, supplier availability, production constraints, substitutions, and customer-facing material option comparison.

### 26.11 Examples（示例）

Valid: `标题字区域指派为亚克力水晶字`, `背景区域指派为木纹饰面`.

Not a Material Assignment: `亚克力材料定义`, a BOM row, or a quotation line.

### 26.12 BO-023 Review Checklist（BO-023审核清单）

- [x] Target scope and material version are explicit;
- [x] Proposed, reviewed, and confirmed states are separated;
- [x] Assignment is not production or quotation.

---

## 27. Business Object 024 – Visualization（业务对象024：效果图）

### 27.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Visualization` |
| Canonical Chinese Name（标准中文名） | 效果图 |
| Entry ID（词条编号） | `BO-024` |
| Domain（所属领域） | Visualization Domain（效果图领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 实景效果图、提案效果图 |
| Prohibited Ambiguous Terms（禁止混用） | 平面设计稿、现场照片、渲染任务、最终设计、施工图 |

### 27.2 Definition（定义）

A Visualization is a derived visual output showing an approved or reviewed design in a real or representative site context, with exact provenance and review state.

Visualization（效果图）是把已批准或已复核的设计内容呈现在真实或代表性现场环境中的派生视觉输出，必须保留准确来源和审核状态。

### 27.3 Purpose（目的）

Visualization exists to support customer proposal communication while protecting approved text, logos, layout, proportions, material assignments, and site credibility.

### 27.4 Creation Rule（创建规则）

A Visualization is created by a Visualization Run or manual workflow from exact site photo Asset Versions, Design Version, geometry/perspective data, Material Assignments, model/workflow version, and parameters.

### 27.5 Lifecycle（生命周期）

```text
Draft（草稿） → Checked（已检查） → Reviewed（已复核） → Approved（已批准）
Draft / Checked → Failed（失败） / Rejected（已拒绝）
```

The Visualization business status, its output Digital Asset lifecycle, and the Approval record are separate. `Approved Proposal Asset` is a derived Asset classification/use designation, not a Visualization lifecycle state.

### 27.6 Business Rules（业务规则）

1. Visualization is a Derived Asset and never replaces source photo or design.
2. Protected design content must not be freely redrawn or modified.
3. Output must reference all source versions, geometry, materials, workflow, model/provider, and reviewer.
4. Automated consistency checks are required before formal approval where available.
5. Human review is required before official proposal use.
6. Low-confidence or unsafe output remains Draft or Rejected.
7. Visualization approval does not approve production, quotation, or installation.

### 27.7 Relationships（关系）

### 27.7.1 Mandatory Review Rules（强制审核规则）

1. Visualization is a derived business output; the actual image file is a Digital Asset/Asset Version.
2. MVP supports two explicit modes: Photo Overlay（真实照片叠加复刻） and Rendered Visualization（基于现场的渲染效果图）.
3. Every output records exact Site Photo Asset Versions, Design Version, Carrier/Canvas geometry, transformations, Material Assignment versions, workflow/model information, and checks.
4. Protected text, Logo, layout, proportions, and key Elements must be checked before proposal approval.
5. Automated checks do not replace human review; Approved Proposal Asset is a use designation, not a Visualization lifecycle state.
6. Failed, low-confidence, partial, or rejected outputs cannot silently enter official proposal delivery.
7. Visualization approval does not approve quotation, production, or installation.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Visualization Run（效果图生成任务） | Produces draft outputs. |
| Design Version（设计版本） | Provides protected design input. |
| Digital Asset（数字资产） | Stores site photo and output asset versions. |
| Material Assignment（材料指派） | Provides appearance configuration. |
| Approval（审核批准） | May approve proposal use. |

### 27.8 AI Responsibilities（AI职责）

AI may generate drafts, check consistency, flag text/logo/layout changes, and explain failure reasons. AI must not approve proposal output or alter confirmed content silently.

### 27.9 MVP Scope（MVP范围）

The MVP includes controlled real-scene visualization from site photos and approved flat previews, consistency checks, human review, provenance, and approved proposal output.

### 27.10 Future Evolution（未来演进）

Later phases may add multi-angle scenes, lighting calibration, customer review variants, video walkthroughs, and production-grade render constraints.

### 27.11 Examples（示例）

Valid: `大厅墙面平面稿V3实景效果图草稿1`, `经审核的提案效果图`.

Not a Visualization: original site photo, flat design preview, AI prompt, or construction drawing.

### 27.12 BO-024 Review Checklist（BO-024审核清单）

- [x] Visualization is derived and source-linked;
- [x] Protected content and human review are mandatory;
- [x] It does not replace design, photo, or production output.

---

## 28. Business Object 025 – Visualization Run（业务对象025：效果图生成任务）

### 28.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Visualization Run` |
| Canonical Chinese Name（标准中文名） | 效果图生成任务 |
| Entry ID（词条编号） | `BO-025` |
| Domain（所属领域） | Visualization Domain（效果图领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 生成任务、渲染任务 |
| Prohibited Ambiguous Terms（禁止混用） | 效果图、后台任务、AI请求、审核 |

### 28.2 Definition（定义）

A Visualization Run is an observable generation workflow instance that consumes exact inputs and produces zero or more Visualization outputs with logs, state, parameters, and provenance.

Visualization Run（效果图生成任务）是一次可观测的生成流程实例，它消费准确输入，并产生零个或多个效果图输出，同时记录状态、参数、日志和来源。

### 28.3 Purpose（目的）

Visualization Run exists to make AI or rendering generation retryable, auditable, failure-visible, and tied to exact inputs.

### 28.4 Creation Rule（创建规则）

Creation requires Project, target Carrier or Canvas, site photo versions, Design Version, geometry/perspective version, Material Assignments, workflow version, requester, and intended output purpose.

### 28.5 Lifecycle（生命周期）

```text
Queued（排队） → Running（运行） → Succeeded（成功）
Queued / Running → Failed（失败） / Cancelled（取消）
```

### 28.6 Business Rules（业务规则）

1. Run inputs are fixed at submission.
2. Retry must be idempotent or create a clearly related attempt.
3. Failed runs remain visible with reason.
4. Success does not mean output is approved.
5. Partial outputs remain Draft unless reviewed.
6. Provider callback or duplicate delivery must not create duplicate official assets.
7. Costs, model/provider, workflow version, and parameters are operational provenance, not business approval.

### 28.7 Relationships（关系）

### 28.7.1 Mandatory Review Rules（强制审核规则）

1. Run submission fixes an input envelope containing exact Asset Versions, Design Version, Canvas/Carrier mapping, Material Assignments, workflow/model version, parameters, and intended output mode.
2. A Run may create zero, one, or multiple Draft outputs; success never equals approval.
3. Retries are idempotent or explicitly linked attempts; duplicate callbacks cannot create duplicate official Assets.
4. Failure, timeout, cancellation, provider error, policy block, and low-quality output remain visible with reasons.
5. Run provenance includes requester, provider/model, workflow version, cost metadata where available, timestamps, and output links.
6. AI/provider execution cannot change fixed business inputs or protected content.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Visualization（效果图） | Run produces outputs. |
| Digital Asset / Asset Version（数字资产 / 资产版本） | Consumes and produces assets. |
| Material Assignment（材料指派） | Input configuration. |
| Job（任务） | Shares observable async execution pattern. |
| Approval（审核批准） | Reviews output after run. |

### 28.8 AI Responsibilities（AI职责）

AI may execute generation through approved providers, produce checks, and summarize run status. AI must not change fixed inputs, hide failures, or approve outputs.

### 28.9 MVP Scope（MVP范围）

The MVP includes queued/running/succeeded/failed/cancelled states, exact input locking, progress/error visibility, output asset links, retry metadata, and provenance.

### 28.10 Future Evolution（未来演进）

Later phases may add batch runs, provider comparison, cost controls, quality benchmarking, and automatic variant ranking.

### 28.11 Examples（示例）

Valid: `使用现场照片A和设计版本V3发起的效果图生成任务`.

Not a Visualization Run: the final image itself, a manual approval, or a generic model API call without business provenance.

### 28.12 BO-025 Review Checklist（BO-025审核清单）

- [x] Run and output are separated;
- [x] Inputs are exact and fixed;
- [x] Success is not approval.

---

## 29. Business Object 026 – Approval（业务对象026：审核批准）

### 29.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Approval` |
| Canonical Chinese Name（标准中文名） | 审核批准 |
| Entry ID（词条编号） | `BO-026` |
| Domain（所属领域） | Decision Domain（决策领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 审核、批准 |
| Prohibited Ambiguous Terms（禁止混用） | 评论、确认、决策、签收、冻结 |

### 29.2 Definition（定义）

Approval is an authorized human judgment that accepts, rejects, requests changes to, or conditionally accepts one exact target for a defined purpose and scope.

Approval（审核批准）是授权人员针对一个准确目标，在明确目的和范围内作出的接受、拒绝、要求修改或有条件接受判断。

### 29.3 Purpose（目的）

Approval exists to keep human authority, accountability, target identity, scope, and evidence explicit before important business transitions.

### 29.4 Creation Rule（创建规则）

Approval requires target type and exact target version, actor, authority basis, decision result, scope, timestamp, evidence or channel, and optional conditions or reason.

### 29.5 Lifecycle（生命周期）

```text
Requested（已请求） → Approved（已批准） / Rejected（已拒绝） / Changes Requested（要求修改）
Approved → Superseded（已被替代） / Revoked（已撤销）
```

### 29.6 Business Rules（业务规则）

1. Approval target must be exact.
2. Authority is checked at decision time.
3. Approval and Freeze are separate.
4. Approval of one scope does not approve another.
5. Conditional approval must record conditions.
6. A comment, chat acknowledgement, or AI score is not Approval.
7. Revocation creates a new governance record.

### 29.7 Relationships（关系）

### 29.7.1 Mandatory Review Rules（强制审核规则）

1. Approval targets one exact object/version and states purpose, scope, authority, actor, result, evidence, and time.
2. Multi-level B2B review chains preserve order, required reviewers, conditions, and incomplete approvals.
3. Customer review, internal review, Design Confirmation, Package Approval, and Freeze are distinct Approval purposes.
4. Comments, “received,” viewing, or AI scores are not Approval.
5. Approval becomes invalid when the target content changes materially.
6. Approval cannot be transferred to a successor version without a new decision or explicitly accepted no-impact rule.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Stakeholder / User（相关方 / 用户） | Provides actor and authority. |
| Package Version / Design Version / Visualization（资料包版本 / 设计版本 / 效果图） | Common approval targets. |
| Decision（决策） | Approval is a specific decision form. |
| Freeze（冻结） | May require prior Approval. |

### 29.8 AI Responsibilities（AI职责）

AI may prepare review summaries, highlight risks, detect missing evidence, and route checklists. AI must not approve, reject, impersonate, or infer authority.

### 29.9 MVP Scope（MVP范围）

The MVP includes approvals for Package Versions, Design Confirmations, material review where needed, and Visualization proposal release.

### 29.10 Future Evolution（未来演进）

Later phases may add multi-step approval chains, customer portal approvals, delegated authority, and electronic signatures.

### 29.11 Examples（示例）

Valid: `项目负责人批准勘查包V1进入冻结`, `客户代表确认平面稿V3`.

Not Approval: `收到`, `看过了`, AI consistency score, or saving a draft.

### 29.12 BO-026 Review Checklist（BO-026审核清单）

- [x] Target, actor, authority, scope, and result are explicit;
- [x] Approval and Freeze are separate;
- [x] AI cannot approve.

---

## 30. Business Object 027 – Decision（业务对象027：决策）

### 30.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Decision` |
| Canonical Chinese Name（标准中文名） | 决策 |
| Entry ID（词条编号） | `BO-027` |
| Domain（所属领域） | Decision Domain（决策领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 业务决定、处理决定 |
| Prohibited Ambiguous Terms（禁止混用） | 备注、任务、审批、事件、AI建议 |

### 30.2 Definition（定义）

A Decision is a recorded human business choice that resolves an issue, selects an option, accepts a risk, changes direction, or establishes which business treatment will be used for a defined scope. It does not rewrite objective physical or historical facts.

Decision（决策）是在明确范围内记录的人类业务选择，用于解决问题、选择方案、接受风险、改变方向或确定业务处理方式；它不能改写客观物理事实或已经发生的历史事实。

### 30.3 Purpose（目的）

Decision exists to prevent important choices from living only in memory, chat, or comments, and to keep reasons and affected versions traceable.

### 30.4 Creation Rule（创建规则）

Decision requires title, decision type, scope, decision maker, authority basis, affected objects or versions, decision result, reason, timestamp, and source evidence.

### 30.5 Lifecycle（生命周期）

```text
Proposed（建议） → Made（已决策） → Superseded（已被替代） / Revoked（已撤销）
```

### 30.6 Business Rules（业务规则）

1. Decision must identify who decided and why.
2. AI suggestion is not a Decision.
3. Decision scope and affected versions must be explicit.
4. A later change creates a new Decision or Change Request impact record.
5. Decisions may record assumptions or risk acceptance, but must label them correctly.
6. Historical Decisions remain visible after being superseded.

### 30.7 Relationships（关系）

### 30.7.1 Mandatory Review Rules（强制审核规则）

1. Decision records a human-selected business treatment, option, risk acceptance, or direction; it cannot rewrite objective physical or historical facts.
2. Decision identifies options considered, chosen result, reason, actor, authority, scope, source evidence, affected versions, and time.
3. An AI recommendation, meeting note, or unresolved suggestion is not a Decision.
4. Decisions may establish accepted assumptions or business handling, but those must remain labeled as assumptions or decisions rather than facts.
5. Superseding or revoking a Decision preserves the earlier record and explains downstream impact.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Primary scope for most decisions. |
| Approval（审核批准） | Approval is a structured decision subtype. |
| Change Request（变更请求） | May be created because of or resolved by a Decision. |
| Commitment（交付承诺） | Commitment changes require Decisions. |
| Package / Design / Visualization（资料包 / 设计 / 效果图） | May be affected targets. |

### 30.8 AI Responsibilities（AI职责）

AI may summarize options, risks, history, and likely impact. AI must not decide, accept risk, or hide dissenting evidence.

### 30.9 MVP Scope（MVP范围）

The MVP includes recording key decisions for package exceptions, design selection, material review, deadline changes, and visualization approval.

### 30.10 Future Evolution（未来演进）

Later phases may add decision templates, risk scoring, impact simulation, customer decision logs, and decision analytics.

### 30.11 Examples（示例）

Valid: `接受缺少侧面角度照片的非阻断例外`, `决定设计版本V3作为效果图输入`.

Not a Decision: an AI recommendation, a todo item, or a raw meeting transcript.

### 30.12 BO-027 Review Checklist（BO-027审核清单）

- [x] Human choice, scope, reason, and affected versions are explicit;
- [x] AI suggestion is separated;
- [x] Superseded decisions remain historical truth.

---

## 31. Business Object 028 – Change Request（业务对象028：变更请求）

### 31.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Change Request` |
| Canonical Chinese Name（标准中文名） | 变更请求 |
| Entry ID（词条编号） | `BO-028` |
| Domain（所属领域） | Change Domain（变更领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 修改请求、变更单 |
| Prohibited Ambiguous Terms（禁止混用） | 评论、设计版本、纠错、任务、客户反馈 |

### 31.2 Definition（定义）

A Change Request is a tracked request to alter scope, requirement, content, design, material, commitment, package, or downstream work after an existing baseline or expectation exists.

Change Request（变更请求）是在已有基线或预期之后，对范围、需求、内容、设计、材料、承诺、资料包或下游工作提出修改的受跟踪请求。

### 31.3 Purpose（目的）

Change Request exists to keep requested changes from being lost in chat, to assess impact, and to prevent silent modification of frozen or confirmed work.

### 31.4 Creation Rule（创建规则）

Creation requires requester, source, requested change, affected objects or versions, reason, urgency, status, and initial impact category. AI may draft from feedback but human workflow owns official handling.

### 31.5 Lifecycle（生命周期）

```text
Submitted（已提交） → Triaged（已分拣） → Approved（已批准） / Rejected（已拒绝） / Deferred（已延后）
Approved → Implemented（已实施） → Closed（已关闭）
```

### 31.6 Business Rules（业务规则）

1. Customer feedback becomes Change Request when it asks to alter an existing baseline.
2. Change Request must identify affected versions and commitments.
3. Approved change does not rewrite Frozen content; it creates successor versions or new work.
4. Impact on deadline, cost, material, approval, and downstream tasks must be visible.
5. Rejected and deferred requests remain historical records.
6. Emergency correction still requires audit and affected-version traceability.

### 31.7 Relationships（关系）

### 31.7.1 Mandatory Review Rules（强制审核规则）

1. Change Request is tied to an existing baseline, expectation, commitment, or approved decision.
2. It identifies requester, requested change, reason, affected versions, impact on scope/time/cost/materials, urgency, and authority.
3. Approval of a Change Request authorizes implementation planning; it does not itself rewrite a Frozen version.
4. Implementation creates successor versions or explicit new records and preserves before/after lineage.
5. Rejected, deferred, cancelled, and implemented requests remain auditable.
6. AI may detect and summarize a request but cannot approve, reject, implement, or hide impact.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Owns project-level changes. |
| Package Version / Design Version（资料包版本 / 设计版本） | Common affected baselines. |
| Commitment（交付承诺） | May be changed or placed at risk. |
| Decision / Approval（决策 / 审核批准） | Resolves and authorizes change. |
| Digital Asset（数字资产） | May receive new versions because of change. |

### 31.8 AI Responsibilities（AI职责）

AI may detect possible change requests from messages, summarize impact, compare versions, and draft implementation checklists. AI must not approve, reject, implement, or hide change impact.

### 31.9 MVP Scope（MVP范围）

The MVP includes simple change tracking for post-freeze corrections, customer design feedback, scope changes, and commitment impact notes.

### 31.10 Future Evolution（未来演进）

Later phases may add formal commercial change orders, cost impact, customer portal workflows, and production change control.

### 31.11 Examples（示例）

Valid: `客户要求把标题文字从A改为B`, `现场尺寸纠错导致勘查包需出V2`.

Not a Change Request: initial unknown requirement, casual praise, or a new draft before any baseline exists.

### 31.12 BO-028 Review Checklist（BO-028审核清单）

- [x] Change is tied to existing baseline or expectation;
- [x] Impact and affected versions are explicit;
- [x] Frozen content is not rewritten.

---

## 32. Business Object 029 – Commitment（业务对象029：交付承诺）

### 32.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Commitment` |
| Canonical Chinese Name（标准中文名） | 交付承诺 |
| Entry ID（词条编号） | `BO-029` |
| Domain（所属领域） | Project Domain（项目领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Accepted |
| Accepted Date（接受日期） | 2026-07-12 |
| Accepted By（接受人） | Product Owner（产品负责人） |
| Allowed Display Alias（允许显示别名） | 承诺事项、客户承诺 |
| Prohibited Ambiguous Terms（禁止混用） | 计划、目标、愿望、任务截止时间、提醒 |

### 32.2 Definition（定义）

A Commitment is an explicit promise or obligation made to or received from a customer, partner, or internal responsible party that affects delivery expectations.

Commitment（交付承诺）是向客户、合作方或内部责任方作出或收到的明确承诺或义务，会影响交付预期。

### 32.3 Purpose（目的）

Commitment exists to protect trust, schedule work by promised obligations, and make deadline, scope, review, material, and delivery expectations visible and traceable.

### 32.4 Creation Rule（创建规则）

Creation requires commitment type, promised party, responsible party, content, due date or condition when applicable, source evidence, authority, status, and Project scope.

### 32.5 Lifecycle（生命周期）

```text
Proposed（建议） → Active（有效） → Fulfilled（已履行） / Breached（已违背） / Cancelled（已取消） / Superseded（已被替代）
```

### 32.6 Business Rules（业务规则）

1. Commitment is stronger than a plan or wish.
2. Commitment must identify who promised what to whom and by when or under what condition.
3. Confirmed commitments must not be silently overwritten.
4. Changing a commitment requires Decision and history.
5. Work prioritization must protect valid commitments, not only project value.
6. AI reminders do not create commitments.
7. Fulfillment or breach requires evidence.

### 32.7 Relationships（关系）

### 32.7.1 Mandatory Review Rules（强制审核规则）

1. Commitment records who promised what to whom, by when or under which condition, with source evidence and authority.
2. A plan, hope, estimate, reminder, or AI suggestion is not a Commitment.
3. Confirmed Commitments are historical facts and cannot be silently overwritten.
4. Date, scope, deliverable, review, material, and access commitments may have different responsible parties and evidence.
5. Fulfilled, Breached, Cancelled, and Superseded outcomes require evidence or an explicit decision.
6. Changing a Commitment requires history, impact review, and human confirmation.
| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Main operating scope. |
| Stakeholder（项目相关方） | Promise maker, recipient, or responsible party. |
| Decision（决策） | Creates, changes, cancels, or accepts risk. |
| Change Request（变更请求） | May affect commitment. |
| Package / Design / Visualization（资料包 / 设计 / 效果图） | May be required deliverables. |

### 32.8 AI Responsibilities（AI职责）

AI may extract possible commitments, warn about deadline risk, summarize obligations, and suggest follow-up. AI must not create, change, cancel, or mark commitments fulfilled without human confirmation.

### 32.9 MVP Scope（MVP范围）

The MVP includes promised deadlines, review dates, handoff obligations, required deliverables, source evidence, risk flags, and history for changes.

### 32.10 Future Evolution（未来演进）

Later phases may add SLA tracking, escalation, calendar integration, production commitment management, and partner commitments.

### 32.11 Examples（示例）

Valid: `承诺7月20日前提交第一版平面方案`, `客户承诺7月15日前提供Logo源文件`.

Not a Commitment: `希望这周做完`, a personal reminder, or an AI-suggested schedule.

### 32.12 BO-029 Review Checklist（BO-029审核清单）

- [x] Commitment is distinct from plan and task deadline;
- [x] Actor, recipient, content, source, and due condition are explicit;
- [x] Changes are versioned through decisions/history.

---

## 33. Business Object 030 – Order（业务对象030：业务单据）

### 33.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Order` |
| Canonical Chinese Name（标准中文名） | 业务单据 |
| Entry ID（词条编号） | `BO-030` |
| Domain（所属领域） | Commercial Domain（商务领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 单据、订单（仅在具体类型明确时） |
| Prohibited Ambiguous Terms（禁止混用） | 项目、报价单、生产单、采购单、安装单 |

### 33.2 Definition（定义）

Order is a generic later-phase business-document family for commercial, production, procurement, or delivery records created under a Project. It is not a synonym for Project.

Order（业务单据）是后续阶段用于统称商务、生产、采购或交付类记录的单据家族，必须隶属于或关联到 Project（项目），不能与项目混用。

### 33.3 Purpose（目的）

Order exists to reserve a clear boundary for later commercial and execution documents without distorting the current Project model.

### 33.4 Creation Rule（创建规则）

An Order must have a concrete type before implementation, such as Quotation, Production Order, Procurement Order, or Installation Work Order. Generic Order records are not created in the MVP.

### 33.5 Lifecycle（生命周期）

Concrete Order types define their own lifecycle. A generic placeholder lifecycle is:

```text
Draft（草稿） → Submitted（已提交） → Accepted（已接受） / Rejected（已拒绝） → Closed（已关闭）
```

### 33.6 Business Rules（业务规则）

1. Project and Order are separate concepts.
2. A Project may later contain many Orders of different types.
3. One Order must have an explicit type, purpose, scope, owner, state, and source Project.
4. Order status must not drive Project lifecycle automatically without an explicit Decision.
5. MVP must not implement a generic Order system before concrete workflows are accepted.

### 33.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Owns or contextualizes Orders. |
| Quotation（报价单） | A concrete commercial Order type. |
| Production Order（生产单） | A concrete production Order type. |
| Installation Work Order（安装派工单） | A concrete delivery Order type. |

### 33.8 AI Responsibilities（AI职责）

AI may classify possible document types and summarize known order-like information. AI must not create official Orders, treat chat requests as accepted Orders, or merge Order and Project meaning.

### 33.9 MVP Scope（MVP范围）

The MVP excludes Order implementation. It may only preserve source materials that later become Orders as Digital Assets or Project notes.

### 33.10 Future Evolution（未来演进）

Later phases may define concrete Order subtypes, approval workflows, numbering rules, commercial impact, and partner exchange.

### 33.11 Examples（示例）

Valid later examples: customer purchase order, factory production order, installation work order.

Not an Order: the Project itself, a design version, a package, or a casual task.

### 33.12 BO-030 Review Checklist（BO-030审核清单）

- [ ] Order is not Project;
- [ ] Concrete type is required before implementation;
- [ ] MVP exclusion is explicit.

---

## 34. Business Object 031 – Quotation（业务对象031：报价单）

### 34.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Quotation` |
| Canonical Chinese Name（标准中文名） | 报价单 |
| Entry ID（词条编号） | `BO-031` |
| Domain（所属领域） | Commercial Domain（商务领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 报价、报价版本 |
| Prohibited Ambiguous Terms（禁止混用） | 项目、预算、估价、物料清单、合同、生产单 |

### 34.2 Definition（定义）

A Quotation is a later-phase commercial offer document that states proposed price, scope, assumptions, validity, and terms for a Project or part of a Project.

Quotation（报价单）是后续阶段的商务报价文件，用于说明项目或项目部分范围的价格、范围、假设、有效期和条款。

### 34.3 Purpose（目的）

Quotation exists to communicate price and commercial scope while preserving which design, material, quantity, and assumptions the price is based on.

### 34.4 Creation Rule（创建规则）

Quotation creation requires Project, quotation scope, line basis, responsible person, version, validity period, currency, tax treatment when applicable, and source versions. It is outside MVP implementation.

### 34.5 Lifecycle（生命周期）

```text
Draft（草稿） → Submitted（已提交） → Accepted（已接受） / Rejected（已拒绝） / Expired（已过期） → Superseded（已被替代）
```

### 34.6 Business Rules（业务规则）

1. Quotation is not the Project.
2. Quotation must identify source assumptions and versions.
3. Price changes create new versions or successor quotations.
4. Accepted quotation does not automatically approve production.
5. MVP may store quotation files as Digital Assets but does not calculate official quotation.

### 34.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Provides commercial context. |
| Design Version / Material Assignment（设计版本 / 材料指派） | May provide price basis. |
| BOM（物料清单） | May later provide quantity basis. |
| Decision / Approval（决策 / 审核批准） | Approves release or acceptance. |

### 34.8 AI Responsibilities（AI职责）

AI may draft non-official estimates, identify missing pricing assumptions, and compare quotation versions. AI must not issue official quotation, approve price, or hide assumptions.

### 34.9 MVP Scope（MVP范围）

The MVP excludes official quotation generation. Quotation-related files may be archived as assets.

### 34.10 Future Evolution（未来演进）

Later phases may add quotation templates, line items, pricing rules, approval, PDF output, and customer acceptance tracking.

### 34.11 Examples（示例）

Valid later example: `大厅文化墙报价单V2`.

Not a Quotation: customer budget direction, a material note, or a design brief.

### 34.12 BO-031 Review Checklist（BO-031审核清单）

- [ ] Quotation is commercial offer, not Project;
- [ ] Source assumptions and versions are required;
- [ ] MVP exclusion is explicit.

---

## 35. Business Object 032 – BOM（业务对象032：物料清单）

### 35.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `BOM` |
| Canonical Chinese Name（标准中文名） | 物料清单 |
| Entry ID（词条编号） | `BO-032` |
| Domain（所属领域） | Production Domain（生产领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 材料清单、用料清单 |
| Prohibited Ambiguous Terms（禁止混用） | 材料定义、材料指派、报价单、生产单、设计区域 |

### 35.2 Definition（定义）

A BOM is a later-phase structured list of production materials, quantities, specifications, processes, and source basis required to fabricate a defined delivery scope.

BOM（物料清单）是后续阶段用于生产制作的结构化清单，列出明确交付范围所需的材料、数量、规格、工艺和来源依据。

### 35.3 Purpose（目的）

BOM exists to convert approved design and material decisions into production-planning input without confusing visual material assignment with purchasable or manufacturable items.

### 35.4 Creation Rule（创建规则）

BOM requires approved design scope, material/process decisions, dimensions or quantities, author, version, and review state. It is outside MVP implementation.

### 35.5 Lifecycle（生命周期）

```text
Draft（草稿） → Reviewed（已复核） → Approved（已批准） → Released（已下发） → Superseded（已被替代）
```

### 35.6 Business Rules（业务规则）

1. BOM is not Material Definition or Material Assignment.
2. BOM must reference design and material decision versions.
3. Quantity or specification changes create new versions.
4. BOM release does not equal factory acceptance.
5. MVP must not require BOM to generate visual proposal outputs.

### 35.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Design Version（设计版本） | Provides production design basis. |
| Material Assignment（材料指派） | Provides material intent, not full BOM. |
| Quotation（报价单） | May use BOM for pricing. |
| Production Order（生产单） | May consume approved BOM. |

### 35.8 AI Responsibilities（AI职责）

AI may draft preliminary material lists and identify missing specs. AI must not approve production BOM or release it to factories.

### 35.9 MVP Scope（MVP范围）

The MVP excludes BOM generation and production release.

### 35.10 Future Evolution（未来演进）

Later phases may add BOM templates, quantity calculation, waste factors, substitution, approval, and factory handoff.

### 35.11 Examples（示例）

Valid later example: `大厅文化墙生产物料清单V1`.

Not a BOM: material swatch, visual material tag, or quotation total.

### 35.12 BO-032 Review Checklist（BO-032审核清单）

- [ ] BOM is production list, not visual material assignment;
- [ ] Version basis is required;
- [ ] MVP exclusion is explicit.

---

## 36. Business Object 033 – Production Order（业务对象033：生产单）

### 36.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Production Order` |
| Canonical Chinese Name（标准中文名） | 生产单 |
| Entry ID（词条编号） | `BO-033` |
| Domain（所属领域） | Production Domain（生产领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 制作单、工厂下单 |
| Prohibited Ambiguous Terms（禁止混用） | 项目、报价单、BOM、采购单、安装单 |

### 36.2 Definition（定义）

A Production Order is a later-phase authorized instruction to produce defined items based on approved design, material, quantity, and production specifications.

Production Order（生产单）是后续阶段基于已批准设计、材料、数量和生产规格发出的制作指令。

### 36.3 Purpose（目的）

Production Order exists to control when approved proposal/design information becomes production execution and to prevent AI or draft outputs from causing real fabrication.

### 36.4 Creation Rule（创建规则）

Creation requires approved production basis, responsible issuer, target producer or internal team, item scope, required files, deadlines, quality requirements, and approval state. It is outside MVP implementation.

### 36.5 Lifecycle（生命周期）

```text
Draft（草稿） → Released（已下发） → Accepted（已接单） → In Production（生产中） → Completed（已完成） → Closed（已关闭）
```

Cancelled, Paused, or Reworked states may be added later.

### 36.6 Business Rules（业务规则）

1. Production Order cannot be created from unapproved design or visualization.
2. Production release requires human authority.
3. Production Order must identify exact source versions.
4. Change after release requires change control.
5. MVP excludes production release and factory execution.

### 36.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Provides delivery context. |
| Design Version / BOM（设计版本 / 物料清单） | Provides production basis. |
| Factory（生产工厂） | May receive or execute the order. |
| Change Request（变更请求） | Controls changes after release. |

### 36.8 AI Responsibilities（AI职责）

AI may check readiness and summarize risks. AI must not release, accept, cancel, or modify production orders.

### 36.9 MVP Scope（MVP范围）

The MVP excludes Production Order implementation.

### 36.10 Future Evolution（未来演进）

Later phases may add factory dispatch, acceptance, production tracking, rework, quality inspection, and delivery readiness.

### 36.11 Examples（示例）

Valid later example: `文化墙亚克力字制作单`.

Not a Production Order: approved visualization, BOM draft, or quotation.

### 36.12 BO-033 Review Checklist（BO-033审核清单）

- [ ] Production Order is execution instruction;
- [ ] Exact approved production basis is required;
- [ ] AI and MVP boundaries are explicit.

---

## 37. Business Object 034 – Factory（业务对象034：生产工厂）

### 37.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Factory` |
| Canonical Chinese Name（标准中文名） | 生产工厂 |
| Entry ID（词条编号） | `BO-034` |
| Domain（所属领域） | Factory Domain（工厂领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 供应工厂、制作方 |
| Prohibited Ambiguous Terms（禁止混用） | 客户组织、安装队、联系人、生产单、供应商报价 |

### 37.2 Definition（定义）

A Factory is a later-phase external or internal production party capable of fabricating specified items, with capabilities, contacts, quality history, and collaboration records.

Factory（生产工厂）是后续阶段承担生产制作能力的内部或外部参与方，包含能力、联系人、质量历史和协作记录。

### 37.3 Purpose（目的）

Factory exists to support future production collaboration while keeping customer organizations, contacts, and production orders distinct.

### 37.4 Creation Rule（创建规则）

Factory records require name, capability scope, contact context, status, source, owner, and access rules. It is outside MVP implementation except as simple notes or assets if needed.

### 37.5 Lifecycle（生命周期）

```text
Candidate（候选） → Active（有效） → Suspended（已暂停） → Archived（已归档）
```

### 37.6 Business Rules（业务规则）

1. Factory is not Customer Organization unless it also has a separate customer role.
2. Factory contacts are Stakeholders or contact identities, not the Factory itself.
3. Factory capability and quality records require source and time.
4. Factory selection and order release require human decision.
5. MVP excludes factory bidding and collaboration.

### 37.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Production Order（生产单） | May be assigned to or accepted by Factory. |
| Stakeholder（项目相关方） | Factory contacts may participate. |
| Digital Asset（数字资产） | May include samples, quotes, and capability files. |
| Decision（决策） | Selects factory or handles quality issues. |

### 37.8 AI Responsibilities（AI职责）

AI may summarize capability and past quality where authorized. AI must not select factories, send orders, or expose customer files without permission.

### 37.9 MVP Scope（MVP范围）

The MVP excludes Factory management.

### 37.10 Future Evolution（未来演进）

Later phases may add factory profiles, price comparison, inquiry, order tracking, quality records, and partner portal.

### 37.11 Examples（示例）

Valid later example: `某广告制作工厂`.

Not a Factory: customer reviewer, installation team, or one production order.

### 37.12 BO-034 Review Checklist（BO-034审核清单）

- [ ] Factory is production party, not order or contact;
- [ ] Customer and factory roles are separated;
- [ ] MVP exclusion is explicit.

---

## 38. Business Object 035 – Installation Work Order（业务对象035：安装派工单）

### 38.1 Entry Metadata（词条元数据）

| Item | Value |
|---|---|
| Canonical English Name（标准英文名） | `Installation Work Order` |
| Canonical Chinese Name（标准中文名） | 安装派工单 |
| Entry ID（词条编号） | `BO-035` |
| Domain（所属领域） | Installation Domain（安装领域） |
| Entry Version（词条版本） | 1.0 |
| Entry Status（词条状态） | Draft |
| Delivery Phase（交付阶段） | Later Phase（后续阶段） |
| Allowed Display Alias（允许显示别名） | 安装单、派工单 |
| Prohibited Ambiguous Terms（禁止混用） | 项目、生产单、验收单、现场勘查、任务 |

### 38.2 Definition（定义）

An Installation Work Order is a later-phase authorized instruction for an installation team to install defined produced items at specific Locations and Carriers under stated conditions.

Installation Work Order（安装派工单）是后续阶段面向安装团队的授权执行指令，用于在指定位置和载体安装明确制作物。

### 38.3 Purpose（目的）

Installation Work Order exists to connect production completion, site readiness, installation responsibility, acceptance, and after-sales traceability.

### 38.4 Creation Rule（创建规则）

Creation requires Project, installation scope, Locations, Carriers, items, schedule, team, safety/site constraints, source versions, and responsible issuer. It is outside MVP implementation.

### 38.5 Lifecycle（生命周期）

```text
Draft（草稿） → Dispatched（已派工） → On Site（到场） → Completed（已完成） → Accepted（已验收） → Closed（已关闭）
```

### 38.6 Business Rules（业务规则）

1. Installation Work Order is not Survey Activity.
2. It must reference exact production/design basis and site scope.
3. Dispatch requires human authority and site readiness.
4. Completion and acceptance are separate records.
5. MVP excludes installation dispatch and acceptance workflows.

### 38.7 Relationships（关系）

| Related Concept（关联概念） | Relationship（关系） |
|---|---|
| Project（项目） | Provides delivery context. |
| Location / Carrier（位置 / 载体） | Defines installation target. |
| Production Order（生产单） | Supplies produced items. |
| Stakeholder（项目相关方） | Installation team and customer receiver. |
| Decision / Approval（决策 / 审核批准） | Handles dispatch, acceptance, and exceptions. |

### 38.8 AI Responsibilities（AI职责）

AI may prepare checklists, surface missing site readiness information, and summarize risks. AI must not dispatch installers, mark completion, or accept delivery.

### 38.9 MVP Scope（MVP范围）

The MVP excludes Installation Work Order implementation.

### 38.10 Future Evolution（未来演进）

Later phases may add mobile installation checklists, photo evidence, acceptance forms, rework, after-sales, and warranty linkage.

### 38.11 Examples（示例）

Valid later example: `7月25日一楼大厅文化墙安装派工单`.

Not an Installation Work Order: a site survey visit, production order, or customer proposal.

### 38.12 BO-035 Review Checklist（BO-035审核清单）

- [ ] Installation Work Order is separated from survey and production;
- [ ] Dispatch, completion, and acceptance are separated;
- [ ] MVP exclusion is explicit.

---

## 39. Supporting Terms Register（支撑术语登记）

The following supporting concepts are registered because later business objects use them. They are not yet Accepted primary business objects; their detailed entries will be completed before Domain Model and API Contract work.

| Canonical English Name | 标准中文名 | Working Definition（工作定义） | Status |
|---|---|---|---|
| Observation | 观察记录 | A time-specific statement of a condition, fact, or customer statement gathered from an authorized source. | Planned |
| Measurement | 测量记录 | A value with target, unit, precision, method, source, recorder, and time. | Planned |
| Requirement | 需求 | A desired outcome, content, constraint, or acceptance condition with source and confirmation state. | Planned |
| Constraint | 约束 | A physical, technical, budget, schedule, safety, access, or policy limitation affecting work. | Planned |
| Person / Contact Identity | 人员 / 联系人身份 | An identity record for a person independent of a role relationship or user account. | Planned |
| User Account | 用户账号 | Authentication credentials and account status for accessing PIOS. | Planned |
| Package Type | 资料包类型 | A schema and policy definition for a Package's purpose, required content, validation, approval, and consumer. | Planned |
| Manifest Item | 资料包清单项 | One explicitly included source reference, Asset Version, fact, decision, or derived item within a Package Version manifest. | Planned |
| Effective Version Decision | 生效版本决定 | An explicit human decision identifying which Frozen version is current for a defined scope. | Planned |
| Protected Content | 受保护内容 | Customer-confirmed content, geometry, relationship, or rule that automation must preserve. | Planned |
| Consistency Check | 一致性检查 | An automated or human comparison of required content, text, Logo, geometry, source, material, and output against a defined baseline. | Planned |
| Amendment | 修订记录 | An additive correction record explaining a change to a completed historical record without rewriting its original event. | Planned |
| Exception | 例外 | An explicitly accepted deviation, missing item, risk, or rule waiver with authority and scope. | Planned |
| Validation Result | 校验结果 | A versioned result showing which technical or business rules passed, failed, or were waived for a target. | Planned |

These terms must not be treated as informal synonyms. Their final definitions must preserve source, scope, version, authority, and historical truth rules.

---

## 40. Integrated Draft Review Status（整合草稿审查状态）

This document incorporates and reviews candidate material for BO-015 through BO-035. BO-001 through BO-029 are accepted business terms; later-phase and supporting terms remain explicitly non-frozen.

整合规则：

- BO-001 through BO-014 remain `Accepted` and were not redefined by the imported candidate draft;
- BO-015 through BO-029 are `Accepted` after the same boundary, lifecycle, authority, provenance, AI, MVP, and example review applied to earlier entries;
- BO-030 through BO-035 remain `Draft` and are explicitly `Later Phase`; they are not current MVP commitments;
- BO-036 through BO-049 are planned supporting terms required to remove ambiguity from later domain and data modeling;
- BO-030 through BO-035 draft text may guide later review but must not be used as Accepted implementation authority;
- Only the registry and entry metadata determine current entry status; the existence of a completed-looking section does not mean it is frozen.

Known cross-entry corrections already applied to integrated drafts include:

1. Design Package identity lifecycle is separated from Design Package Version lifecycle;
2. AI-derived translation cannot replace customer original wording;
3. Digital Asset ingestion, business lifecycle, review state, class, and access policy are separate dimensions;
4. MVP Material Assignment targets an exact Region, or an Element only when explicitly supported;
5. Visualization lifecycle is separated from output Asset class and Approval record;
6. Decision selects business treatment but cannot rewrite objective physical or historical facts;
7. Later Phase is recorded separately from Draft/Review/Accepted entry status.

---

## 41. Document Lifecycle（文档生命周期）

The document remains `Review` because BO-030 through BO-035 are later-phase drafts and BO-036 through BO-049 are planned supporting terms. BO-001 through BO-029 are individually accepted and their checklists are complete.

Accepted entries must not be silently redefined. Later changes require a new entry version, change reason, impact analysis, and document version update.
