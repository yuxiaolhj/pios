import { Inject, Injectable } from '@nestjs/common';
import type { DesignHandoffStore } from './design-handoff.store';

export const DESIGN_HANDOFF_APPLICATION_PORT = Symbol('DESIGN_HANDOFF_APPLICATION_PORT');

export interface DesignHandoffApplicationPort {
  createPackage: DesignHandoffStore['createPackage'];
  getPackage: DesignHandoffStore['getPackage'];
  createBrief: DesignHandoffStore['createBrief'];
}

@Injectable()
export class DesignHandoffService {
  constructor(
    @Inject(DESIGN_HANDOFF_APPLICATION_PORT)
    private readonly repository: DesignHandoffApplicationPort,
  ) {}

  createPackage(input: Parameters<DesignHandoffStore['createPackage']>[0]) {
    return this.repository.createPackage(input);
  }

  getPackage(packageId: string) {
    return this.repository.getPackage(packageId);
  }

  createBrief(
    packageId: string,
    input: Parameters<DesignHandoffStore['createBrief']>[1],
  ) {
    return this.repository.createBrief(packageId, input);
  }
}
