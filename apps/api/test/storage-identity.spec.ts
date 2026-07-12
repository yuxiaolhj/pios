import { StorageController } from '../src/storage/storage.controller';
import { S3StorageService } from '../src/storage/s3-storage.service';

describe('StorageController identity attribution', () => {
  it('passes jwt subject as actor identity', async () => {
    const storage = {
      registerAssetVersion: jest.fn().mockResolvedValue({ status: 'registered' }),
    } as unknown as S3StorageService;
    const controller = new StorageController(storage);

    await controller.registerAssetVersion(
      { auth: { sub: 'actor-from-jwt' } },
      'workspace-1',
      'asset-1',
      {
        storageKey: 'workspace-1/site-assets/file',
        mimeType: 'image/jpeg',
        byteSize: 10,
        assetClass: 'site_photo',
      },
    );

    expect(storage.registerAssetVersion).toHaveBeenCalledWith(expect.objectContaining({
      actorId: 'actor-from-jwt',
      workspaceId: 'workspace-1',
      assetId: 'asset-1',
    }));
  });

  it('does not accept actor id from the request body', async () => {
    const storage = {
      registerAssetVersion: jest.fn().mockResolvedValue({ status: 'registered' }),
    } as unknown as S3StorageService;
    const controller = new StorageController(storage);

    await controller.registerAssetVersion(
      { auth: { sub: 'actor-from-jwt' } },
      'workspace-1',
      'asset-1',
      {
        storageKey: 'workspace-1/site-assets/file',
        mimeType: 'image/jpeg',
        actorId: 'spoofed-actor',
      } as never,
    );

    expect(storage.registerAssetVersion).toHaveBeenCalledWith(expect.objectContaining({
      actorId: 'actor-from-jwt',
    }));
  });
});
