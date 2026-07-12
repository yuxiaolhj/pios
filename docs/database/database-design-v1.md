# PIOS Database Design V1

**中文名称：PIOS 数据库设计 V1**  
**Version（版本）：** 1.0.0  
**Status（状态）：** Review（审核中）  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted  
**Domain Reference（领域依据）：** PIOS Domain Model V1  
**Workflow Reference（工作流依据）：** Workflow Specification V1  
**Database Target（数据库目标）：** PostgreSQL 16

---

## 1. Design Goals（设计目标）

- preserve immutable business history;
- enforce workspace and project scope;
- separate identity from versions;
- reference exact upstream versions;
- support human approvals, freezes, decisions, and audit;
- keep MVP schema focused on BO-001 through BO-029;
- avoid implementing Later Phase commercial and production workflows.

## 2. Common Conventions（通用约定）

Every table uses:

- UUID primary key;
- created_at and updated_at timestamps where mutable;
- created_by and updated_by where actor context exists;
- tenant/workspace scope where applicable;
- soft archival rather than destructive deletion.

Versioned tables additionally use:

- parent_id;
- version_number;
- version_status;
- frozen_at and frozen_by when applicable;
- source_version_ids through a relation table;
- content_hash when content or binary identity requires it.

IDs are opaque and never reused. Foreign keys use restrictive deletion behavior for historical records.

## 3. Core Tables（核心表）

### 3.1 Customer and Project

| Table | Purpose | Important Columns |
|---|---|---|
| customer_workspaces | long-lived customer scope | id, name, status, owner_id |
| customer_organizations | customer legal/business identity | id, workspace_id, name, status |
| stakeholders | people and project roles | id, workspace_id, organization_id, name, contact_ref |
| projects | one delivery scope | id, workspace_id, name, status, owner_id |
| project_stakeholders | role relationship | project_id, stakeholder_id, role, authority |
| commitments | explicit delivery promises | id, project_id, description, due_at, status |
| commitment_history | immutable commitment changes | id, commitment_id, old_value, new_value, decision_id |

### 3.2 Physical Survey

| Table | Purpose | Important Columns |
|---|---|---|
| locations | physical location nodes | id, project_id, parent_id, name, location_type |
| carriers | physical target surfaces | id, location_id, name, carrier_type, status |
| survey_activities | controlled survey activity | id, project_id, status, owner_id |
| visits | historical visit records | id, survey_activity_id, occurred_at, recorder_id, status |
| visit_observations | captured facts | id, visit_id, category, value, source, confidence |
| visit_measurements | measured values | id, visit_id, target_ref, value, unit, method |
| survey_requirements | customer requirements | id, survey_activity_id, text, source, confirmation_status |

### 3.3 Packages and Freeze

| Table | Purpose | Important Columns |
|---|---|---|
| packages | package identity | id, project_id, package_type, status |
| package_versions | immutable/versioned package content | id, package_id, version_number, version_status, manifest_hash |
| package_version_items | explicit manifest | id, package_version_id, item_type, source_id, source_version_id |
| freezes | immutable freeze decision | id, package_version_id, actor_id, frozen_at, reason |
| package_exceptions | accepted deviations | id, package_version_id, description, risk, authority |

### 3.4 Design

| Table | Purpose | Important Columns |
|---|---|---|
| design_packages | controlled handoff identity | id, project_id, status, owner_id |
| design_package_versions | handoff versions | id, design_package_id, version_number, version_status |
| design_briefs | derived brief | id, design_package_version_id, content, source_hash, review_status |
| designs | design identity | id, project_id, design_package_version_id, status |
| design_versions | design versions | id, design_id, version_number, status, protected_content_hash |
| canvases | design composition | id, design_version_id, name, bounds |
| regions | explicit design areas | id, canvas_id, name, geometry_ref |
| elements | design elements | id, region_id, element_type, content_ref, protected_flag |
| design_confirmations | immutable confirmation | id, design_version_id, actor_id, confirmed_at, scope |
| design_version_sources | exact consumed sources | design_version_id, source_type, source_id, source_version_id |

### 3.5 Assets, Materials, and Visualization

| Table | Purpose | Important Columns |
|---|---|---|
| digital_assets | logical asset identity | id, workspace_id, asset_class, status |
| asset_versions | exact immutable file versions | id, asset_id, version_number, storage_key, content_hash, mime_type |
| asset_version_sources | provenance | asset_version_id, source_type, source_id, source_version_id |
| material_definitions | versioned material meaning | id, name, category, status |
| material_definition_versions | exact material definition | id, material_definition_id, version_number, properties_json |
| material_assignments | material to exact target | id, design_version_id, region_id, material_version_id, status |
| visualizations | output context | id, project_id, design_version_id, carrier_id, status |
| visualization_runs | immutable generation attempts | id, visualization_id, model_ref, context_ref, status |
| visualization_run_inputs | exact run inputs | run_id, input_type, source_id, source_version_id |
| approvals | immutable human review | id, target_type, target_id, target_version_id, actor_id, outcome |

### 3.6 Decisions and Changes

| Table | Purpose | Important Columns |
|---|---|---|
| decisions | immutable business decisions | id, project_id, target_type, target_id, outcome, actor_id |
| change_requests | controlled change requests | id, project_id, target_type, target_id, reason, status |
| change_request_decisions | decision linkage | change_request_id, decision_id |
| audit_events | append-only audit | id, workspace_id, actor_id, action, target_type, target_id, occurred_at |
| outbox_events | reliable event delivery | id, aggregate_type, aggregate_id, event_type, payload_json, published_at |

## 4. Required Constraints（强制约束）

1. Every Project references exactly one Customer Workspace.
2. Every Location references exactly one Project and may reference one parent Location.
3. Every Carrier references exactly one Location.
4. Every Visit references exactly one Survey Activity.
5. Version number is unique within each parent identity.
6. Frozen versions are protected by application rules and database triggers where practical.
7. A Freeze references exactly one Package Version.
8. A Material Assignment references one exact Material Definition Version and one explicit Region.
9. A Visualization Run cannot be marked successful without its input manifest.
10. Approval requires actor, timestamp, outcome, and target version.
11. Audit and outbox records are append-only.
12. Historical foreign keys use ON DELETE RESTRICT.

## 5. Indexes（索引）

Minimum indexes:

- projects(workspace_id, status);
- locations(project_id, parent_id);
- carriers(location_id);
- visits(survey_activity_id, occurred_at);
- package_versions(package_id, version_number);
- package_version_items(package_version_id);
- design_versions(design_id, version_number);
- regions(canvas_id);
- asset_versions(asset_id, version_number);
- material_assignments(design_version_id, region_id);
- visualization_runs(visualization_id, created_at);
- approvals(target_type, target_id, target_version_id);
- audit_events(workspace_id, occurred_at);
- outbox_events(published_at, created_at).

Unique constraints must cover workspace-scoped names only where the business rule explicitly requires uniqueness.

## 6. Transaction Boundaries（事务边界）

The following operations are single transactions:

- create Package Version and its manifest;
- Freeze a Package Version and append the outbox event;
- register an Asset Version and provenance;
- record Approval or Decision and audit event;
- create Visualization Run and its exact input manifest.

Outbox publication occurs after commit. Consumers are idempotent by event ID.

## 7. Migration Order（迁移顺序）

1. workspace, organization, stakeholder, project;
2. location, carrier, survey activity, visit;
3. asset identity/version and package identity/version;
4. package manifest, exceptions, freeze;
5. design package, design brief, design, design version;
6. canvas, region, element, material definitions/assignments;
7. visualization, runs, inputs, approvals, decisions;
8. audit and outbox hardening.

BO-030 through BO-049 tables are not activated in the MVP migration.

## 8. Security and Privacy（安全与隐私）

- workspace_id is checked on every application query;
- object storage keys are never exposed as public URLs by default;
- contact data is minimized and access audited;
- audit payloads avoid unnecessary secrets;
- database credentials come from environment variables;
- backups and retention policies are environment configuration, not business data.

## 9. Acceptance Checklist（接受清单）

- [x] Accepted business objects are mapped to persistence boundaries.
- [x] Identity and version tables are separated.
- [x] Freeze, approval, decision, audit, and outbox records are explicit.
- [x] Exact source-version references are modeled.
- [x] Required constraints and indexes are listed.
- [x] Migration order is defined.
- [x] Later Phase objects remain excluded.
- [ ] Database Design reviewed and Accepted by Product Owner.

## 10. Next（下一步）

Use this design to define API Contract V1（API 契约 V1） and the first migration package.
