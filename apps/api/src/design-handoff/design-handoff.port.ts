import { DesignBrief, DesignPackage } from './design-handoff.types';

export const DESIGN_HANDOFF_PORT = Symbol('DESIGN_HANDOFF_PORT');

export interface DesignHandoffPort {
  createPackage(input: {
    workspaceId: string;
    projectId: string;
    sourceVersionIds: string[];
    intendedDesignerId: string;
    scope: string;
    protectedContent?: unknown;
    actorId: string;
  }): Promise<DesignPackage>;
  createBrief(input: {
    packageId: string;
    sourceVersionIds: string[];
    originalContent: unknown;
    derivedSummary: string;
    openQuestions?: string[];
    actorId: string;
  }): Promise<DesignBrief>;
  getPackage(input: {
    workspaceId: string;
    projectId: string;
    packageId: string;
  }): Promise<DesignPackage | null>;
  listBriefs(input: {
    workspaceId: string;
    projectId: string;
    packageId: string;
  }): Promise<DesignBrief[]>;
}
