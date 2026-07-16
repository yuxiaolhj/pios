import { Body, Controller, Headers, Param, Post, Req } from '@nestjs/common';
import { assertAuthorizationContext } from '../auth/authorization-context';
import { persistenceMode } from '../persistence.config';
import { assertVisualizationRequest } from './visualization-request';
import { VisualizationJobService } from './visualization-job.service';

type AuthenticatedRequest = { auth?: { sub?: string; workspaces?: string[]; projects?: string[] } };

@Controller()
export class VisualizationJobController {
  constructor(private readonly service: VisualizationJobService) {}

  @Post('projects/:projectId/visualization-jobs')
  create(
    @Param('projectId') projectId: string,
    @Headers('x-workspace-id') workspaceId: string | undefined,
    @Req() request: AuthenticatedRequest,
    @Body() body: {
      sitePhotoVersionId: string;
      carrierGeometryVersionId: string;
      approvedDesignVersionId: string;
      protectedContentVersionId: string;
      materialAssignmentVersionId: string;
      workflowVersion: string;
      providerConfigVersion: string;
      parameters?: Record<string, unknown>;
    },
  ) {
    if (persistenceMode() === 'postgres') {
      assertAuthorizationContext(request.auth, { workspaceId, projectId });
      if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    }
    assertVisualizationRequest({
      workspaceId,
      projectId,
      ...body,
    });
    return this.service.create({
      workspaceId: workspaceId as string,
      projectId,
      inputProvenance: {
        sitePhotoVersionId: body.sitePhotoVersionId,
        carrierGeometryVersionId: body.carrierGeometryVersionId,
        approvedDesignVersionId: body.approvedDesignVersionId,
        protectedContentVersionId: body.protectedContentVersionId,
        materialAssignmentVersionId: body.materialAssignmentVersionId,
        workflowVersion: body.workflowVersion,
        providerConfigVersion: body.providerConfigVersion,
      },
      parameters: body.parameters,
      createdBy: request.auth?.sub ?? 'memory-actor',
    });
  }
}
