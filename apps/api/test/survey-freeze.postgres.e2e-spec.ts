import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { createServer } from 'node:http';
import { AddressInfo } from 'node:net';
import { Client } from 'pg';
import { exportJWK, generateKeyPair, SignJWT, type JWK } from 'jose';
import { AppModule } from '../src/app.module';
import { JwtAuthGuard } from '../src/auth/jwt-auth.guard';
import { WorkspaceAuthorizationGuard } from '../src/auth/workspace-authorization.guard';
import { CommandPermissionGuard } from '../src/auth/command-permission.guard';
import { IdentityContextGuard } from '../src/survey-freeze/identity-context.guard';
import { IdempotencyKeyGuard } from '../src/survey-freeze/idempotency-key.guard';
import { IdempotencyInterceptor } from '../src/survey-freeze/idempotency.interceptor';
import { PostgresIdempotencyStore } from '../src/survey-freeze/postgres-idempotency.store';

const postgresApiE2E = process.env.RUN_POSTGRES_API_E2E === 'true' ? describe : describe.skip;

postgresApiE2E('PostgreSQL Survey Freeze API', () => {
  let app: INestApplication;
  let jwksServer: ReturnType<typeof createServer>;
  let database: Client;

  const workspaceId = '00000000-0000-4000-8000-000000000091';
  const projectId = '00000000-0000-4000-8000-000000000092';
  const packageId = '00000000-0000-4000-8000-000000000093';
  const jwtActor = '00000000-0000-4000-8000-000000000094';

  beforeAll(async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.DATABASE_URL = 'postgresql://postgres@localhost:5432/postgres';
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const kid = 'pios-postgres-api-e2e-key';
    const jwk = (await exportJWK(publicKey)) as JWK & { alg?: string; kid?: string; use?: string };
    jwk.alg = 'RS256';
    jwk.kid = kid;
    jwk.use = 'sig';

    jwksServer = createServer((request, response) => {
      if (request.url !== '/.well-known/jwks.json') {
        response.statusCode = 404;
        response.end();
        return;
      }
      response.setHeader('content-type', 'application/json');
      response.end(JSON.stringify({ keys: [jwk] }));
    });
    await new Promise<void>((resolve) => jwksServer.listen(0, '127.0.0.1', resolve));
    const { port } = jwksServer.address() as AddressInfo;
    const issuer = 'http://127.0.0.1:' + port;
    process.env.AUTH_JWKS_URL = issuer + '/.well-known/jwks.json';
    process.env.AUTH_ISSUER = issuer;
    process.env.AUTH_AUDIENCE = 'pios-api';

    const token = await new SignJWT({
      workspaces: [workspaceId],
      projects: [projectId],
      permissions: ['survey:write', 'package:write', 'package:approve', 'package:freeze'],
    })
      .setProtectedHeader({ alg: 'RS256', kid })
      .setSubject(jwtActor)
      .setIssuer(issuer)
      .setAudience('pios-api')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);

    process.env.TEST_POSTGRES_API_TOKEN = token;
    database = new Client({ connectionString: process.env.DATABASE_URL });
    await database.connect();
    await database.query('INSERT INTO customer_workspaces (id, name, created_by) VALUES ($1, $2, $3)', [workspaceId, 'API E2E workspace', jwtActor]);
    await database.query('INSERT INTO projects (id, workspace_id, name, owner_id, created_by) VALUES ($1, $2, $3, $4, $5)', [projectId, workspaceId, 'API E2E project', jwtActor, jwtActor]);
    await database.query('INSERT INTO packages (id, project_id, package_type, created_by) VALUES ($1, $2, $3, $4)', [packageId, projectId, 'survey', jwtActor]);

    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalGuards(
      new JwtAuthGuard(),
      new WorkspaceAuthorizationGuard(),
      new CommandPermissionGuard(),
      new IdempotencyKeyGuard(),
      new IdentityContextGuard(),
    );
    app.useGlobalInterceptors(new IdempotencyInterceptor(new PostgresIdempotencyStore()));
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
    await database?.query('DELETE FROM freezes WHERE package_version_id IN (SELECT id FROM package_versions WHERE package_id = $1)', [packageId]);
    await database?.query('DELETE FROM idempotency_keys WHERE workspace_id = $1', [workspaceId]);
    await database?.query('DELETE FROM packages WHERE id = $1', [packageId]);
    await database?.query('DELETE FROM projects WHERE id = $1', [projectId]);
    await database?.query('DELETE FROM customer_workspaces WHERE id = $1', [workspaceId]);
    await database?.end();
    await new Promise<void>((resolve, reject) => jwksServer?.close((error) => (error ? reject(error) : resolve())));
    delete process.env.TEST_POSTGRES_API_TOKEN;
  });

  it('runs the authenticated survey-to-freeze API flow with JWT-owned actor identity', async () => {
    const token = process.env.TEST_POSTGRES_API_TOKEN as string;
    const headers = {
      Authorization: 'Bearer ' + token,
      'X-Workspace-Id': workspaceId,
    };

    const activity = await request(app.getHttpServer())
      .post('/api/v1/projects/' + projectId + '/survey-activities')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-activity-1' })
      .send({ purpose: 'API E2E', ownerId: jwtActor })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/survey-activities/' + activity.body.id + '/visits')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-visit-1' })
      .send({ recorderId: jwtActor, occurredAt: new Date().toISOString() })
      .expect(201);

    const version = await request(app.getHttpServer())
      .post('/api/v1/packages/' + packageId + '/versions')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-version-1' })
      .send({ manifestHash: 'api-e2e-hash', sourceSnapshot: { manifestItems: [{ id: 'item-1' }], exceptions: [] } })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/submit')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-submit-1' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/approve')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-approve-1' })
      .expect(201);

    const frozen = await request(app.getHttpServer())
      .post('/api/v1/package-versions/' + version.body.id + '/freeze')
      .set({ ...headers, 'Idempotency-Key': 'api-e2e-freeze-1' })
      .send({ actorId: 'client-supplied-actor', reason: 'API E2E freeze' })
      .expect(201);

    expect(frozen.body.actorId).toBe(jwtActor);
    const stored = await database.query('SELECT actor_id AS "actorId" FROM freezes WHERE package_version_id = $1', [version.body.id]);
    expect(stored.rows[0].actorId).toBe(jwtActor);
  });
});
