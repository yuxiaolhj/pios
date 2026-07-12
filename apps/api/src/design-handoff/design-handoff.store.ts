import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export type DesignPackageRecord = {
  id: string;
  projectId: string;
  sourceVersionIds: string[];
  intendedDesignerId: string;
  scope: string;
  protectedContent?: unknown;
  status: 'draft';
  createdAt: string;
};

export type DesignBriefRecord = {
  id: string;
  designPackageId: string;
  sourceVersionIds: string[];
  originalContent: unknown;
  derivedSummary: string;
  openQuestions: string[];
  status: 'draft';
  aiGenerated: true;
  createdAt: string;
};

@Injectable()
export class DesignHandoffStore {
  private readonly packages = new Map<string, DesignPackageRecord>();
  private readonly briefs = new Map<string, DesignBriefRecord>();

  createPackage(input: Omit<DesignPackageRecord, 'id' | 'status' | 'createdAt'>) {
    if (!input.sourceVersionIds.length) throw new Error('FROZEN_SOURCE_REQUIRED');
    if (!input.intendedDesignerId.trim() || !input.scope.trim()) throw new Error('DESIGN_PACKAGE_FIELDS_REQUIRED');
    const record: DesignPackageRecord = {
      id: randomUUID(),
      ...input,
      status: 'draft',
      createdAt: new Date().toISOString(),
    };
    this.packages.set(record.id, record);
    return record;
  }

  getPackage(packageId: string) {
    const record = this.packages.get(packageId);
    if (!record) throw new Error('DESIGN_PACKAGE_NOT_FOUND');
    return record;
  }

  createBrief(packageId: string, input: Omit<DesignBriefRecord, 'id' | 'designPackageId' | 'status' | 'aiGenerated' | 'createdAt'>) {
    this.getPackage(packageId);
    if (!input.sourceVersionIds.length) throw new Error('FROZEN_SOURCE_REQUIRED');
    if (!input.derivedSummary.trim()) throw new Error('DERIVED_SUMMARY_REQUIRED');
    const brief: DesignBriefRecord = {
      id: randomUUID(),
      designPackageId: packageId,
      ...input,
      openQuestions: input.openQuestions ?? [],
      status: 'draft',
      aiGenerated: true,
      createdAt: new Date().toISOString(),
    };
    this.briefs.set(brief.id, brief);
    return brief;
  }

  listBriefs(packageId: string) {
    this.getPackage(packageId);
    return [...this.briefs.values()].filter((brief) => brief.designPackageId === packageId);
  }
}
