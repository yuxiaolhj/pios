import { Inject, Injectable } from '@nestjs/common';
import { DesignBrief, DesignPackage } from './design-handoff.types';
import {
  DESIGN_HANDOFF_PORT,
  DesignHandoffPort,
} from './design-handoff.port';

export const DESIGN_HANDOFF_ASYNC_APPLICATION_PORT = Symbol(
  'DESIGN_HANDOFF_ASYNC_APPLICATION_PORT',
);

export interface AsyncDesignHandoffApplicationPort {
  createPackage(
    input: Parameters<DesignHandoffPort['createPackage']>[0],
  ): Promise<DesignPackage>;
  createBrief(
    input: Parameters<DesignHandoffPort['createBrief']>[0],
  ): Promise<DesignBrief>;
  getPackage(
    input: Parameters<DesignHandoffPort['getPackage']>[0],
  ): Promise<DesignPackage | null>;
  listBriefs(
    input: Parameters<DesignHandoffPort['listBriefs']>[0],
  ): Promise<DesignBrief[]>;
}

@Injectable()
export class PostgresDesignHandoffApplicationAdapter
  implements AsyncDesignHandoffApplicationPort
{
  constructor(
    @Inject(DESIGN_HANDOFF_PORT)
    private readonly repository: DesignHandoffPort,
  ) {}

  createPackage(
    input: Parameters<DesignHandoffPort['createPackage']>[0],
  ): Promise<DesignPackage> {
    return this.repository.createPackage(input);
  }

  createBrief(
    input: Parameters<DesignHandoffPort['createBrief']>[0],
  ): Promise<DesignBrief> {
    return this.repository.createBrief(input);
  }

  getPackage(
    input: Parameters<DesignHandoffPort['getPackage']>[0],
  ): Promise<DesignPackage | null> {
    return this.repository.getPackage(input);
  }

  listBriefs(
    input: Parameters<DesignHandoffPort['listBriefs']>[0],
  ): Promise<DesignBrief[]> {
    return this.repository.listBriefs(input);
  }
}
