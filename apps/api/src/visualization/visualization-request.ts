export type VisualizationRequestInput = {
  workspaceId: string;
  projectId: string;
  sitePhotoVersionId: string;
  carrierGeometryVersionId: string;
  approvedDesignVersionId: string;
  protectedContentVersionId: string;
  materialAssignmentVersionId: string;
  workflowVersion: string;
  providerConfigVersion: string;
};

export type VisualizationRequestValidation =
  | { valid: true }
  | { valid: false; missing: string[] };

const requiredFields: readonly (keyof VisualizationRequestInput)[] = [
  'workspaceId',
  'projectId',
  'sitePhotoVersionId',
  'carrierGeometryVersionId',
  'approvedDesignVersionId',
  'protectedContentVersionId',
  'materialAssignmentVersionId',
  'workflowVersion',
  'providerConfigVersion',
];

export function validateVisualizationRequest(
  input: Partial<VisualizationRequestInput>,
): VisualizationRequestValidation {
  const missing = requiredFields.filter((field) => {
    const value = input[field];
    return typeof value !== 'string' || value.trim().length === 0;
  });
  return missing.length === 0 ? { valid: true } : { valid: false, missing };
}

export function assertVisualizationRequest(
  input: Partial<VisualizationRequestInput>,
): asserts input is VisualizationRequestInput {
  const result = validateVisualizationRequest(input);
  if (!result.valid) {
    throw new Error(
      'INVALID_VISUALIZATION_REQUEST:' + result.missing.join(','),
    );
  }
}
