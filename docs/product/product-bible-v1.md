# PIOS Product Bible V1

**中文名称：PIOS 产品圣经 V1**  
**Version（版本）：** 1.0.0  
**Status（状态）：** Accepted  
**Project Code Name（项目代号）：** PIOS  
**Document Type（文档类型）：** Product Bible（产品圣经）  
**Prepared Date（整理日期）：** 2026-07-11  
**Accepted Date（接受日期）：** 2026-07-11  
**Accepted By（接受人）：** Product Owner（产品负责人）  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted

---

## 1. Purpose and Authority（目的与效力）

This Product Bible defines why PIOS exists, whom it serves, what value it must deliver, what the MVP includes, what it excludes, and how product success is judged.

本文定义 PIOS 为什么存在、服务谁、必须创造什么价值、MVP 做什么与不做什么，以及如何判断产品是否成功。

It is the highest product-direction document for PIOS. It does not replace Architecture Baseline（架构基线）, Business Dictionary（业务词典）, Domain Model（领域模型）, or detailed feature specifications.

产品范围、目标用户和核心价值发生重大变化时，必须先修订本文件并留下决策记录，不能直接通过开发任务改变产品方向。

---

## 2. Product Definition（产品定义）

PIOS (Project Intelligence Operating System) is an AI-assisted project operating and delivery platform for small and micro businesses that deliver customized advertising, corporate culture spaces, exhibition displays, signage, and related physical visual environments.

PIOS（Project Intelligence Operating System，项目智能操作系统）是一套面向广告制作、企业文化空间、展览展示、标识导视及相关实体视觉交付小微企业的 AI 辅助项目操作与交付平台。

PIOS starts from two high-value problems:

1. Structuring field information and customer requirements so designers receive complete, traceable inputs.
2. Turning an approved flat design into a credible real-scene visualization while protecting text, logos, layout, and key elements.

PIOS 首先解决两个高价值问题：把现场信息和客户要求结构化交接给设计师；在严格保护文字、Logo、布局和关键元素的前提下，把客户确认的平面设计稿转化为可信的实景效果图。

PIOS is not merely a task tracker or an unconstrained AI image generator. It is a business delivery system that protects facts, versions, commitments, approvals, and reusable knowledge.

---

## 3. Product Background（产品背景）

### 3.1 Business Reality（真实业务现状）

The initial business commonly receives B2B work through tender participation, framework agreements, referrals, and direct customer invitations. A typical request begins with an unclear statement such as “we need a culture wall.”

客户往往只有主题或模糊意向，不清楚风格、材料、落地效果和预算。项目团队需要到现场查看位置、拍照、测量、确认旧墙拆除与恢复、收集文字图片资料，并不断帮助客户澄清需求。

After survey, information is handed to a graphic designer through photos, annotations, chat messages, and verbal explanation. The designer prepares multiple flat proposals, the customer reviews them through a multi-level B2B approval chain, and one version is selected and refined.

For larger projects, the approved flat design must then become a 3D or real-scene visualization, material plan, and quotation before production. Because the initial team lacks a dedicated 3D visualization designer, this step often depends on external freelancers and repeated communication.

### 3.2 Core Problems（核心问题）

1. **Requirement ambiguity（需求模糊）**: customers often know the theme but cannot express style, material, complexity, or budget expectations.
2. **Fragmented survey information（勘查信息分散）**: photos, dimensions, scope, obstacles, customer content, and verbal decisions are easily separated or omitted.
3. **Designer handoff loss（设计交接损耗）**: designers repeatedly ask for missing context, increasing delay and rework.
4. **Visualization dependency（效果图能力依赖外部）**: external 3D designers add cost, waiting time, and communication transfer.
5. **AI fidelity failure（AI一致性失败）**: ordinary generative tools may change text, move layout, omit elements, or render unstable materials.
6. **Version confusion（版本混乱）**: files shared through chat lack a reliable current version, approval state, and history.
7. **Material and budget misunderstanding（材质与预算理解偏差）**: customers cannot easily understand how material choices affect appearance and cost.
8. **Knowledge loss（经验无法沉淀）**: source files and historical cases exist in NAS or personal folders but are difficult to retrieve and reuse.
9. **Process dependence on individuals（流程依赖个人）**: progress and commitments rely on someone remembering and following up manually.
10. **Source-file compatibility（源文件兼容问题）**: CDR/AI versions differ across factories and repeatedly require manual conversion and confirmation.

---

## 4. Vision, Mission, and Promise（愿景、使命与承诺）

### 4.1 Product Vision（产品愿景）

> Enable one person or a small team to complete professional, trustworthy, and increasingly end-to-end project delivery while turning every project into reusable organizational knowledge.

让一个人或一个小团队也能完成专业、可信并逐步端到端的项目交付，同时让每个项目沉淀为可复用的组织知识。

### 4.2 Product Mission（产品使命）

PIOS standardizes fragmented project experience, protects customer-confirmed facts, reduces communication loss, lowers dependence on scarce specialist roles, and gives small teams enterprise-level delivery discipline.

### 4.3 Product Promise（产品承诺）

PIOS must help users achieve:

- Fewer missing survey facts;
- Fewer repeated clarification questions;
- Fewer wrong-file and wrong-version errors;
- Faster and less expensive proposal visualization;
- More credible communication of materials and final appearance;
- Traceable human decisions and customer confirmations;
- Searchable, reusable project knowledge.

PIOS cannot promise that AI is always correct or that every source-file format can be fully parsed. It must instead make uncertainty visible and preserve a human fallback path.

---

## 5. Target Users and Market Sequence（目标用户与市场顺序）

### 5.1 Initial Customer（首期客户）

The first customer is the user's own internal business team. PIOS must be proven through real internal projects before public SaaS expansion.

首期不是立即做公开SaaS，而是先服务用户自己的内部团队，用真实文化墙和空间视觉项目验证系统是否减少遗漏、返工、外包成本和提案时间。

### 5.2 Primary Users（主要用户）

1. **Business Owner / Project Lead（企业负责人 / 项目负责人）**  
   Creates projects, protects customer commitments, coordinates survey and design, approves key transitions, and reviews delivery risk.

2. **Business / Customer Coordinator（商务 / 客户对接人）**  
   Records customer organization, contacts, theme, content, location, budget direction, deadline, feedback, and approval progress.

3. **Graphic Designer（平面设计师）**  
   Receives structured inputs, produces and versions flat designs, protects approved content, assigns materials, and initiates visualization.

4. **Survey Operator（现场勘查人员）**  
   Captures locations, carriers, photos, measurements, obstacles, existing conditions, scope, and customer requirements on site.

### 5.3 Later Users（后续用户）

- Small advertising and production shops（小型广告制作门店）;
- Graphic and spatial design studios（平面与空间设计工作室）;
- Freelance designers and solo practitioners（自由设计师和个体从业者）;
- Installation teams（安装团队）;
- Production factories（生产工厂）;
- Customer reviewers and approvers（客户审核人）.

These later users influence architecture boundaries but do not automatically enter the first MVP.

---

## 6. Jobs to Be Done（用户核心任务）

### 6.1 Project Lead Job（项目负责人任务）

When a customer presents an unclear request, help me turn it into a complete, confirmable project record so the team can work without relying on my memory or repeated oral explanation.

### 6.2 Survey Job（现场勘查任务）

When I am on site, help me capture all required photos, dimensions, scope, obstacles, removal needs, customer content, and open questions, even under weak network conditions.

### 6.3 Designer Job（设计师任务）

When I start design, give me one complete and frozen input package so I know exactly what is confirmed, what is uncertain, which assets are current, and what deadline has been promised.

### 6.4 Visualization Job（效果图任务）

When a flat design is approved, help me present it credibly on the real site without changing its text, logo, layout, proportions, or key elements.

### 6.5 Approval Job（审核确认任务）

When internal staff or customer leaders review a proposal, show the correct version, collect clear feedback and decisions, and preserve the approval chain.

### 6.6 Knowledge-Reuse Job（知识复用任务）

When a new project resembles an old one, help me find relevant cases, materials, decisions, risks, and delivery experience without searching scattered NAS folders manually.

---

## 7. Canonical Business Journey（标准业务旅程）

The long-term business journey is:

```text
Business Intent（业务意向）
→ Requirement Clarification（需求澄清）
→ Field Survey（现场勘查）
→ Design Handoff（设计交接）
→ Flat Design and Review（平面设计与审核）
→ Approved Design（平面定稿）
→ Real-scene Visualization（实景效果图）
→ Material and Quotation Planning（材料与报价规划）
→ Production（生产制作）
→ Installation and Acceptance（安装验收）
→ After-sales and Knowledge Capture（售后与知识沉淀）
```

The MVP intentionally implements only the earliest validated portion of this journey.

---

## 8. MVP Definition（MVP定义）

### 8.1 MVP Goal（MVP目标）

The MVP must prove that PIOS can protect and transfer project truth from field survey to design, and can produce a useful real-scene proposal visualization from an approved flat design without violating fidelity constraints.

### 8.2 MVP Loop A: Survey to Designer Handoff（MVP链路A：勘查到设计交接）

```text
Create Customer Workspace（创建客户工作空间）
→ Create Project（创建项目）
→ Create Location and Carrier（建立位置与载体）
→ Capture Visits, Photos, Dimensions, Scope, and Requirements（采集现场事实）
→ Prepare Survey Package（形成勘查包）
→ Human Review and Freeze（人工审核并冻结）
→ Generate Design Package and AI Design Brief（生成设计任务包和AI设计简报）
→ Designer Readiness Confirmation（设计师确认可开始）
```

Required outcomes:

- One authoritative project record;
- Complete required survey inputs or explicit missing-information warnings;
- Frozen, immutable handoff version;
- Traceable source assets and decisions;
- Designer can start with fewer clarification questions.

### 8.3 MVP Loop B: Approved Flat Design to Visualization（MVP链路B：平面定稿到效果图）

```text
Upload Site Photo（上传现场照片）
→ Confirm Carrier and Perspective（确认载体与透视）
→ Upload Approved Flat Design Preview（上传平面定稿预览图）
→ Protect Text, Logo, Layout, and Key Elements（保护关键内容）
→ Assign Materials to Regions（区域材质标注）
→ Generate Controlled Preview（生成受控预览）
→ Automated Consistency Checks（自动一致性检查）
→ Human Review（人工审核）
→ Approved Proposal Visualization（正式提案效果图）
```

Required outcomes:

- Approved content remains unchanged;
- Material appearance is stable enough for proposal communication;
- Output is traceable to exact input and configuration versions;
- Failed or uncertain output cannot become an official proposal silently;
- A human can correct or continue when AI fails.

### 8.4 Supported Inputs in MVP（MVP支持输入）

- PNG/JPG flat-design preview;
- Site photos, normally 2–3 angles for a single carrier;
- Wall or carrier dimensions and perspective calibration information;
- Region-level material and process annotations;
- Customer-provided text, image, logo, and reference assets;
- CDR/AI source files as optional archival assets without guaranteed object parsing.

### 8.5 MVP Outputs（MVP输出）

- Frozen Survey Package（冻结勘查包）;
- Design Package（设计任务包）;
- Human-reviewed AI Design Brief（人工复核的AI设计简报）;
- Draft and approved real-scene visualization assets（草稿及正式实景效果图）;
- Traceable version, approval, decision, and asset history（可追溯记录）.

---

## 9. MVP Non-Goals（MVP非目标）

The first MVP does not include:

- Full-space 3D reconstruction or free roaming;
- Online CAD or vector design editor;
- Guaranteed parsing or down-version export for every CDR/AI format;
- Automatic generation of complete graphic designs without a designer;
- Fully automatic quotation, BOM, construction drawings, or production release;
- Factory bidding, price comparison, logistics, and installation dispatch;
- Complete customer self-service portal;
- Public multi-tenant SaaS, subscription, and billing;
- Autonomous AI approval or business decision-making;
- Unreviewed AI output released as an official customer deliverable.

These capabilities may appear in later phases only after the MVP proves core value.

---

## 10. Product Principles（产品原则）

1. **Approved design is protected truth（客户确认设计是受保护事实）**  
   Text, logos, layout, proportions, and key elements must not be changed silently.

2. **AI assists, humans decide（AI辅助，人类决策）**  
   AI outputs are proposals until an authorized person confirms them.

3. **Truth before speed（事实优先于速度）**  
   Faster automation is not success if it introduces wrong facts or wrong versions.

4. **Version before modification（修改之前先版本化）**  
   Frozen and approved records are never overwritten in place.

5. **Formal flow uses frozen inputs（正式流转使用冻结输入）**  
   Downstream work must know exactly which upstream version it used.

6. **Physical reality and design representation are separate（物理现实与设计表达分离）**  
   Site facts remain stable when a design changes.

7. **Commitment first（承诺优先）**  
   Work planning protects promised deadlines and customer trust.

8. **AI can fail; business continues（AI可失败，业务继续）**  
   Human fallback is part of every AI-assisted workflow.

9. **Internal proof before external scale（先内部验证，再对外扩张）**  
   Real project outcomes determine whether a capability advances.

10. **Business value before feature quantity（业务价值优先于功能数量）**  
    PIOS does not pursue a large feature list at the cost of reliability.

---

## 11. Product Capability Map（产品能力地图）

### 11.1 Phase 0–1 Core Capabilities（阶段0–1核心能力）

- Customer Workspace and Project（客户工作空间与项目）;
- Location, Carrier, and Survey（位置、载体与勘查）;
- Digital Asset and Version Management（数字资产与版本管理）;
- Survey Package Review and Freeze（勘查包审核与冻结）;
- Design Package and AI Design Brief（设计任务包与AI设计简报）;
- Approved Design Asset Management（平面定稿资产管理）;
- Perspective, Region, and Material Annotation（透视、区域与材质标注）;
- Controlled Visualization Generation（受控效果图生成）;
- Consistency Check and Human Approval（一致性检查与人工审核）;
- Decisions, Changes, Events, and Audit（决策、变更、事件与审计）.

### 11.2 Later Capabilities（后续能力）

- Requirement Assistant（需求助手）;
- Style and reference discovery（风格与案例选择）;
- Multi-round customer review and design confirmation（多轮审核与设计确认）;
- Material knowledge and substitution（材料知识与替代方案）;
- Quotation and BOM assistance（报价与物料清单辅助）;
- Proposal PDF and customer delivery package（提案PDF与交付包）;
- Production and factory collaboration（生产与工厂协同）;
- Installation, acceptance, and after-sales（安装、验收与售后）;
- Historical case retrieval and reuse（历史案例检索复用）;
- Customer-facing collaboration portal（客户协作门户）;
- External SaaS and ecosystem capabilities（对外SaaS与生态能力）.

Later capabilities must not be interpreted as current MVP commitments.

---

## 12. Success Definition（成功定义）

### 12.1 Product Success Dimensions（产品成功维度）

1. **Fidelity（一致性）**: approved text, logo, layout, proportions, and key elements remain correct.
2. **Material credibility（材质可信度）**: specified materials are rendered consistently enough for customer communication.
3. **Survey completeness（勘查完整度）**: required photos, dimensions, scope, constraints, and customer requirements are complete or explicitly flagged missing.
4. **Handoff quality（交接质量）**: designers need fewer repeated clarification questions before starting.
5. **Version reliability（版本可靠性）**: wrong-version use and accidental overwriting decrease.
6. **Proposal efficiency（提案效率）**: time and external cost required for a usable visualization decrease.
7. **Rework reduction（返工降低）**: rework caused by missing information, misunderstood requirements, and incorrect versions decreases.
8. **Traceability（可追溯性）**: important outputs and decisions can be traced to source versions and responsible people.
9. **Human fallback（人工降级能力）**: work can continue when AI or network-dependent functions fail.
10. **Knowledge reuse（知识复用）**: completed projects become searchable and reusable rather than remaining isolated files.

### 12.2 Measurement Rule（度量规则）

The internal Alpha must first establish real baselines from existing projects. Numeric targets must not be invented before baseline measurement.

首轮内部 Alpha 应记录真实项目的当前耗时、外包费用、补问次数、返工次数、生成成功率和审核问题。取得基线后，再在 Alpha Playbook（内部试点手册）中设定具体改进目标。

### 12.3 Minimum Evidence for MVP Validation（MVP验证最低证据）

MVP is not considered validated by a successful demo alone. It requires multiple real internal projects demonstrating:

- Survey information can be captured and frozen;
- A designer can work from the package;
- Approved design fidelity can be checked;
- At least one useful proposal visualization can pass human review;
- Failures and corrections remain traceable;
- Time, cost, clarification, and rework observations are recorded.

---

## 13. Product Roadmap（产品路线图）

### Phase 0: Documentation and Technical Validation（文档与技术验证）

- Accepted product, business, and architecture baselines;
- Project repository and development rules;
- Critical proof-of-concepts for upload, freeze, Design Brief, and visualization fidelity;
- Internal Alpha measurement design.

### Phase 1: Internal MVP（内部MVP）

- Survey-to-designer handoff loop;
- Approved-design-to-visualization loop;
- Internal real-project validation;
- Reliability and usability corrections.

### Phase 2: Design Confirmation and Proposal（设计确认与提案）

- Structured feedback and Change Request（变更请求）;
- Multi-level customer approval records;
- Formal design confirmation;
- Proposal PDF and case reuse;
- More mature visualization quality levels.

### Phase 3: Production and Installation Delivery（生产与安装交付）

- Material and process planning;
- Quotation and BOM assistance;
- Factory inquiry and production tracking;
- Installation package, acceptance, and after-sales;
- Project review and operational knowledge capture.

### Phase 4: External SaaS and Industry Network（对外SaaS与行业网络）

- Multi-tenant business product;
- Subscription and enterprise permissions;
- Factory and installation ecosystem;
- Broader knowledge and decision-assistance capabilities.

Progression between phases requires evidence and an explicit product decision. A roadmap item is not an automatic delivery promise.

---

## 14. Product Risks and Assumptions（产品风险与假设）

### 14.1 Critical Assumptions（关键假设）

- Internal users will adopt structured survey and freeze steps if they reduce later clarification and rework.
- PNG/JPG design previews are sufficient for the first visualization validation.
- A hybrid controlled-rendering approach can preserve approved content better than unconstrained generation.
- Material definitions and region annotations can improve visual stability.
- Real project volume is sufficient to establish baseline measurements and evaluate the MVP.

### 14.2 Critical Risks（关键风险）

- AI visualization may still fail strict fidelity requirements;
- Site photos may lack usable angle, lighting, resolution, or scale information;
- Structured capture may feel slower than chat-based habits during early adoption;
- Material appearance may differ across screens, lighting, suppliers, and physical batches;
- CDR/AI compatibility expectations may expand beyond MVP scope;
- Product scope may grow into quotation, factory, installation, and SaaS before core loops are proven;
- Sensitive customer files may create privacy and security obligations;
- A one-person development model may create prioritization and maintenance pressure.

### 14.3 Risk Response Principle（风险应对原则）

High-risk assumptions must be tested through small technical proofs and real internal projects before large implementation investment. A failed proof may change the technical route but must not weaken the protected-content and human-decision principles.

---

## 15. Product Decision Rules（产品决策规则）

When deciding whether to build or prioritize a capability, use this order:

1. Does it protect customer-confirmed truth and delivery commitments?
2. Does it improve one of the two MVP core loops?
3. Does it reduce missing information, clarification, rework, time, or external cost?
4. Can its value be measured in a real internal project?
5. Does it preserve human authority and traceability?
6. Can it be delivered as a small, testable, reversible step?
7. Is it required now, or is it a later-phase capability?

A feature that does not pass these questions should not enter the current development task merely because it is technically interesting.

---

## 16. Relationship to Other Documents（与其他文档的关系）

- **Architecture Baseline（架构基线）** defines mandatory system and technical constraints.
- **Business Dictionary（业务词典）** defines canonical business terms.
- **Canonical Workflow（标准业务流程）** defines detailed activities, states, actors, and exceptions.
- **Domain Model（领域模型）** defines entities, aggregates, ownership, and relationships.
- **AI Generation Specification（AI生成规范）** defines visualization inputs, controls, quality gates, and evaluation.
- **Material System Specification（材料系统规范）** defines materials, processes, parameters, and substitution.
- **Alpha Playbook（内部试点手册）** defines test projects, baseline collection, metrics, and acceptance evidence.
- **MASTER_PLAN（项目总计划）** tracks delivery progress; it does not redefine product truth.

If another document conflicts with this Accepted Product Bible or the Accepted Architecture Baseline, implementation must stop until the conflict is resolved through an explicit decision.

---

## 17. Document Lifecycle（文档生命周期）

```text
Draft（草稿） → Review（审核） → Accepted（已接受） → Deprecated / Archived（废弃 / 归档）
```

Only an `Accepted` Product Bible may serve as the authoritative product-direction basis for development.

---

## 18. Review Checklist（审核清单）

Acceptance checklist:

- [x] Product definition accurately describes PIOS;
- [x] Initial internal customer and later market sequence are correct;
- [x] Primary user roles are correct;
- [x] Core problems reflect the real business;
- [x] The two MVP loops are both required;
- [x] MVP inputs and outputs are correct;
- [x] MVP non-goals prevent premature scope expansion;
- [x] Protected-content fidelity is non-negotiable;
- [x] Success dimensions reflect real business improvement;
- [x] Numeric targets will be based on internal Alpha baselines rather than invented;
- [x] Roadmap phases are directional, not delivery promises;
- [x] Critical risks and assumptions are visible;
- [x] Product decision rules are acceptable;
- [x] The document is consistent with Architecture Baseline V1.1 Accepted.
