import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { IdempotencyKeyGuard } from './survey-freeze/idempotency-key.guard';
import { IdempotencyInterceptor } from './survey-freeze/idempotency.interceptor';
import { PostgresIdempotencyStore } from './survey-freeze/postgres-idempotency.store';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.useGlobalGuards(new IdempotencyKeyGuard());

  if (process.env.PIOS_PERSISTENCE === 'postgres') {
    app.useGlobalInterceptors(
      new IdempotencyInterceptor(new PostgresIdempotencyStore()),
    );
  }

  app.enableShutdownHooks();
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}
void bootstrap();
