import { Body, Controller, Headers, Param, Post } from '@nestjs/common';
import { S3StorageService } from './s3-storage.service';

@Controller('storage')
export class StorageController {
  constructor(private readonly storage: S3StorageService) {}

  @Post('upload-intents')
  createUploadIntent(
    @Headers('x-workspace-id') workspaceId: string,
    @Body() body: { mimeType: string; byteSize?: number },
  ) {
    return this.storage.createUploadIntent({
      workspaceId,
      mimeType: body.mimeType,
      byteSize: body.byteSize,
    });
  }

  @Post('assets/:assetId/versions')
  registerAssetVersion(
    @Param('assetId') assetId: string,
    @Body() body: {
      storageKey: string;
      mimeType: string;
      byteSize?: number;
      contentHash?: string;
    },
  ) {
    return this.storage.registerAssetVersion({ assetId, ...body });
  }
}
