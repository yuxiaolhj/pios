import { Injectable } from '@nestjs/common';
import {
  DesignHandoffApplicationPort,
  DesignHandoffBriefApplicationInput,
  DesignHandoffPackageApplicationInput,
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

  getPackage(packageId: string) {
    return this.store.getPackage(packageId);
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
