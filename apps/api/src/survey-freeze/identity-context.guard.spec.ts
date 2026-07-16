import { BadRequestException, ExecutionContext } from '@nestjs/common';
import { IdentityContextGuard } from './identity-context.guard';

function httpContext(headers: Record<string, string | undefined>) {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ method: 'POST', headers }),
    }),
  } as unknown as ExecutionContext;
}

describe('IdentityContextGuard', () => {
  const originalPersistence = process.env.PIOS_PERSISTENCE;

  beforeEach(() => {
    process.env.PIOS_PERSISTENCE = 'postgres';
  });

  afterEach(() => {
    if (originalPersistence === undefined) delete process.env.PIOS_PERSISTENCE;
    else process.env.PIOS_PERSISTENCE = originalPersistence;
  });

  it('accepts a workspace header without a client actor header', () => {
    expect(
      new IdentityContextGuard().canActivate(
        httpContext({ 'x-workspace-id': 'workspace-1' }),
      ),
    ).toBe(true);
  });

  it('rejects a PostgreSQL mutation without workspace context', () => {
    try {
      new IdentityContextGuard().canActivate(httpContext({}));
      fail('expected workspace context to be required');
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toMatchObject({
        code: 'IDENTITY_CONTEXT_REQUIRED',
      });
    }
  });
});
