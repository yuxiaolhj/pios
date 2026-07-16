import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  ConflictException,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PostgresIdempotencyStore } from './postgres-idempotency.store';

@Injectable()
export class IdempotencyInterceptor implements NestInterceptor {
  constructor(private readonly store: PostgresIdempotencyStore) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{
      method: string;
      body: unknown;
      headers: Record<string, string | undefined>;
      auth?: { sub?: string };
    }>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return next.handle();

    const key = request.headers['idempotency-key'];
    const workspaceId = request.headers['x-workspace-id'];
    const actorId = request.auth?.sub;
    if (!key || !workspaceId || !actorId) return next.handle();

    const requestHash = createHash('sha256')
      .update(JSON.stringify({ method: request.method, body: request.body ?? null }))
      .digest('hex');

    return new Observable((subscriber) => {
      void (async () => {
        const existing = await this.store.find({ workspaceId, actorId, key });
        if (existing) {
          if (existing.requestHash !== requestHash) {
            subscriber.error(new ConflictException('IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST'));
            return;
          }
          subscriber.next(existing.responseBody);
          subscriber.complete();
          return;
        }

        next.handle().pipe(
          tap((response) => {
            void this.store.save({
              workspaceId,
              actorId,
              key,
              requestHash,
              commandName: request.method,
              responseStatus: 200,
              responseBody: response,
            });
          }),
        ).subscribe(subscriber);
      })().catch((error) => subscriber.error(error));
    });
  }
}
