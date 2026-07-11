# PIOS Architecture Baseline V1

Version: 1.0.0

Status: Accepted

Project Code Name: PIOS

Last Updated: 2026-07-11


# 1. Overview

## 1.1 Project Definition

PIOS (Project Intelligence Operating System) is a project operation platform designed for businesses that deliver customized physical environments, including corporate culture spaces, exhibition spaces, commercial displays, and related design-to-delivery projects.

PIOS is designed to transform fragmented project communication, scattered customer materials, informal knowledge transfer, and experience-based execution into a structured, traceable, and AI-assisted operating system.


## 1.2 Core Objective

The primary objective of PIOS is:

> Ensure that every project can move from customer requirements to final delivery through a reliable, version-controlled, and knowledge-preserving workflow.


PIOS focuses on solving the following problems:

- Customer requirements are scattered across different communication channels.
- Project information depends heavily on individual experience.
- Designers often lack complete context when starting work.
- Project changes are difficult to trace.
- Historical project knowledge cannot be effectively reused.
- AI lacks reliable business context when assisting.


## 1.3 Product Positioning

PIOS is not only a project management system.

It is a project intelligence infrastructure that combines:

- Project information management
- Field survey management
- Design collaboration
- Version control
- Decision tracking
- AI-assisted knowledge processing
- Enterprise knowledge accumulation


# 2. Core Architecture Philosophy


## 2.1 Business First

The system architecture must be driven by real business workflows.

Database structures, APIs, and UI components must support business concepts rather than forcing business processes into technical limitations.


## 2.2 Truth Before Automation

PIOS prioritizes reliable information over automation speed.

The system must distinguish between:

- confirmed facts;
- customer commitments;
- assumptions;
- AI suggestions;
- pending decisions.


Automation cannot replace business confirmation.


## 2.3 Version Is a First-Class Concept

Project information changes continuously.

Therefore:

- historical versions must be preserved;
- frozen information must not be overwritten;
- new changes must create new versions or change records.


The system must always answer:

> What information was used at that moment?


## 2.4 AI as Assistant, Not Decision Maker

AI can:

- summarize;
- classify;
- extract;
- suggest;
- analyze;
- generate drafts.

AI cannot:

- approve business decisions;
- modify customer requirements directly;
- change project scope automatically;
- replace human responsibility.


AI outputs must be treated as proposals until confirmed.


## 2.5 Human-in-the-Loop

Important business transitions require human confirmation.

Examples:

- Survey Package Freeze;
- Design Brief approval;
- Scope changes;
- Customer commitments;
- Final delivery confirmation.


# 3. System Design Principles


## 3.1 Single Source of Truth

Every important business fact must have a clear ownership location.

Examples:

Customer information:

Owned by Customer Workspace.

Project scope:

Owned by Project and Package.

Current requirements:

Owned by Current Truth.

Historical decisions:

Owned by Decision and Event records.


## 3.2 Immutable History

The system should avoid destructive updates.

Important records should follow:

Create new version → Keep history → Reference latest valid state.


## 3.3 Explicit State Management

Business states must be explicit.

Avoid hidden states inside:

- comments;
- chat messages;
- personal notes;
- undocumented assumptions.


## 3.4 Traceability

Every important action should answer:

- Who did it?
- When did it happen?
- Based on what information?
- What changed?
- Why did it change?


## 3.5 Controlled Complexity

MVP architecture prioritizes:

- clarity;
- reliability;
- maintainability.

Do not introduce unnecessary technical complexity before business validation.

# PIOS Architecture Baseline V1

Version: 1.0.0  
Status: Accepted  
Project Code Name: PIOS  
Document Type: Architecture Baseline

---

# 1. Overview

## 1.1 Project Introduction

PIOS（Project Intelligence Operating System）是一套面向项目型企业的智能项目操作系统。

系统目标不是简单替代传统项目管理工具，而是建立一个围绕：

- 客户需求
- 项目前期采集
- 设计协作
- AI 辅助
- 版本控制
- 知识沉淀
- 项目交付

的完整业务操作体系。

PIOS 首期聚焦于企业文化展示、空间设计、墙面展示类项目，通过标准化项目流程和 AI 能力，解决传统项目中：

- 信息分散；
- 需求理解偏差；
- 版本混乱；
- 口头交接依赖；
- 经验无法沉淀；
- 项目状态不可追踪；

等问题。

---

# 1.2 Product Vision

PIOS 的长期目标：

> 成为项目型企业的 AI 原生业务操作系统，让每一次项目执行都能够沉淀为企业未来可复用的知识资产。

系统不仅管理项目，更负责保护和积累：

- 客户资产；
- 项目经验；
- 设计经验；
- 交付经验；
- 决策过程。

---

# 1.3 MVP Goal

第一阶段 MVP 的目标：

建立从现场勘查到设计交接的完整闭环。

核心流程：

Customer Workspace

↓

Project

↓

Survey Activity

↓

Survey Package

↓

Package Freeze

↓

Design Package

↓

AI Design Brief

↓

Designer Handoff

---

# 1.4 MVP Scope

MVP 包含以下核心能力：

## Customer Workspace

管理客户长期合作关系。

包括：

- 客户资料；
- 历史项目；
- 客户资产；
- 权限边界。

---

## Project Management

管理单个项目生命周期。

包括：

- 项目目标；
- 项目状态；
- 交付承诺；
- 项目成员。

---

## Survey Management

管理现场勘查。

包括：

- Location；
- Carrier；
- 照片；
- 尺寸；
- 客户要求；
- 现场限制。

---

## Package Management

管理正式信息交接。

包括：

- Survey Package；
- Package Version；
- Freeze；
- Design Package。

---

## AI Assistance

提供 AI 辅助能力。

包括：

- 语音转写；
- 信息提取；
- Design Brief 生成；
- 图片分类建议。

AI 输出必须经过人工确认。

---

# 1.5 Non Goals

MVP 阶段明确不包含：

- 在线 CAD 编辑；
- 自动报价；
- 工厂生产系统；
- 安装人员管理；
- 客户完整门户；
- 自动设计替代设计师；
- AI 自动决策。

这些属于未来阶段。

---

# 1.6 Core Success Criteria

MVP 成功标准：

1. 现场信息能够完整进入系统；
2. 设计师可以通过系统理解项目；
3. 减少依赖口头交接；
4. 项目版本不会混乱；
5. 客户资料不会被错误修改；
6. AI 能提高效率，而不是增加风险。

---
# 2. Core Design Principles

## 2.1 Business First

PIOS is designed based on real business workflows rather than database structures.

The system model must represent how projects are actually executed:

Customer Requirement
→ Survey
→ Package Preparation
→ Design
→ Review
→ Production
→ Installation
→ Acceptance

Business concepts have priority over technical convenience.

---

## 2.2 Single Source of Truth

Every important business fact must have one authoritative source.

Examples:

- Project scope
- Customer requirements
- Dimensions
- Delivery commitments
- Approved decisions
- Current project status

The system must avoid situations where the same information exists independently in:

- WeChat messages
- Personal notes
- Excel files
- Email
- Verbal communication

When information changes, the system must preserve history rather than overwrite previous facts.

---

## 2.3 Version Before Modification

PIOS treats important project information as version-controlled assets.

The system must never silently overwrite historical information.

Examples:

- Survey Package Version
- Design Package Version
- Customer Asset Version
- Decision History

A new state should be created through:

New Version
+
Reason
+
Author
+
Timestamp

---

## 2.4 Freeze Before Execution

Before downstream work begins, upstream information must be frozen.

Examples:

Survey Package Freeze:

Means:

- Current survey information is approved;
- Scope is confirmed;
- Referenced assets are fixed;
- Designers can use this package as the official input.

After freeze:

- Original version remains immutable;
- Changes create new versions;
- Changes must be traceable.

---

## 2.5 Human Decision, AI Assistance

AI is an assistant, not the final decision maker.

AI can:

- Extract information;
- Summarize content;
- Identify possible issues;
- Generate suggestions;
- Recommend similar cases.

AI cannot directly decide:

- Project scope;
- Customer commitment;
- Final design approval;
- Budget confirmation;
- Production release.

Important business decisions require human confirmation.

---

## 2.6 Event Driven Traceability

Important business actions should generate events.

Examples:

- Project Created
- Survey Completed
- Package Frozen
- Design Submitted
- Decision Approved
- Change Requested

Events provide:

- Audit history;
- System integration;
- Future automation capability;
- AI context reconstruction.

---

## 2.7 Customer Content Protection

Customer-provided content belongs to the customer.

PIOS must distinguish:

Customer Owned:

- Original files;
- Logos;
- Brand materials;
- Customer-provided documents.

Company Owned:

- Design process;
- Design versions;
- Internal templates;
- Experience knowledge;
- Reusable cases.

Customer content must not be modified without explicit approval.

---

## 2.8 Commitment First

Project execution priority follows customer commitments.

When multiple projects compete for resources:

Priority should consider:

1. Existing customer commitments;
2. Delivery deadlines;
3. Project risk;
4. Business value.

Large projects do not automatically override smaller committed projects.

Trust is a critical business asset.

---

## 2.9 Knowledge Accumulation

Completed projects are not only delivery records.

They become organizational knowledge assets.

The system should preserve:

- Successful designs;
- Design decisions;
- Customer preferences;
- Common solutions;
- Lessons learned.

Future projects can reuse this knowledge.

---

## 2.10 Minimal Complexity

PIOS follows a progressive architecture strategy.

MVP should prioritize:

- Clear business model;
- Stable workflow;
- Data integrity;
- AI collaboration.

Avoid unnecessary complexity such as:

- Premature microservices;
- Over-engineering;
- Excessive automation before validation.

Architecture evolves with proven business needs.

## 3. Domain Architecture

PIOS adopts a domain-driven architecture.

The system does not organize information around pages or database tables. Instead, it models the real business process of project delivery.

The core business flow is:

Customer Relationship
        ↓
Workspace
        ↓
Project
        ↓
Location
        ↓
Carrier
        ↓
Survey Activity
        ↓
Package
        ↓
Design Package
        ↓
Production / Installation / Delivery

The system maintains business truth through explicit ownership, version control, events, and audit history.

---

## 3.1 Workspace Domain

Workspace represents a long-term customer relationship boundary.

A Workspace belongs to one customer organization and contains multiple projects.

Workspace responsibilities:

- Maintain customer-level information.
- Store historical collaboration context.
- Provide access boundary for users.
- Accumulate reusable project knowledge.

Workspace does not represent a single delivery project.

Example:

One customer may have:

Workspace:
ABC Group

Projects:
- Headquarters Lobby
- Factory Exhibition Hall
- Branch Office Upgrade

---

## 3.2 Project Domain

Project represents a specific delivery objective.

A project has:

- Scope
- Timeline
- Budget
- Commitments
- Current status
- Delivery responsibility

A Project belongs to exactly one Workspace.

Project is the primary execution unit.

---

## 3.3 Physical Space Model

PIOS separates physical reality from design representation.

Physical model:

Workspace
    ↓
Project
    ↓
Location
    ↓
Carrier

Where:

Location represents a real physical area.

Examples:

- Lobby
- Meeting Room
- Corridor
- Reception Area

Carrier represents a physical implementation target.

Examples:

- Background Wall
- Logo Wall
- Display Cabinet
- Signage Area

---

## 3.4 Design Representation Model

Design representation is independent from physical structure.

Design model:

Carrier
    ↓
Canvas
    ↓
Region
    ↓
Element

This separation allows:

- multiple design versions;
- redesign without changing survey history;
- comparison between proposals;
- knowledge reuse.

---

## 3.5 Survey Domain

Survey represents the process of collecting reality.

Survey captures:

- Photos
- Measurements
- Constraints
- Customer requirements
- Existing conditions
- Missing information

Survey data becomes the foundation of design decisions.

Survey does not directly modify design.

---

## 3.6 Package Domain

Package represents a controlled handoff boundary.

A Package combines:

- Survey information;
- Customer materials;
- Scope;
- Decisions;
- Requirements;
- Constraints.

A Package Version can be frozen.

Frozen Package Version becomes the official input for downstream work.

---

## 3.7 Design Domain

Design consumes a Frozen Package Version.

Design activities must reference:

- specific Package Version;
- specific customer content version;
- approved requirements.

Design output creates new versions rather than overwriting history.

---

## 3.8 Domain Principles

The following principles are mandatory:

1. Business concepts are modeled explicitly.
2. Historical records are never overwritten.
3. Current truth and historical truth are separated.
4. Physical reality and design representation are separated.
5. AI suggestions never replace business decisions.
6. Frozen versions are immutable.
7. Cross-domain changes must be traceable.