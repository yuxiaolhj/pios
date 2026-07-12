import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DatabaseHealthService } from './database-health.service';
import { assertPostgresConfiguration, persistenceMode } from './survey-freeze/persistence.config';

@Controller('health')
export class HealthController {
  constructor(private readonly database: DatabaseHealthService) {}

  @Get()
  check() {
    return {
      status: 'ok',
      service: 'pios-api',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  async ready() {
    assertPostgresConfiguration();
    try {
      if (!(await this.database.check())) {
        throw new Error('DATABASE_NOT_READY');
      }
    } catch {
      throw new ServiceUnavailableException('DATABASE_NOT_READY');
    }
    return {
      status: 'ready',
      service: 'pios-api',
      persistence: persistenceMode(),
      timestamp: new Date().toISOString(),
    };
  }
}
