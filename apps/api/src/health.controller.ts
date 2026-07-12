import { Controller, Get } from '@nestjs/common';
import { assertPostgresConfiguration, persistenceMode } from './survey-freeze/persistence.config';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'pios-api',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  ready() {
    assertPostgresConfiguration();
    return {
      status: 'ready',
      service: 'pios-api',
      persistence: persistenceMode(),
      timestamp: new Date().toISOString(),
    };
  }
}
