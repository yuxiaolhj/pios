import { Body, Controller, Headers, Param, Post, Req } from '@nestjs/common';
import { S3StorageService } from './s3-storage.service';

type AuthenticatedRequest = { auth?: { sub?: string } };

@Controller('storage')
export class StorageController {
  constructor(private readonly storage: S3StorageService) {}

  @Post('upload-intents')
  createUploadIntent(
    @Headers('x-workspace-id') workspaceId: string,
    @Body() body: { mimeType: string; byteSize?: number },
  ) {
    return this.storage.createUploadIntent({ workspaceId, mimeType: body.mimeType, byteSize: body.byteSize });
  }

  @Post('assets/:assetId/versions')
  registerAssetVersion(
    @Req() request: AuthenticatedRequest,
    @Headers('x-workspace-id') workspaceId: string,
    @Param('assetId') assetId: string,
    @Body() body: {
      visitId?: string;
      storageKey: string;
      mimeType: string;
      byteSize?: number;
      contentHash?: string;
      assetClass?: string;
    },
  ) {
    return this.storage.registerAssetVersion({
      assetId,
      visitId: body.visitId,
      workspaceId,
      actorId: request.auth?.sub,
      assetClass: body.assetClass ?? 'site_photo',
      storageKey: body.storageKey,
      mimeType: body.mimeType,
      byteSize: body.byteSize,
      contentHash: body.contentHash,
    });
  }
}
