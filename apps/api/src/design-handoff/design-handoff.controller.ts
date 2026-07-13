import { Body, Controller, Headers, Param, Post, Req } from '@nestjs/common';
import { persistenceMode } from '../survey-freeze/persistence.config';
import { DesignHandoffService } from './design-handoff.service';

type AuthenticatedRequest = {
  auth?: { sub?: string; workspaces?: string[]; projects?: string[] };
};

@Controller()
export class DesignHandoffController {
  constructor(private readonly service: DesignHandoffService) {}

  @Post('projects/:projectId/design-packages')
  createPackage(
    @Param('projectId') projectId: string,
    @Headers('x-workspace-id') workspaceId: string | undefined,
    @Req() request: AuthenticatedRequest,
    @Body() body: {
      sourceVersionIds: string[];
      intendedDesignerId: string;
      scope: string;
      protectedContent?: unknown;
    },
  ) {
    this.assertPostgresIdentity(request, workspaceId, projectId);
    const context =
      persistenceMode() === 'postgres'
        ? { workspaceId, actorId: request.auth?.sub }
        : {};
    return this.service.createPackage({ projectId, ...body, ...context });
  }

  @Post('design-packages/:packageId/briefs')
  createBrief(
    @Param('packageId') packageId: string,
    @Headers('x-workspace-id') workspaceId: string | undefined,
    @Req() request: AuthenticatedRequest,
    @Body() body: {
      sourceVersionIds: string[];
      originalContent: unknown;
      derivedSummary: string;
      openQuestions?: string[];
    },
  ) {
    const designPackage = this.service.getPackage(packageId);
    this.assertPostgresIdentity(request, workspaceId, designPackage.projectId);
    const context =
      persistenceMode() === 'postgres'
        ? {
            workspaceId,
            projectId: designPackage.projectId,
            actorId: request.auth?.sub,
          }
        : {};
    return this.service.createBrief(packageId, { ...body, ...context });
  }

  private assertPostgresIdentity(
    request: AuthenticatedRequest,
    workspaceId?: string,
    projectId?: string,
  ) {
    if (persistenceMode() !== 'postgres') return;
    if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    if (!workspaceId) throw new Error('WORKSPACE_CONTEXT_REQUIRED');
    if (
      request.auth.workspaces &&
      !request.auth.workspaces.includes(workspaceId)
    ) {
      throw new Error('WORKSPACE_ACCESS_DENIED');
    }
    if (
      projectId &&
      (!request.auth.projects || !request.auth.projects.includes(projectId))
    ) {
      throw new Error('PROJECT_ACCESS_DENIED');
    }
  }
}
