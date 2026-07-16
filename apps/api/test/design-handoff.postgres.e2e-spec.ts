import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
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

const enabled = process.env.RUN_DESIGN_HANDOFF_API_E2E === 'true' ? describe : describe.skip;

enabled('PostgreSQL Design Handoff API', () => {
  let app: INestApplication;
  let jwksServer: ReturnType<typeof createServer>;
  let database: Client;
  const workspaceId = '00000000-0000-4000-8000-0000000000a1';
  const projectId = '00000000-0000-4000-8000-0000000000a2';
  const actorId = '00000000-0000-4000-8000-0000000000a3';
  const sourceVersionId = '00000000-0000-4000-8000-0000000000a4';
  const surveyPackageId = '00000000-0000-4000-8000-0000000000a6';
  const designerId = '00000000-0000-4000-8000-0000000000a5';

  beforeAll(async () => {
    process.env.PIOS_PERSISTENCE = 'postgres';
    process.env.DATABASE_URL = 'postgresql://postgres@localhost:5432/postgres';
    const { privateKey, publicKey } = await generateKeyPair('RS256');
    const kid = 'pios-design-handoff-e2e-key';
    const jwk = (await exportJWK(publicKey)) as JWK & { alg?: string; kid?: string; use?: string };
    Object.assign(jwk, { alg: 'RS256', kid, use: 'sig' });
    jwksServer = createServer((req, res) => {
      if (req.url !== '/.well-known/jwks.json') { res.statusCode = 404; res.end(); return; }
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ keys: [jwk] }));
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
      permissions: ['project:write'],
    }).setProtectedHeader({ alg: 'RS256', kid }).setSubject(actorId)
      .setIssuer(issuer).setAudience('pios-api').setIssuedAt()
      .setExpirationTime('5m').sign(privateKey);
    process.env.TEST_DESIGN_HANDOFF_TOKEN = token;
    database = new Client({ connectionString: process.env.DATABASE_URL });
    await database.connect();
    await database.query('INSERT INTO customer_workspaces (id, name, created_by) VALUES ($1, $2, $3)', [workspaceId, 'Design Handoff E2E', actorId]);
    await database.query('INSERT INTO projects (id, workspace_id, name, owner_id, created_by) VALUES ($1, $2, $3, $4, $5)', [projectId, workspaceId, 'Design Handoff project', actorId, actorId]);
    await database.query('INSERT INTO packages (id, project_id, package_type, created_by) VALUES ($1, $2, $3, $4)', [surveyPackageId, projectId, 'survey', actorId]);
    await database.query('INSERT INTO package_versions (id, package_id, version_number, manifest_hash, source_snapshot, status, created_by, frozen_at, frozen_by) VALUES ($1, $2, 1, $3, $4::jsonb, \'frozen\', $5, now(), $5)', [sourceVersionId, surveyPackageId, 'design-handoff-source', JSON.stringify({ manifestItems: [{ id: 'item-1' }], exceptions: [] }), actorId]);
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalGuards(new JwtAuthGuard(), new WorkspaceAuthorizationGuard(), new CommandPermissionGuard(), new IdempotencyKeyGuard(), new IdentityContextGuard());
    app.useGlobalInterceptors(new IdempotencyInterceptor(new PostgresIdempotencyStore()));
    await app.init();
  });

  afterAll(() => {
    jwksServer?.closeAllConnections();
    jwksServer?.close();
    delete process.env.TEST_DESIGN_HANDOFF_TOKEN;
  });

  it('creates a design package and brief from a frozen source version with JWT-owned audit identity', async () => {
    const headers = {
      Authorization: 'Bearer ' + process.env.TEST_DESIGN_HANDOFF_TOKEN,
      'X-Workspace-Id': workspaceId,
    };
    const designPackage = await request(app.getHttpServer())
      .post('/api/v1/projects/' + projectId + '/design-packages')
      .set({ ...headers, 'Idempotency-Key': 'design-handoff-package-1' })
      .send({ sourceVersionIds: [sourceVersionId], intendedDesignerId: designerId, scope: 'approved wall visualization', protectedContent: { text: 'immutable source' } })
      .expect(201);
    expect(designPackage.body.sourceVersionIds).toEqual([sourceVersionId]);

    const brief = await request(app.getHttpServer())
      .post('/api/v1/design-packages/' + designPackage.body.id + '/briefs')
      .set({ ...headers, 'Idempotency-Key': 'design-handoff-brief-1' })
      .send({ sourceVersionIds: [sourceVersionId], originalContent: { title: 'Approved design' }, derivedSummary: 'Use the approved source without rewriting protected content.', openQuestions: ['Confirm material'] })
      .expect(201);
    expect(brief.body.sourceVersionIds).toEqual([sourceVersionId]);
    expect(brief.body.aiGenerated).toBe(true);

    const stored = await database.query('SELECT id, created_by AS "createdBy" FROM design_packages WHERE project_id = $1 ORDER BY created_at DESC LIMIT 1', [projectId]);
    expect(stored.rows[0].createdBy).toBe(actorId);
    const storedBrief = await database.query('SELECT created_by AS "createdBy" FROM design_briefs WHERE design_package_id = $1', [stored.rows[0].id]);
    expect(storedBrief.rows[0].createdBy).toBe(actorId);
  });
});
