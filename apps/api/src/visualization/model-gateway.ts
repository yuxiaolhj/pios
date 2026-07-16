export type ModelGatewayInput = {
  requestId: string;
  workspaceId: string;
  projectId: string;
  workflowVersion: string;
  providerConfigVersion: string;
  sourceAssetVersionIds: string[];
  protectedContentVersionId: string;
  materialAssignmentVersionId: string;
  parameters: Record<string, unknown>;
};

export type ModelGatewayOutput = {
  provider: string;
  providerModel: string;
  providerRequestId?: string;
  derivedAssetUri: string;
  confidence?: number;
  metadata: Record<string, unknown>;
};

export type ModelGatewayFailure = {
  code:
    | 'UNAVAILABLE'
    | 'TIMEOUT'
    | 'REJECTED'
    | 'INVALID_INPUT'
    | 'PROVIDER_ERROR';
  message: string;
  retryable: boolean;
  provider?: string;
  providerRequestId?: string;
};

export type ModelGatewayResult =
  | { ok: true; output: ModelGatewayOutput }
  | { ok: false; failure: ModelGatewayFailure };

export interface ModelGateway {
  generateVisualization(input: ModelGatewayInput): Promise<ModelGatewayResult>;
}
