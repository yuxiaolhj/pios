import { Inject, Injectable } from '@nestjs/common';
import type { DesignHandoffStore } from './design-handoff.store';

export const DESIGN_HANDOFF_APPLICATION_PORT = Symbol('DESIGN_HANDOFF_APPLICATION_PORT');

type StorePackageInput = Parameters<DesignHandoffStore['createPackage']>[0];
type StoreBriefInput = Parameters<DesignHandoffStore['createBrief']>[1];

export type MaybePromise<T> = T | Promise<T>;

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
  ): MaybePromise<ReturnType<DesignHandoffStore['createPackage']>>;
  getPackage(
    input: string,
  ): ReturnType<DesignHandoffStore['getPackage']>;
  getPackage(
    input: DesignHandoffPackageLookupInput,
  ): MaybePromise<ReturnType<DesignHandoffStore['getPackage']>>;
  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ): MaybePromise<ReturnType<DesignHandoffStore['createBrief']>>;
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

  getPackage(input: string): ReturnType<DesignHandoffStore['getPackage']>;
  getPackage(input: DesignHandoffPackageLookupInput): MaybePromise<ReturnType<DesignHandoffStore['getPackage']>>;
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
