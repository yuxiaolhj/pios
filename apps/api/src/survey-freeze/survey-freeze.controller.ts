import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { resolveException } from './package-amendment';
import { validatePackageSnapshot } from './package-validation';
import { SurveyFreezeService } from './survey-freeze.service';
import { persistenceMode } from './persistence.config';

type AuthenticatedRequest = { auth?: { sub?: string } };
@Controller()
export class SurveyFreezeController {
  constructor(private readonly service: SurveyFreezeService) {}
  @Post('projects/:projectId/survey-activities')
  createActivity(@Param('projectId') projectId: string, @Body() body: { purpose: string; ownerId: string }, @Req() request: AuthenticatedRequest = {}) {
    return this.service.createActivity({ projectId, purpose: body.purpose, ownerId: body.ownerId, actorId: this.postgresActor(request) });
  }
  @Post('survey-activities/:activityId/visits')
  recordVisit(@Param('activityId') activityId: string, @Body() body: { recorderId: string; occurredAt: string; notes?: string }, @Req() request: AuthenticatedRequest) {
    return this.service.recordVisit({ surveyActivityId: activityId, ...body, actorId: this.postgresActor(request) });
  }
  @Post('packages/:packageId/versions')
  createPackageVersion(@Param('packageId') packageId: string, @Body() body: { manifestHash: string; sourceSnapshot?: Record<string, unknown> }, @Req() request: AuthenticatedRequest) {
    return this.service.createPackageVersion({ packageId, ...body, actorId: this.postgresActor(request) });
  }
  @Post('packages/:packageId/versions/amend')
  createAmendedVersion(@Param('packageId') packageId: string, @Body() body: { manifestHash: string; sourceSnapshot: Record<string, unknown> }, @Req() request: AuthenticatedRequest) {
    return this.service.createPackageVersion({ packageId, ...body, actorId: this.postgresActor(request) });
  }
  @Post('package-versions/validate')
  validate(@Body() body: { sourceSnapshot: Record<string, unknown> }) { return validatePackageSnapshot(body.sourceSnapshot); }
  @Post('package-versions/amend-preview')
  amendPreview(@Req() request: AuthenticatedRequest, @Body() body: { sourceSnapshot: Record<string, unknown>; exceptionIndex: number; reason: string }) {
    if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    return resolveException(body.sourceSnapshot, body.exceptionIndex, { actorId: request.auth.sub, reason: body.reason });
  }
  @Post('package-versions/:versionId/submit')
  submit(@Param('versionId') versionId: string) { return this.service.submitPackageVersion(versionId); }
  @Post('package-versions/:versionId/approve')
  approve(@Param('versionId') versionId: string) { return this.service.approvePackageVersion(versionId); }
  @Post('package-versions/:versionId/freeze')
  freeze(@Param('versionId') versionId: string, @Body() body: { actorId?: string; reason: string }, @Req() request: AuthenticatedRequest) {
    const actorId = persistenceMode() === 'postgres' ? this.postgresActor(request) : body.actorId;
    if (!actorId) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    return this.service.freezePackageVersion(versionId, actorId, body.reason);
  }
  private postgresActor(request: AuthenticatedRequest) {
    if (persistenceMode() !== 'postgres') return undefined;
    if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    return request.auth.sub;
  }
}