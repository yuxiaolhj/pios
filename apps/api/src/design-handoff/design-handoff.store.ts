import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class DesignHandoffStore {
  private readonly packages = new Map<string, unknown>();
  private readonly briefs = new Map<string, unknown>();

  createPackage(input: {
    projectId: string;
    sourceVersionIds: string[];
    intendedDesignerId: string;
    scope: string;
    protectedContent?: unknown;
  }) {
    if (!input.sourceVersionIds.length) throw new Error('FROZEN_SOURCE_REQUIRED');
    const record = {
      id: randomUUID(),
      ...input,
      status: 'draft',
      createdAt: new Date().toISOString(),
    };
    this.packages.set(record.id, record);
    return record;
  }

  createBrief(packageId: string, input: {
    sourceVersionIds: string[];
    originalContent: unknown;
    derivedSummary: string;
    openQuestions?: string[];
  }) {
    if (!this.packages.has(packageId)) throw new Error('DESIGN_PACKAGE_NOT_FOUND');
    const brief = {
      id: randomUUID(),
      designPackageId: packageId,
      ...input,
      status: 'draft',
      aiGenerated: true,
      createdAt: new Date().toISOString(),
    };
    this.briefs.set(brief.id, brief);
    return brief;
  }
}
