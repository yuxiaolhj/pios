import { Injectable, OnModuleDestroy } from '@nestjs/common';
import type {
  DesignHandoffApplicationPort,
  DesignHandoffBriefApplicationInput,
  DesignHandoffPackageApplicationInput,
  DesignHandoffPackageLookupInput,
} from './design-handoff.service';
import { DesignHandoffPort } from './design-handoff.port';

export const DESIGN_HANDOFF_ASYNC_APPLICATION_PORT = Symbol(
  'DESIGN_HANDOFF_ASYNC_APPLICATION_PORT',
);

@Injectable()
export class PostgresDesignHandoffApplicationAdapter
  implements DesignHandoffApplicationPort, OnModuleDestroy
{
  constructor(private readonly repository: DesignHandoffPort) {}

  createPackage(input: DesignHandoffPackageApplicationInput) {
    if (!input.workspaceId || !input.actorId) {
      throw new Error('POSTGRES_AUTH_CONTEXT_REQUIRED');
    }
    return this.repository.createPackage({
      workspaceId: input.workspaceId,
      projectId: input.projectId,
      sourceVersionIds: input.sourceVersionIds,
      intendedDesignerId: input.intendedDesignerId,
      scope: input.scope,
      protectedContent: input.protectedContent,
      actorId: input.actorId,
    });
  }

  getPackage(input: string): never {
    throw new Error('WORKSPACE_CONTEXT_REQUIRED');
  }

  getPackage(input: DesignHandoffPackageLookupInput) {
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
          }): Promise<Awaited<ReturnType<DesignHandoffPort['getPackage']>>>;
        }
      ).getPackageForWorkspace({
        workspaceId: input.workspaceId,
        packageId: input.packageId,
      });
    }
    throw new Error('PROJECT_CONTEXT_REQUIRED');
  }

  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ) {
    if (!input.workspaceId || !input.projectId || !input.actorId) {
      throw new Error('POSTGRES_AUTH_CONTEXT_REQUIRED');
    }
    return this.repository.createBrief({
      packageId,
      sourceVersionIds: input.sourceVersionIds,
      originalContent: input.originalContent,
      derivedSummary: input.derivedSummary,
      openQuestions: input.openQuestions ?? [],
      actorId: input.actorId,
    });
  }

  async onModuleDestroy() {
    const destroyable = this.repository as DesignHandoffPort & {
      onModuleDestroy?: () => Promise<void>;
    };
    await destroyable.onModuleDestroy?.();
  }
}
