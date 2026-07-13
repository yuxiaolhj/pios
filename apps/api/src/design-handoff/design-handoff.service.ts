import { Inject, Injectable } from '@nestjs/common';
import type { DesignHandoffStore } from './design-handoff.store';

export const DESIGN_HANDOFF_APPLICATION_PORT = Symbol('DESIGN_HANDOFF_APPLICATION_PORT');

type StorePackageInput = Parameters<DesignHandoffStore['createPackage']>[0];
type StoreBriefInput = Parameters<DesignHandoffStore['createBrief']>[1];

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

export interface DesignHandoffApplicationPort {
  createPackage(
    input: DesignHandoffPackageApplicationInput,
  ): ReturnType<DesignHandoffStore['createPackage']>;
  getPackage(
    packageId: string,
  ): ReturnType<DesignHandoffStore['getPackage']>;
  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ): ReturnType<DesignHandoffStore['createBrief']>;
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

  getPackage(packageId: string) {
    return this.repository.getPackage(packageId);
  }

  createBrief(
    packageId: string,
    input: DesignHandoffBriefApplicationInput,
  ) {
    return this.repository.createBrief(packageId, input);
  }
}
