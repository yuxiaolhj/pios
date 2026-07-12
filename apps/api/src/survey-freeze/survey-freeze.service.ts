import { Injectable } from '@nestjs/common';
import { SurveyFreezeRepository } from './survey-freeze.repository';

@Injectable()
export class SurveyFreezeService {
  constructor(private readonly repository: SurveyFreezeRepository) {}

  createActivity(input: { projectId: string; purpose: string; ownerId: string }) {
    return this.repository.createActivity(input);
  }

  recordVisit(input: { surveyActivityId: string; recorderId: string; occurredAt: string; notes?: string }) {
    return this.repository.createVisit(input);
  }

  createPackageVersion(input: { packageId: string; manifestHash: string; sourceSnapshot?: Record<string, unknown> }) {
    return this.repository.createPackageVersion({
      ...input,
      sourceSnapshot: input.sourceSnapshot ?? {},
    });
  }

  submitPackageVersion(id: string) {
    return this.repository.submitPackageVersion(id);
  }

  approvePackageVersion(id: string) {
    return this.repository.approvePackageVersion(id);
  }

  freezePackageVersion(id: string, input: { actorId: string; reason: string }) {
    return this.repository.freezePackageVersion(id, input.actorId, input.reason);
  }
}
