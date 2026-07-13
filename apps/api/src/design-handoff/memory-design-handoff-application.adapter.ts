import { Injectable } from '@nestjs/common';
import {
  DesignHandoffApplicationPort,
  DesignHandoffBriefApplicationInput,
  DesignHandoffPackageApplicationInput,
  DesignHandoffPackageLookup,
  DesignHandoffPackageLookupInput,
} from './design-handoff.service';
import { DesignHandoffStore } from './design-handoff.store';

@Injectable()
export class MemoryDesignHandoffApplicationAdapter
  implements DesignHandoffApplicationPort
{
  constructor(private readonly store: DesignHandoffStore) {}

  createPackage(input: DesignHandoffPackageApplicationInput) {
    const { workspaceId: _workspaceId, actorId: _actorId, ...storeInput } = input;
    return this.store.createPackage(storeInput);
  }

  getPackage(input: string): ReturnType<DesignHandoffStore['getPackage']>;
  getPackage(input: DesignHandoffPackageLookupInput): ReturnType<DesignHandoffStore['getPackage']>;
  getPackage(input: DesignHandoffPackageLookup) {
    return this.store.getPackage(typeof input === 'string' ? input : input.packageId);
  }

  createBrief(packageId: string, input: DesignHandoffBriefApplicationInput) {
    const {
      workspaceId: _workspaceId,
      projectId: _projectId,
      actorId: _actorId,
      ...storeInput
    } = input;
    return this.store.createBrief(packageId, {
      ...storeInput,
      openQuestions: input.openQuestions ?? [],
    });
  }
}
