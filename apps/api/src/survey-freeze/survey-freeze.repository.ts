import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { FreezeRecord, PackageVersion, SurveyActivity, Visit } from './survey-freeze.types';
import { SurveyFreezePort } from './survey-freeze.port';
import { validatePackageSnapshot } from './package-validation';

@Injectable()
export class SurveyFreezeRepository implements SurveyFreezePort {
  private readonly activities = new Map<string, SurveyActivity>();
  private readonly visits = new Map<string, Visit>();
  private readonly packageVersions = new Map<string, PackageVersion>();
  private readonly freezes = new Map<string, FreezeRecord>();

  createActivity(input: Omit<SurveyActivity, 'id' | 'status'>): SurveyActivity {
    const activity = { ...input, id: randomUUID(), status: 'planned' as const };
    this.activities.set(activity.id, activity);
    return activity;
  }
  createVisit(input: Omit<Visit, 'id'>): Visit {
    if (!this.activities.has(input.surveyActivityId)) throw new Error('SURVEY_ACTIVITY_NOT_FOUND');
    const visit = { ...input, id: randomUUID() };
    this.visits.set(visit.id, visit);
    return visit;
  }
  createPackageVersion(input: Omit<PackageVersion, 'id' | 'versionNumber' | 'status'>): PackageVersion {
    const versions = [...this.packageVersions.values()].filter((v) => v.packageId === input.packageId);
    const version = { ...input, id: randomUUID(), versionNumber: versions.length + 1, status: 'draft' as const };
    this.packageVersions.set(version.id, version);
    return version;
  }
  submitPackageVersion(id: string): PackageVersion {
    const version = this.requireVersion(id);
    if (version.status !== 'draft') throw new Error('INVALID_PACKAGE_VERSION_STATE');
    version.status = 'review';
    return version;
  }
  approvePackageVersion(id: string): PackageVersion {
    const version = this.requireVersion(id);
    if (version.status !== 'review') throw new Error('INVALID_PACKAGE_VERSION_STATE');
    const validation = validatePackageSnapshot(version.sourceSnapshot);
    if (!validation.valid) throw new Error(validation.findings[0].code);
    version.status = 'approved';
    return version;
  }
  freezePackageVersion(id: string, actorId: string, reason: string): FreezeRecord {
    const version = this.requireVersion(id);
    if (version.status !== 'approved') throw new Error('PACKAGE_VERSION_NOT_APPROVED');
    if ([...this.freezes.values()].some((freeze) => freeze.packageVersionId === id)) throw new Error('PACKAGE_VERSION_ALREADY_FROZEN');
    version.status = 'frozen';
    const freeze = { id: randomUUID(), packageVersionId: id, actorId, reason, frozenAt: new Date().toISOString() };
    this.freezes.set(freeze.id, freeze);
    return freeze;
  }
  private requireVersion(id: string): PackageVersion {
    const version = this.packageVersions.get(id);
    if (!version) throw new Error('PACKAGE_VERSION_NOT_FOUND');
    return version;
  }
}