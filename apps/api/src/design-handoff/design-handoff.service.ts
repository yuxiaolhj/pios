import { Inject, Injectable } from '@nestjs/common';
import type { DesignBrief, DesignPackage } from './design-handoff.types';
import type {
  DesignBriefRecord,
  DesignHandoffStore,
  DesignPackageRecord,
} from './design-handoff.store';

export const DESIGN_HANDOFF_APPLICATION_PORT = Symbol('DESIGN_HANDOFF_APPLICATION_PORT');

type StorePackageInput = Parameters<DesignHandoffStore['createPackage']>[0];
type StoreBriefInput = Parameters<DesignHandoffStore['createBrief']>[1];

export type MaybePromise<T> = T | Promise<T>;
export type DesignHandoffPackageResult =
  | DesignPackageRecord
  | DesignPackage
  | null;
export type DesignHandoffBriefResult = DesignBriefRecord | DesignBrief;

export type DesignHandoffPackageApplicationInput = StorePackageInput & {
  workspaceId?: string;
  actorId?: string;
};

export type DesignHandoffBriefApplicationInput = Omit<
  StoreBriefInput,
  'openQuestions'
> & {
  openQuestions?: string[];
  workspaceId?: string;
  projectId?: string;
  actorId?: string;
};

export type DesignHandoffPackageLookupInput = {
  packageId: string;
  workspaceId?: string;
  projectId?: string;
};

export type DesignHandoffPackageLookup =
  | string
  | DesignHandoffPackageLookupInput;

export interface DesignHandoffApplicationPort {
  createPackage(
    input: DesignHandoffPackageApplicationInput,
  ): MaybePromise<DesignHandoffPackageResult>;
  getPackage(
    input: string,
  ): MaybePromise<DesignHandoffPackageResult>;
  getPackage(
    input: DesignHandoffPackageLookupInput,
  ): MaybePromise<DesignHandoffPackageResult>;
  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ): MaybePromise<DesignHandoffBriefResult>;
}

@Injectable()
export class DesignHandoffService {
  constructor(
    @Inject(DESIGN_HANDOFF_APPLICATION_PORT)
    private readonly repository: DesignHandoffApplicationPort,
  ) {}

  createPackage(input: DesignHandoffPackageApplicationInput) {
    return this.repository.createPackage(input);
  }

  getPackage(input: string): MaybePromise<DesignHandoffPackageResult>;
  getPackage(input: DesignHandoffPackageLookupInput): MaybePromise<DesignHandoffPackageResult>;
  getPackage(input: DesignHandoffPackageLookup) {
    return typeof input === 'string'
      ? this.repository.getPackage(input)
      : this.repository.getPackage(input);
  }

  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ) {
    return this.repository.createBrief(packageId, input);
  }
}
