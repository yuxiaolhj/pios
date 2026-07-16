import { SurveyFreezeController } from './survey-freeze.controller';

describe('SurveyFreezeController identity precedence', () => {
  const originalPersistence = process.env.PIOS_PERSISTENCE;

  afterEach(() => {
    if (originalPersistence === undefined) delete process.env.PIOS_PERSISTENCE;
    else process.env.PIOS_PERSISTENCE = originalPersistence;
  });

  it('uses JWT sub instead of client actorId in PostgreSQL mode', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const service = {
      freezePackageVersion: jest.fn().mockResolvedValue({ id: 'freeze-1' }),
    };
    const controller = new SurveyFreezeController(service as never);

    await controller.freeze(
      'version-1',
      { actorId: 'client-actor', reason: 'approved' },
      { auth: { sub: 'jwt-actor' } },
    );

    expect(service.freezePackageVersion).toHaveBeenCalledWith(
      'version-1',
      'jwt-actor',
      'approved',
    );
  });

  it('fails closed without a verified JWT subject in PostgreSQL mode', async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    const service = { freezePackageVersion: jest.fn() };
    const controller = new SurveyFreezeController(service as never);

    await expect(
      controller.freeze(
        'version-1',
        { actorId: 'client-actor', reason: 'approved' },
        {},
      ),
    ).rejects.toThrow('IDENTITY_CONTEXT_REQUIRED');
    expect(service.freezePackageVersion).not.toHaveBeenCalled();
  });
});
