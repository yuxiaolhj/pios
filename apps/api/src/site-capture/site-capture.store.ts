import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class SiteCaptureStore {
  private readonly measurements = new Map<string, unknown[]>();
  private readonly assets = new Map<string, unknown[]>();

  addMeasurement(visitId: string, input: {
    targetRef: string;
    value: number;
    unit: string;
    method: string;
    confidence?: string;
  }) {
    const record = { id: randomUUID(), visitId, ...input, confidence: input.confidence ?? 'observed' };
    this.measurements.set(visitId, [...(this.measurements.get(visitId) ?? []), record]);
    return record;
  }

  registerAsset(visitId: string, input: {
    assetId: string;
    assetVersionId: string;
    storageKey: string;
    contentHash?: string;
    mimeType: string;
    byteSize?: number;
  }) {
    const record = { id: randomUUID(), visitId, ...input, role: 'site_photo' };
    this.assets.set(visitId, [...(this.assets.get(visitId) ?? []), record]);
    return record;
  }
}
