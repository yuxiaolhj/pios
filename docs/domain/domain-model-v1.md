# PIOS Domain Model V1

**中文名称：PIOS 领域模型 V1**  
**Version（版本）：** 1.0.0  
**Status（状态）：** Review（审核中）  
**Product Reference（产品依据）：** PIOS Product Bible V1 Accepted  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted  
**Business Dictionary Reference（业务词典依据）：** PIOS Business Dictionary V1.1

---

## 1. Purpose and Authority（目的与效力）

This document translates Accepted business objects BO-001 through BO-029 into implementation-ready domain objects, relationships, lifecycle boundaries, and invariants.

本文把已接受的 BO-001 至 BO-029 转化为可实现的领域对象、关系、生命周期边界和不变量。本文件定义业务领域含义，不规定数据库表名、ORM 或页面布局。

## 2. Domain Boundary（领域边界）

PIOS MVP is a modular monolith with these modules:

| Module | Responsibility | Primary Objects |
|---|---|---|
| Customer | customer scope and access | Customer Workspace, Customer Organization, Stakeholder |
| Project | delivery scope and commitments | Project, Commitment |
| Survey | physical-world collection | Location, Carrier, Survey Activity, Visit |
| Package | controlled handoff and freeze | Package, Package Version, Freeze |
| Design | design intent and versions | Canvas, Region, Element, Design Package, Design Brief, Design, Design Version |
| Asset | binary identity and versions | Digital Asset, Asset Version |
| Material | material vocabulary and assignment | Material Definition, Material Assignment |
| Visualization | generation and output review | Visualization, Visualization Run |
| Decision | human governance | Approval, Decision |
| Change | controlled changes | Change Request |

BO-030 through BO-049 are not active MVP workflow objects.

## 3. Modeling Rules（建模规则）

1. Stable identity is separate from mutable versions.
2. Historical facts are append-only; corrections create new records.
3. Downstream objects reference exact upstream versions.
4. Frozen versions are immutable.
5. Acceptance, approval, freeze, and commitment changes require an identified human actor.
6. AI output is derived content and cannot silently become authoritative truth.
7. Physical-world objects and design-world objects remain separate.
8. Binary file identity and business meaning remain separate.
9. Referenced history is archived, never hard-deleted.
10. “Latest” is never an implicit effective-version rule.

## 4. Identity and Versioning（身份与版本）

Every aggregate root has a stable opaque ID, owning workspace/project where applicable, created/updated audit fields, lifecycle status, and actor references.

Every version has parent identity, monotonically increasing version number, status, exact source version IDs, creator, timestamp, and optional freeze metadata. Binary or generated outputs also store a content hash.

A Frozen version cannot be edited or deleted. A new version is required for material change. Effective version selection is an explicit Freeze or Decision record.

## 5. Aggregate Roots（聚合根）

| Aggregate Root | Core Invariants |
|---|---|
| Customer Workspace | owns Projects; access is checked before child mutation |
| Project | belongs to exactly one Workspace; retains history after closure |
| Survey Activity | belongs to one Project; contains Visits; facts retain source, recorder, time |
| Package | belongs to one Project; content is represented by Package Versions |
| Design Package | controlled handoff; identity lifecycle is separate from version lifecycle |
| Design | references exact Design Package Version; contains Design Versions |
| Visualization | targets Design Version and physical context; runs are separate |
| Change Request | identifies target, reason, impact, requester, and decision |

## 6. Object Catalog（对象目录）

| BO | Object | Role | Versioned |
|---|---|---|---|
| BO-001 | Project | Aggregate Root | key records |
| BO-002 | Customer Workspace | Aggregate Root | identity |
| BO-003 | Customer Organization | Entity | identity |
| BO-004 | Stakeholder | Entity / relationship | role history |
| BO-005 | Location | Entity | identity |
| BO-006 | Carrier | Entity | identity |
| BO-007 | Canvas | Entity | yes |
| BO-008 | Region | Entity | through design version |
| BO-009 | Element | Entity | through design version |
| BO-010 | Survey Activity | Aggregate Root | identity |
| BO-011 | Visit | Entity | identity |
| BO-012 | Package | Aggregate Root | identity |
| BO-013 | Package Version | Entity | yes |
| BO-014 | Freeze | Domain Record | immutable |
| BO-015 | Design Package | Aggregate Root | identity and versions |
| BO-016 | Design Brief | Derived Entity | yes |
| BO-017 | Design | Aggregate Root | identity and versions |
| BO-018 | Design Version | Entity | yes |
| BO-019 | Design Confirmation | Domain Record | immutable |
| BO-020 | Digital Asset | Aggregate Root | identity |
| BO-021 | Asset Version | Entity | immutable |
| BO-022 | Material Definition | Aggregate Root | yes |
| BO-023 | Material Assignment | Entity | design-version scoped |
| BO-024 | Visualization | Aggregate Root | identity |
| BO-025 | Visualization Run | Entity | immutable attempt |
| BO-026 | Approval | Domain Record | immutable |
| BO-027 | Decision | Domain Record | immutable |
| BO-028 | Change Request | Aggregate Root | history |
| BO-029 | Commitment | Entity / Domain Record | change history |

## 7. Relationship Model（关系模型）

| From | Relationship | To | Rule |
|---|---|---|---|
| Workspace | owns | Project | one Workspace to many Projects |
| Workspace | represents | Organization | organization context is explicit |
| Project | has | Stakeholder | role and authority are explicit |
| Project | contains | Location | physical scope |
| Location | hosts | Carrier | one Carrier has one Location |
| Project | conducts | Survey Activity | many activities allowed |
| Survey Activity | records | Visit | many visits allowed |
| Project | owns | Package | package is project-bound |
| Package | has | Package Version | versions are immutable after Freeze |
| Package Version | frozen by | Freeze | exactly one selected version |
| Project | creates | Design Package | controlled handoff |
| Design Package | derives | Design Brief | brief is not authoritative source |
| Design Package | starts | Design | exact source version required |
| Design | has | Design Version | many versions allowed |
| Design Version | contains | Canvas | composition boundary |
| Canvas | contains | Region | spatial areas |
| Region | contains | Element | scoped design elements |
| Design Version | references | Asset Version | exact bytes/version |
| Design Version | assigns | Material Assignment | exact target and material |
| Material Assignment | uses | Material Definition | exact material version |
| Design Version | generates | Visualization | output context |
| Visualization | attempts | Visualization Run | each attempt is history |
| Visualization Run | produces | Asset Version | generated output |
| Visualization | receives | Approval | human review required |
| Project | records | Decision | target and effect explicit |
| Change Request | targets | accepted object | no historical rewrite |
| Project | tracks | Commitment | changes require Decision |

## 8. Lifecycle Rules（生命周期规则）

### Package

Package identity: Active → Closed or Cancelled → Archived.  
Package Version: Draft → Review → Approved → Frozen → Superseded or Archived.  
Freeze creates an immutable record pointing to exactly one Package Version.

### Design

Design identity: Active → Closed or Archived.  
Design Version: Drafting → Submitted → Under Review → Selected → Closed.  
Design Confirmation is separate from Approval and Freeze.

### Asset

Digital Asset is the logical asset identity. Asset Version identifies exact immutable bytes and provenance. Re-upload creates a new Asset Version.

### Visualization

Visualization is the business output context. Visualization Run is one generation attempt with model, context, inputs, parameters, and result. Success does not equal Approval.

## 9. Invariants and Validation（不变量与校验）

- Every Project has exactly one Customer Workspace.
- Every Package, Design Package, Design, and Visualization belongs to exactly one Project.
- Every Carrier belongs to exactly one Location.
- Every Visit belongs to exactly one Survey Activity.
- Every downstream reference to mutable content includes an exact version ID.
- Frozen versions cannot be edited or deleted.
- Customer-confirmed wording, Logo, geometry, and protected elements cannot be changed by AI.
- A Decision cannot rewrite objective physical or historical facts.
- Every Visualization Run records exact input Asset Versions and Material Assignments.
- A rejected output cannot become effective without a new human review.

## 10. Domain Events（领域事件）

WorkspaceCreated, ProjectCreated, VisitRecorded, SurveyActivityCompleted, PackageVersionSubmitted, PackageFrozen, DesignPackageCreated, DesignBriefGenerated, DesignVersionSubmitted, DesignConfirmed, AssetVersionRegistered, VisualizationRunCompleted, ApprovalRecorded, DecisionRecorded, and ChangeRequested.

Each event includes event ID, aggregate ID, occurred time, actor, correlation ID, and exact source-version references where applicable.

## 11. AI Boundary（AI边界）

AI may extract fields, draft Design Briefs, suggest material mappings, propose visualization parameters, summarize differences, and identify missing information.

AI may not create customer-confirmed facts, alter protected content, approve or freeze, replace exact sources with paraphrases, hide uncertainty, or rewrite historical/physical facts.

Every AI result records model identity, context-contract version, source version IDs, generated time, and human review status.

## 12. Persistence Guidance（持久化指导）

Identity and version records must be separate. Decisions and Approvals are append-only. Binary storage metadata is separate from Digital Asset identity. Cross-aggregate references use IDs plus exact version IDs. Archive instead of deleting referenced history.

The first MVP migration must not activate BO-030 through BO-049 workflows.

## 13. Acceptance Checklist（接受清单）

- [x] BO-001 through BO-029 are mapped without inventing new primary meanings.
- [x] Identity and version boundaries are explicit.
- [x] Physical-world and design-world objects are separated.
- [x] Freeze, Confirmation, Approval, and Decision remain distinct.
- [x] Asset identity, Asset Version, Visualization Run, and Approval remain distinct.
- [x] Exact source-version references are mandatory.
- [x] AI responsibilities and prohibitions are explicit.
- [x] BO-030 through BO-049 remain outside active MVP implementation.
- [ ] Domain Model reviewed and Accepted by Product Owner.

## 14. Document Lifecycle（文档生命周期）

This document is the implementation reference for Database Design V1 and API Contract V1. Any change to an Accepted business meaning requires a Business Dictionary version update first.
