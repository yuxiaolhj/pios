import {
  assertVisualizationRequest,
  validateVisualizationRequest,
} from './visualization-request';

const validRequest = {
  workspaceId: 'workspace-1',
  projectId: 'project-1',
  sitePhotoVersionId: 'photo-v1',
  carrierGeometryVersionId: 'geometry-v1',
  approvedDesignVersionId: 'design-v1',
  protectedContentVersionId: 'protected-v1',
  materialAssignmentVersionId: 'materials-v1',
  workflowVersion: 'workflow-v1',
  providerConfigVersion: 'provider-config-v1',
};

describe('visualization request contract', () => {
  it('accepts a complete versioned request', () => {
    expect(validateVisualizationRequest(validRequest)).toEqual({ valid: true });
    expect(() => assertVisualizationRequest(validRequest)).not.toThrow();
  });

  it('reports every missing or blank required input', () => {
    const result = validateVisualizationRequest({
      ...validRequest,
      sitePhotoVersionId: '',
      protectedContentVersionId: '   ',
      providerConfigVersion: undefined,
    });
    expect(result).toEqual({
      valid: false,
      missing: [
        'sitePhotoVersionId',
        'protectedContentVersionId',
        'providerConfigVersion',
      ],
    });
  });

  it('fails closed before a renderer can run', () => {
    expect(() =>
      assertVisualizationRequest({
        ...validRequest,
        materialAssignmentVersionId: '',
      }),
    ).toThrow(
      'INVALID_VISUALIZATION_REQUEST:materialAssignmentVersionId',
    );
  });
});
