import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { WorkspaceAuthorizationGuard } from './auth/workspace-authorization.guard';
import { CommandPermissionGuard } from './auth/command-permission.guard';
import { IdempotencyKeyGuard } from './survey-freeze/idempotency-key.guard';
import { IdentityContextGuard } from './survey-freeze/identity-context.guard';
import { IdempotencyInterceptor } from './survey-freeze/idempotency.interceptor';
import { PostgresIdempotencyStore } from './survey-freeze/postgres-idempotency.store';
import { assertPostgresConfiguration, persistenceMode } from './survey-freeze/persistence.config';

async function bootstrap() {
  assertPostgresConfiguration();
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.useGlobalGuards(
    new JwtAuthGuard(),
    new WorkspaceAuthorizationGuard(),
    new CommandPermissionGuard(),
    new IdempotencyKeyGuard(),
    new IdentityContextGuard(),
  );

  if (persistenceMode() === 'postgres') {
    app.useGlobalInterceptors(
      new IdempotencyInterceptor(new PostgresIdempotencyStore()),
    );
  }

  app.enableShutdownHooks();
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}
void bootstrap();
