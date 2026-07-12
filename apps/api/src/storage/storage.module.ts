import { Module } from '@nestjs/common';
import { PostgresAssetRepository } from './postgres-asset.repository';
import { StorageController } from './storage.controller';
import { S3StorageService } from './s3-storage.service';

@Module({
  controllers: [StorageController],
  providers: [PostgresAssetRepository, S3StorageService],
})
export class StorageModule {}
