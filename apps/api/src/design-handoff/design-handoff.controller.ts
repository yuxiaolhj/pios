import { Body, Controller, Headers, Param, Post, Req } from '@nestjs/common';
import { assertAuthorizationContext } from '../auth/authorization-context';
import { persistenceMode } from '../persistence.config';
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
    const lookup =
      persistenceMode() === 'postgres'
        ? this.service.getPackage({ packageId, workspaceId })
        : this.service.getPackage(packageId);

    if (lookup instanceof Promise) {
      return lookup.then((designPackage) =>
        this.createBriefWithPackage(
          packageId,
          workspaceId,
          request,
          body,
          designPackage,
        ),
      );
    }
    return this.createBriefWithPackage(
      packageId,
      workspaceId,
      request,
      body,
      lookup,
    );
  }

  private createBriefWithPackage(
    packageId: string,
    workspaceId: string | undefined,
    request: AuthenticatedRequest,
    body: {
      sourceVersionIds: string[];
      originalContent: unknown;
      derivedSummary: string;
      openQuestions?: string[];
    },
    designPackage: { projectId: string } | null,
  ) {
    if (!designPackage) throw new Error('DESIGN_PACKAGE_NOT_FOUND');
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
    assertAuthorizationContext(request.auth, { workspaceId, projectId });
  }
}
