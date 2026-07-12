import {
  FreezeRecord,
  PackageVersion,
  SurveyActivity,
  Visit,
} from './survey-freeze.types';

export type MaybePromise<T> = T | Promise<T>;

export interface SurveyFreezePort {
  createActivity(input: {
    projectId: string;
    purpose: string;
    ownerId: string;
  }): MaybePromise<SurveyActivity>;

  createVisit(input: {
    surveyActivityId: string;
    recorderId: string;
    occurredAt: string;
    notes?: string;
  }): MaybePromise<Visit>;

  createPackageVersion(input: {
    packageId: string;
    manifestHash: string;
    sourceSnapshot: Record<string, unknown>;
  }): MaybePromise<PackageVersion>;

  submitPackageVersion(id: string): MaybePromise<PackageVersion>;
  approvePackageVersion(id: string): MaybePromise<PackageVersion>;
  freezePackageVersion(
    id: string,
    actorId: string,
    reason: string,
  ): MaybePromise<FreezeRecord>;
}

export const SURVEY_FREEZE_PORT = Symbol('SURVEY_FREEZE_PORT');
