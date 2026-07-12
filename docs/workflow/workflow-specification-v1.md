# PIOS Workflow Specification V1

**中文名称：PIOS 工作流规范 V1**  
**Version（版本）：** 1.0.0  
**Status（状态）：** Review（审核中）  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted  
**Domain Reference（领域依据）：** PIOS Domain Model V1  
**Business Reference（业务依据）：** PIOS Business Dictionary V1.1

---

## 1. Purpose（目的）

This document defines the executable MVP workflow from customer intake through survey, package freeze, design handoff, visualization generation, consistency review, and human approval.

本文定义从客户接入、现场勘查、资料包冻结、设计交接、效果图生成、一致性检查到人工审核的 MVP 可执行流程。

## 2. Workflow Principles（工作流原则）

1. Only an authorized human may confirm, approve, freeze, or commit.
2. Every downstream step consumes an exact version.
3. A failed AI or technical step has a manual fallback.
4. No step silently mutates a frozen version.
5. Physical facts, customer-confirmed content, derived interpretation, and decisions remain distinguishable.
6. A workflow can pause safely when required information is missing.
7. Later-phase commercial, production, factory, and installation flows are excluded.

## 3. End-to-End MVP Flow（端到端 MVP 流程）

| Step | Workflow Stage（工作流阶段） | Entry Condition | Exit Record |
|---|---|---|---|
| 1 | Workspace Setup（工作空间建立） | customer context is known | Customer Workspace, Organization, Stakeholder |
| 2 | Project Intake（项目接入） | business scope is identified | Project and initial Commitment |
| 3 | Physical Scope（物理范围） | target place is known | Location and Carrier |
| 4 | Survey Capture（现场采集） | Survey Activity is opened | Visit, observations, measurements, assets |
| 5 | Survey Review（勘查复核） | visit data is complete enough | reviewed Package Version |
| 6 | Package Freeze（资料包冻结） | reviewer accepts readiness | Freeze pointing to exact version |
| 7 | Design Handoff（设计交接） | Frozen survey input exists | Design Package Version and Design Brief |
| 8 | Design Intake（设计接入） | designer accepts handoff | Design and Design Version |
| 9 | Visualization Setup（效果图准备） | design version and scene are ready | Material Assignments and Visualization |
| 10 | Generation（生成） | exact inputs are available | Visualization Run and output Asset Version |
| 11 | Consistency Review（一致性检查） | output exists | findings and comparison result |
| 12 | Human Approval（人工审核） | review result is available | Approval, Decision, selected output |

## 4. Stage Specifications（阶段规范）

### 4.1 Workspace and Project Intake

Required:

- Customer Workspace;
- Customer Organization or explicit individual customer context;
- Project name and purpose;
- project owner;
- target Location or pending-scope flag;
- known Stakeholders and authority.

The system may save an incomplete Project as Draft. It may not begin downstream work without an identified owner and scope.

### 4.2 Survey Capture

A Survey Activity records the purpose, target scope, recorder, planned time, and status.

Each Visit records:

- visit time and participants;
- Location and Carrier target;
- photos and other Digital Assets;
- measurements with units and method;
- obstacles, access conditions, and uncertainty;
- customer statements and requirements;
- follow-up questions.

A Visit is a historical record. Corrections are additions or new versions, not overwrites.

### 4.3 Survey Review

The reviewer checks:

- target Location and Carrier are unambiguous;
- required photos and measurements exist;
- source and timestamp are present;
- customer wording is preserved;
- missing or conflicting information is explicit;
- assumptions are labeled;
- non-blocking exceptions have an authority and scope.

The result is a Package Version in Review, not yet Frozen.

### 4.4 Package Freeze

Freeze is a human action that selects exactly one approved Package Version.

Preconditions:

- all blocking validation findings are resolved;
- unresolved exceptions are explicitly accepted;
- source versions are recorded;
- reviewer identity and time are present.

Effects:

- the selected Package Version becomes immutable;
- a Freeze record is appended;
- downstream consumers may reference this exact version;
- later corrections require a new Package Version and a new review.

### 4.5 Design Handoff

A Design Package is created from one or more Frozen upstream versions.

The generated Design Brief must label:

- source facts;
- customer original wording;
- derived interpretation;
- open questions;
- constraints;
- required outputs;
- AI-generated content.

AI may draft the Brief. A human reviewer accepts the handoff and confirms whether design can start.

### 4.6 Design Intake and Confirmation

A Design Version records the design solution, referenced input versions, protected content, and open decisions.

Design Confirmation records human confirmation of:

- selected Design Version;
- protected wording, Logo, layout, and elements;
- intended Carrier and Region scope;
- material and process assumptions;
- remaining change requests.

Confirmation does not rewrite survey facts and does not equal visualization Approval.

### 4.7 Visualization Setup and Generation

Before generation, the operator confirms:

- exact Design Version;
- exact scene/photo Asset Versions;
- exact Material Definition versions;
- Material Assignments target explicit Regions;
- perspective and camera notes;
- requested output and quality constraints.

Each attempt creates a Visualization Run with model, context contract, inputs, parameters, started time, completed time, status, and output references.

Failures remain visible. Manual compositing or re-generation is allowed without deleting the failed Run.

### 4.8 Consistency Review and Approval

Consistency Review compares output against a defined baseline:

- customer-confirmed text and Logo;
- layout and major Elements;
- Region placement;
- Carrier and perspective;
- material appearance;
- prohibited changes;
- missing or distorted details.

Approval is a human record with decision, reviewer, evidence, and scope. Rejected output requires correction and a new Run or new Design Version.

## 5. State Machines（状态机）

### Project

Draft → Active → On Hold → Completed → Archived  
Draft → Cancelled → Archived

### Survey Activity

Planned → In Progress → Ready for Review → Completed  
In Progress → Cancelled

### Package Version

Draft → Review → Approved → Frozen → Superseded  
Draft or Review → Rejected

### Design Package Version

Draft → Review → Approved → Frozen → Superseded

### Design Version

Drafting → Submitted → Under Review → Selected → Closed  
Under Review → Rejected

### Visualization Run

Queued → Running → Succeeded  
Queued or Running → Failed  
Succeeded → Rejected by Review

### Approval

Pending → Approved  
Pending → Rejected

A status transition must include actor, time, reason where applicable, and the exact object/version affected.

## 6. Exception and Pause Rules（异常与暂停规则）

The workflow pauses rather than guessing when:

- target Carrier or Region is ambiguous;
- a required measurement conflicts with another source;
- a customer-confirmed phrase is unclear;
- input versions are missing or not Frozen;
- AI output conflicts with protected content;
- consistency review finds material divergence;
- a human approver is unavailable.

A non-blocking exception may proceed only when recorded with scope, risk, owner, and acceptance authority.

## 7. AI and Human Responsibilities（AI与人工职责）

| Activity | AI Allowed | Human Required |
|---|---|---|
| field extraction | draft | verify source |
| Design Brief | draft and summarize | accept and correct |
| material suggestion | suggest | choose/confirm |
| visualization parameters | suggest | approve inputs |
| image generation | execute | review output |
| consistency check | detect and report | decide disposition |
| Freeze / Approval / Decision | no autonomous action | mandatory |

## 8. Audit and Idempotency（审计与幂等）

Every command records actor, command ID, correlation ID, aggregate ID, source version IDs, received time, and result.

Repeated submission with the same command ID must not create duplicate Freeze, Approval, Decision, or Commitment records.

Events are published through a transactional outbox after the authoritative record is committed.

## 9. MVP Exclusions（MVP排除）

Order, Quotation, BOM, Production Order, Factory, Installation Work Order, multi-tenant billing, customer self-service portal, autonomous design-start authorization, and autonomous production decisions are Later Phase.

## 10. Acceptance Checklist（接受清单）

- [x] End-to-end MVP path is explicit.
- [x] Exact version consumption is mandatory.
- [x] Freeze, Design Confirmation, Approval, and Decision are separate.
- [x] AI fallback and human responsibilities are explicit.
- [x] Pause and exception behavior is defined.
- [x] State transitions include actor, time, reason, and affected version.
- [x] Idempotency and audit requirements are included.
- [x] Later-phase workflows remain excluded.
- [ ] Workflow Specification reviewed and Accepted by Product Owner.

## 11. Next（下一步）

Use this workflow as the basis for Database Design V1（数据库设计 V1） and API Contract V1（API 契约 V1）.
