import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { persistenceMode } from '../survey-freeze/persistence.config';
import { PostgresSiteCaptureRepository } from './postgres-site-capture.repository';
import { SiteCaptureStore } from './site-capture.store';

type AuthenticatedRequest = { auth?: { sub?: string } };

@Controller('visits')
export class SiteCaptureController {
  constructor(
    private readonly store: SiteCaptureStore,
    private readonly postgres: PostgresSiteCaptureRepository,
  ) {}

  @Post(':visitId/measurements')
  addMeasurement(
    @Req() request: AuthenticatedRequest,
    @Param('visitId') visitId: string,
    @Body() body: {
      targetRef: string;
      value: number;
      unit: string;
      method: string;
      confidence?: string;
    },
  ) {
    if (persistenceMode() === 'postgres') {
      if (!request.auth?.sub) throw new Error('IDENTITY_CONTEXT_REQUIRED');
      return this.postgres.addMeasurement({
        visitId,
        targetRef: body.targetRef,
        value: body.value,
        unit: body.unit,
        method: body.method,
        confidence: body.confidence ?? 'observed',
        actorId: request.auth.sub,
      });
    }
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
