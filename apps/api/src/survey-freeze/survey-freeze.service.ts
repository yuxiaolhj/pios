import { Inject, Injectable } from '@nestjs/common';
import { SURVEY_FREEZE_PORT, SurveyFreezePort } from './survey-freeze.port';
@Injectable()
export class SurveyFreezeService {
  constructor(@Inject(SURVEY_FREEZE_PORT) private readonly repository: SurveyFreezePort) {}
  createActivity(input: { projectId: string; purpose: string; ownerId: string; actorId?: string }) { return this.repository.createActivity(input); }
  recordVisit(input: { surveyActivityId: string; recorderId: string; occurredAt: string; notes?: string; actorId?: string }) { return this.repository.createVisit(input); }
  createPackageVersion(input: { packageId: string; manifestHash: string; sourceSnapshot?: Record<string, unknown>; actorId?: string }) { return this.repository.createPackageVersion({ ...input, sourceSnapshot: input.sourceSnapshot ?? {} }); }
  submitPackageVersion(id: string) { return this.repository.submitPackageVersion(id); }
  approvePackageVersion(id: string) { return this.repository.approvePackageVersion(id); }
  freezePackageVersion(id: string, actorId: string, reason: string) { return this.repository.freezePackageVersion(id, actorId, reason); }
}