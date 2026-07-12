import { Module } from '@nestjs/common';
import { PostgresSiteCaptureRepository } from './postgres-site-capture.repository';
import { SiteCaptureController } from './site-capture.controller';
import { SiteCaptureStore } from './site-capture.store';

@Module({
  controllers: [SiteCaptureController],
  providers: [SiteCaptureStore, PostgresSiteCaptureRepository],
})
export class SiteCaptureModule {}
