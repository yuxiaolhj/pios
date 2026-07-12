import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { resolveException } from './package-amendment';
import { validatePackageSnapshot } from './package-validation';
import { SurveyFreezeService } from './survey-freeze.service';

type AuthenticatedRequest = { auth?: { sub?: string } };

@Controller()
export class SurveyFreezeController {
  constructor(private readonly service: SurveyFreezeService) {}

  @Post('projects/:projectId/survey-activities')
  createActivity(@Param('projectId') projectId: string, @Body() body: { purpose: string; ownerId: string }) {
    return this.service.createActivity({ projectId, purpose: body.purpose, ownerId: body.ownerId });
  }

  @Post('survey-activities/:activityId/visits')
  recordVisit(@Param('activityId') activityId: string, @Body() body: { recorderId: string; occurredAt: string; notes?: string }) {
    return this.service.recordVisit({ surveyActivityId: activityId, ...body });
  }

  @Post('packages/:packageId/versions')
  createPackageVersion(@Param('packageId') packageId: string, @Body() body: { manifestHash: string; sourceSnapshot?: Record<string, unknown> }) {
    return this.service.createPackageVersion({ packageId, ...body });
  }

  @Post('packages/:packageId/versions/amend')
  createAmendedVersion(@Param('packageId') packageId: string, @Body() body: { manifestHash: string; sourceSnapshot: Record<string, unknown> }) {
    return this.service.createPackageVersion({ packageId, manifestHash: body.manifestHash, sourceSnapshot: body.sourceSnapshot });
  }

  @Post('package-versions/validate')
  validate(@Body() body: { sourceSnapshot: Record<string, unknown> }) {
    return validatePackageSnapshot(body.sourceSnapshot);
  }

  @Post('package-versions/amend-preview')
  amendPreview(@Req() request: AuthenticatedRequest, @Body() body: { sourceSnapshot: Record<string, unknown>; exceptionIndex: number; reason: string }) {
    if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
    return resolveException(body.sourceSnapshot, body.exceptionIndex, { actorId: request.auth.sub, reason: body.reason });
  }

  @Post('package-versions/:versionId/submit')
  submit(@Param('versionId') versionId: string) {
    return this.service.submitPackageVersion(versionId);
  }

  @Post('package-versions/:versionId/approve')
  approve(@Param('versionId') versionId: string) {
    return this.service.approvePackageVersion(versionId);
  }

  @Post('package-versions/:versionId/freeze')
  freeze(@Param('versionId') versionId: string, @Body() body: { actorId: string; reason: string }) {
    return this.service.freezePackageVersion(versionId, body);
  }
}