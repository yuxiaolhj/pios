# AI Generation Specification V1（AI 生成规范 V1）

## 1. Purpose（目的）

This specification defines the controlled visualization generation contract for PIOS. It does not select a specific AI provider and does not permit generated images to replace approved business facts.

The first implementation target is a proposal preview, not an automatically approved production asset.

## 2. Controlled Input Contract（受控输入）

Every generation request must reference immutable or versioned inputs:

- sitePhotoVersionId（现场照片版本）
- carrierGeometryVersionId（载体几何与透视版本）
- approvedDesignVersionId（已确认平面设计版本）
- protectedContentVersionId（受保护文字、Logo、布局和关键元素版本）
- materialAssignmentVersionId（区域材质配置版本）
- workflowVersion（生成工作流版本）
- providerConfigVersion（模型供应商配置版本）

A request is invalid when any required input is missing, unpublished, or outside the same authorized Project and Workspace.

## 3. Protected Content（受保护内容）

The following content must not be freely redrawn or rewritten by a generative model:

- approved text and punctuation;
- logos, seals, marks, and identifiable symbols;
- layout order and relative proportions;
- protected key elements and their region boundaries;
- approved colors where the design version marks them as fixed.

Generation may synthesize lighting, shadows, depth cues, and material appearance around protected content. It must not silently modify protected content.

## 4. Material and Region Parameters（材质与区域参数）

Material appearance must come from versioned material definitions and explicit region assignments, including where applicable:

- region identifier and mask;
- material definition and version;
- roughness, reflectivity, translucency, emission;
- thickness or edge treatment;
- lighting assumptions;
- confidence and unresolved questions.

Prompt text alone is not a material specification.

## 5. Job State Machine（任务状态机）

A visualization job uses explicit states:

draft → queued → running → generated → checking → review → approved

Failure or uncertainty uses:

running → failed
checking → needs_correction
review → rejected

Only an authorized human review may transition review to approved. Failed, partial, low-confidence, or rejected outputs cannot enter an official proposal silently.

## 6. Quality Gates（质量闸门）

Before approval, the system must record automated results for:

1. protected text comparison;
2. Logo or mark presence comparison;
3. layout and key-element comparison;
4. carrier boundary and perspective validity;
5. region/material assignment completeness;
6. source-version provenance completeness;
7. output readability and basic image integrity.

V1 may record a gate as pass, fail, or needs_review. Thresholds belong in the testing strategy and must be calibrated with real internal projects rather than invented in advance.

## 7. Provenance（来源追踪）

Each derived preview must reference:

- all input asset versions;
- geometry and material configuration versions;
- model/provider and workflow versions;
- generation parameters and seed when available;
- automated check results;
- post-processing record;
- reviewer and approval decision.

Business facts remain in their source records. A generated preview is a derived asset.

## 8. Provider Independence（供应商隔离）

The application layer calls a Model Gateway contract. Provider adapters own request translation, timeout, retries, safety handling, cost metadata, and provider-specific configuration.

No provider secret, prompt credential, or production token may be stored in business records, client code, or ordinary logs.

## 9. Human Fallback（人工降级）

If generation fails, is unavailable, or does not meet the quality gate, the team must still be able to:

- inspect the frozen inputs;
- download or hand off the approved flat design;
- record the failure reason;
- continue with manual visualization;
- retry using a new versioned job without overwriting the failed output.

## 10. V1 Acceptance Evidence（V1 验收证据）

Before calling the visualization MVP validated, internal Alpha must capture real observations for:

- fidelity failures;
- material mismatches;
- generation success and retry rates;
- review corrections;
- time saved versus the current workflow;
- external visualization cost avoided.

No generated image becomes an official proposal merely because the model returned an image.
