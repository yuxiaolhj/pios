import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import type {
  DesignHandoffApplicationPort,
  DesignHandoffBriefApplicationInput,
  DesignHandoffPackageApplicationInput,
  DesignHandoffPackageLookupInput,
} from './design-handoff.service';
import { DesignHandoffPort } from './design-handoff.port';
import { PostgresDesignHandoffRepository } from './postgres-design-handoff.repository';
import type { DesignPackage } from './design-handoff.types';

export const DESIGN_HANDOFF_ASYNC_APPLICATION_PORT = Symbol(
  'DESIGN_HANDOFF_ASYNC_APPLICATION_PORT',
);

@Injectable()
export class PostgresDesignHandoffApplicationAdapter
  implements DesignHandoffApplicationPort, OnModuleDestroy
{
  constructor(
    @Inject(PostgresDesignHandoffRepository)
    private readonly repository: DesignHandoffPort,
  ) {}

  createPackage(input: DesignHandoffPackageApplicationInput) {
    return this.repository.createPackage(
      input as Parameters<DesignHandoffPort['createPackage']>[0],
    );
  }

  createBrief(input: {
    packageId: string;
    sourceVersionIds: string[];
    originalContent: unknown;
    derivedSummary: string;
    openQuestions?: string[];
    actorId: string;
  }): ReturnType<DesignHandoffPort['createBrief']>;
  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ): ReturnType<DesignHandoffPort['createBrief']>;
  createBrief(
    packageOrId:
      | string
      | {
          packageId: string;
          sourceVersionIds: string[];
          originalContent: unknown;
          derivedSummary: string;
          openQuestions?: string[];
          actorId: string;
        },
    input?: DesignHandoffBriefApplicationInput,
  ) {
    if (typeof packageOrId !== 'string') {
      return this.repository.createBrief(packageOrId);
    }
    if (!input?.workspaceId || !input.projectId || !input.actorId) {
      throw new Error('POSTGRES_AUTH_CONTEXT_REQUIRED');
    }
    return this.repository.createBrief({
      packageId: packageOrId,
      sourceVersionIds: input.sourceVersionIds,
      originalContent: input.originalContent,
      derivedSummary: input.originalContent,
      derivedSummary: input.derivedSummary,
      openQuestions: input.openQuestions ?? [],
      actorId: input.actorId,
    });
  }

  getPackage(input: string): Promise<DesignPackage | null>;
  getPackage(
    input: DesignHandoffPackageLookupInput,
  ): ReturnType<DesignHandoffPort['getPackage']>;
  getPackage(input: string | DesignHandoffPackageLookupInput) {
    if (typeof input === 'string') {
      throw new Error('WORKSPACE_CONTEXT_REQUIRED');
    }
    if (!input.workspaceId) {
      throw new Error('WORKSPACE_CONTEXT_REQUIRED');
    }
    if (input.projectId) {
      return this.repository.getPackage({
        packageId: input.packageId,
        workspaceId: input.workspaceId,
        projectId: input.projectId,
      });
    }
    if ('getPackageForWorkspace' in this.repository) {
      return (
        this.repository as DesignHandoffPort & {
          getPackageForWorkspace(input: {
            workspaceId: string;
            packageId: string;
          }): ReturnType<DesignHandoffPort['getPackage']>;
        }
      ).getPackageForWorkspace({
        workspaceId: input.workspaceId,
        packageId: input.packageId,
      });
    }
    throw new Error('PROJECT_CONTEXT_REQUIRED');
  }

  listBriefs(
    input: Parameters<DesignHandoffPort['listBriefs']>[0],
  ) {
    return this.repository.listBriefs(input);
  }

  async onModuleDestroy() {
    const destroyable = this.repository as DesignHandoffPort & {
      onModuleDestroy?: () => Promise<void>;
    };
    await destroyable.onModuleDestroy?.();
  }
}
