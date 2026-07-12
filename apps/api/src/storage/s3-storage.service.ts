import { Injectable } from '@nestjs/common';
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'node:crypto';
import { persistenceMode } from '../survey-freeze/persistence.config';
import { PostgresAssetRepository } from './postgres-asset.repository';

@Injectable()
export class S3StorageService {
  private readonly bucket = process.env.S3_BUCKET;
  private readonly client = new S3Client({
    region: process.env.S3_REGION ?? 'auto',
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    credentials: process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
      ? { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY }
      : undefined,
  });

  constructor(private readonly assets: PostgresAssetRepository) {}

  async createUploadIntent(input: { workspaceId: string; mimeType: string; byteSize?: number }) {
    if (!this.bucket) throw new Error('S3_BUCKET_REQUIRED');
    if (!input.mimeType.startsWith('image/')) throw new Error('UNSUPPORTED_ASSET_TYPE');
    if (input.byteSize && input.byteSize > 50 * 1024 * 1024) throw new Error('ASSET_TOO_LARGE');
    const key = input.workspaceId + '/site-assets/' + randomUUID();
    const command = new PutObjectCommand({ Bucket: this.bucket, Key: key, ContentType: input.mimeType });
    const uploadUrl = await getSignedUrl(this.client, command, { expiresIn: 600 });
    return { key, uploadUrl, expiresIn: 600, mimeType: input.mimeType };
  }

  async registerAssetVersion(input: {
    assetId: string;
    visitId?: string;
    workspaceId?: string;
    actorId?: string;
    assetClass?: string;
    storageKey: string;
    mimeType: string;
    byteSize?: number;
    contentHash?: string;
  }) {
    if (!this.bucket) throw new Error('S3_BUCKET_REQUIRED');
    const remote = await this.client.send(new HeadObjectCommand({ Bucket: this.bucket, Key: input.storageKey }));
    if (!remote.ContentType?.startsWith('image/')) throw new Error('UNSUPPORTED_ASSET_TYPE');
    if (input.byteSize !== undefined && remote.ContentLength !== input.byteSize) throw new Error('ASSET_SIZE_MISMATCH');

    const result = {
      assetId: input.assetId,
      assetVersionId: randomUUID(),
      visitId: input.visitId,
      storageKey: input.storageKey,
      mimeType: remote.ContentType,
      byteSize: remote.ContentLength,
      contentHash: input.contentHash,
      status: 'registered',
    };
    if (persistenceMode() === 'postgres') {
      if (!input.workspaceId || !input.actorId || !input.visitId) throw new Error('IDENTITY_AND_VISIT_CONTEXT_REQUIRED');
      const persisted = await this.assets.registerVersion({
        ...result,
        workspaceId: input.workspaceId,
        assetClass: input.assetClass ?? 'site_photo',
        actorId: input.actorId,
        mimeType: remote.ContentType,
      });
      await this.assets.attachToVisit(input.visitId, persisted.id);
      return persisted;
    }
    return result;
  }
}
