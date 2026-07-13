import { Injectable } from '@nestjs/common';
import { DesignHandoffService, DesignHandoffApplicationPort } from './design-handoff.service';
import { DesignHandoffStore } from './design-handoff.store';

@Injectable()
export class MemoryDesignHandoffApplicationAdapter
  implements DesignHandoffApplicationPort
{
  constructor(private readonly store: DesignHandoffStore) {}

  createPackage(input: Parameters<DesignHandoffStore['createPackage']>[0]) {
    return this.store.createPackage(input);
  }

  getPackage(packageId: string) {
    return this.store.getPackage(packageId);
  }

  createBrief(
    packageId: string,
    input: Parameters<DesignHandoffStore['createBrief']>[1],
  ) {
    return this.store.createBrief(packageId, input);
  }
}
