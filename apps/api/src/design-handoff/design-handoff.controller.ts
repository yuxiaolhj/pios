import { Body, Controller, Param, Post } from '@nestjs/common';
import { DesignHandoffStore } from './design-handoff.store';

@Controller()
export class DesignHandoffController {
  constructor(private readonly store: DesignHandoffStore) {}

  @Post('projects/:projectId/design-packages')
  createPackage(@Param('projectId') projectId: string, @Body() body: {
    sourceVersionIds: string[];
    intendedDesignerId: string;
    scope: string;
    protectedContent?: unknown;
  }) {
    return this.store.createPackage({ projectId, ...body });
  }

  @Post('design-packages/:packageId/briefs')
  createBrief(@Param('packageId') packageId: string, @Body() body: {
    sourceVersionIds: string[];
    originalContent: unknown;
    derivedSummary: string;
    openQuestions?: string[];
  }) {
    return this.store.createBrief(packageId, body);
  }
}
