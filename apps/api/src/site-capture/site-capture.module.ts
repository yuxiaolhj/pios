import { Module } from '@nestjs/common';
import { SiteCaptureController } from './site-capture.controller';
import { SiteCaptureStore } from './site-capture.store';

@Module({
  controllers: [SiteCaptureController],
  providers: [SiteCaptureStore],
})
export class SiteCaptureModule {}
