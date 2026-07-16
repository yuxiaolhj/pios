import type {
  ModelGateway,
  ModelGatewayInput,
  ModelGatewayResult,
} from './model-gateway';

const input: ModelGatewayInput = {
  requestId: 'request-1',
  workspaceId: 'workspace-1',
  projectId: 'project-1',
  workflowVersion: 'workflow-v1',
  providerConfigVersion: 'provider-config-v1',
  sourceAssetVersionIds: ['photo-v1', 'design-v1'],
  protectedContentVersionId: 'protected-v1',
  materialAssignmentVersionId: 'materials-v1',
  parameters: { quality: 'draft' },
};

describe('ModelGateway contract', () => {
  it('represents a provider-neutral successful derived output', async () => {
    const gateway: ModelGateway = {
      async generateVisualization() {
        return {
          ok: true,
          output: {
            provider: 'test-provider',
            providerModel: 'test-model',
            providerRequestId: 'provider-request-1',
            derivedAssetUri: 'derived://preview-1',
            confidence: 0.8,
            metadata: { seed: 42 },
          },
        };
      },
    };

    const result: ModelGatewayResult = await gateway.generateVisualization(input);
    expect(result).toEqual({
      ok: true,
      output: {
        provider: 'test-provider',
        providerModel: 'test-model',
        providerRequestId: 'provider-request-1',
        derivedAssetUri: 'derived://preview-1',
        confidence: 0.8,
        metadata: { seed: 42 },
      },
    });
  });

  it('represents retryable and non-retryable provider failures', async () => {
    const gateway: ModelGateway = {
      async generateVisualization() {
        return {
          ok: false,
          failure: {
            code: 'TIMEOUT',
            message: 'provider timed out',
            retryable: true,
            provider: 'test-provider',
          },
        };
      },
    };

    await expect(gateway.generateVisualization(input)).resolves.toEqual({
      ok: false,
      failure: {
        code: 'TIMEOUT',
        message: 'provider timed out',
        retryable: true,
        provider: 'test-provider',
      },
    });
  });
});
