import { Module } from '@nestjs/common';
import { DesignHandoffController } from './design-handoff.controller';
import { DesignHandoffStore } from './design-handoff.store';

@Module({
  controllers: [DesignHandoffController],
  providers: [DesignHandoffStore],
})
export class DesignHandoffModule {}
