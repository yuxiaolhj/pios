import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { IdempotencyKeyGuard } from '../src/survey-freeze/idempotency-key.guard';

describe('Survey to Freeze', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalGuards(new IdempotencyKeyGuard());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('requires an Idempotency-Key for mutations', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/projects/project-1/survey-activities')
      .send({ purpose: 'test', ownerId: 'actor-1' })
      .expect(400);
  });

  it('executes the survey to freeze state chain', async () => {
    const activity = await request(app.getHttpServer())
      .post('/api/v1/projects/project-1/survey-activities')
      .set({ 'Idempotency-Key': 'e2e-activity-0001' })
      .send({ purpose: 'test', ownerId: 'actor-1' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/survey-activities/' + activity.body.id + '/visits')
      .set({ 'Idempotency-Key': 'e2e-visit-0001' })
      .send({ recorderId: 'actor-1', occurredAt: new Date().toISOString() })
      .expect(201);

    const version = await request(app.getHttpServer())
      .post('/api/v1/packages/package-1/versions')
      .set({ 'Idempotency-Key': 'e2e-version-0001' })
      .send({
        manifestHash: 'hash-1',
        sourceSnapshot: { manifestItems: [{ id: 'item-1' }], exceptions: [] },
      })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/submit')
      .set({ 'Idempotency-Key': 'e2e-submit-0001' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/approve')
      .set({ 'Idempotency-Key': 'e2e-approve-0001' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/freeze')
      .set({ 'Idempotency-Key': 'e2e-freeze-0001' })
      .send({ actorId: 'actor-1', reason: 'e2e' })
      .expect(201);
  });
});
