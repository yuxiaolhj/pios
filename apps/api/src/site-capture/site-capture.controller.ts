import { Body, Controller, Param, Post } from '@nestjs/common';
import { SiteCaptureStore } from './site-capture.store';

@Controller('visits')
export class SiteCaptureController {
  constructor(private readonly store: SiteCaptureStore) {}

  @Post(':visitId/measurements')
  addMeasurement(
    @Param('visitId') visitId: string,
    @Body() body: {
      targetRef: string;
      value: number;
      unit: string;
      method: string;
      confidence?: string;
    },
  ) {
    return this.store.addMeasurement(visitId, body);
  }

  @Post(':visitId/assets')
  registerAsset(
    @Param('visitId') visitId: string,
    @Body() body: {
      assetId: string;
      assetVersionId: string;
      storageKey: string;
      contentHash?: string;
      mimeType: string;
      byteSize?: number;
    },
  ) {
    return this.store.registerAsset(visitId, body);
  }
}
