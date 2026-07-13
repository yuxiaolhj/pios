import pg from 'pg';

const { Client } = pg;
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required for postgres smoke tests');
  process.exit(2);
}

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const smokePackageId = '00000000-0000-4000-8000-000000000071';
const smokeBriefId = '00000000-0000-4000-8000-000000000072';
const smokeWorkspaceId = '00000000-0000-4000-8000-000000000073';
const smokeProjectId = '00000000-0000-4000-8000-000000000074';
const smokeActorId = '00000000-0000-4000-8000-000000000075';

try {
  const required = [
    'customer_workspaces', 'projects', 'locations', 'carriers',
    'survey_activities', 'visits', 'packages', 'package_versions',
    'freezes', 'idempotency_keys', 'digital_assets', 'asset_versions',
    'visit_assets', 'visit_measurements', 'design_packages', 'design_briefs',
  ];

  const result = await client.query(
    'SELECT table_name FROM information_schema.tables WHERE table_schema = $1',
    ['public'],
  );
  const actual = new Set(result.rows.map((row) => row.table_name));
  for (const table of required) {
    if (!actual.has(table)) throw new Error('MISSING_TABLE:' + table);
  }

  const columns = await client.query(
    'SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = $1 AND table_name = ANY($2::text[])',
    ['public', ['design_packages', 'design_briefs']],
  );
  const actualColumns = new Set(
    columns.rows.map((row) => `${row.table_name}.${row.column_name}`),
  );
  for (const column of [
    'design_packages.workspace_id', 'design_packages.project_id',
    'design_packages.source_version_ids', 'design_packages.protected_content',
    'design_briefs.design_package_id', 'design_briefs.original_content',
    'design_briefs.derived_summary', 'design_briefs.ai_generated',
  ]) {
    if (!actualColumns.has(column)) throw new Error('MISSING_COLUMN:' + column);
  }

  const trigger = await client.query(
    'SELECT 1 FROM pg_trigger WHERE tgname = $1',
    ['package_versions_immutable_after_freeze'],
  );
  if (trigger.rowCount !== 1) throw new Error('MISSING_FREEZE_TRIGGER');

  let rejectedEmptySource = false;
  try {
    await client.query(
      'INSERT INTO design_packages (id, workspace_id, project_id, source_version_ids, intended_designer_id, scope, created_by) VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7)',
      [
        '00000000-0000-4000-8000-000000000079',
        smokeWorkspaceId,
        smokeProjectId,
        '[]',
        smokeActorId,
        'invalid-empty-source',
        smokeActorId,
      ],
    );
  } catch {
    rejectedEmptySource = true;
  }
  if (!rejectedEmptySource) throw new Error('EMPTY_SOURCE_VERSION_ACCEPTED');

  await client.query(
    'INSERT INTO design_packages (id, workspace_id, project_id, source_version_ids, intended_designer_id, scope, protected_content, created_by) VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7::jsonb, $8)',
    [
      smokePackageId, smokeWorkspaceId, smokeProjectId, '["frozen-version-1"]',
      smokeActorId, 'smoke-test', '{"protected":true}', smokeActorId,
    ],
  );
  await client.query(
    'INSERT INTO design_briefs (id, design_package_id, source_version_ids, original_content, derived_summary, created_by) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5, $6)',
    [
      smokeBriefId, smokePackageId, '["frozen-version-1"]',
      '{"protected":true}', 'smoke brief', smokeActorId,
    ],
  );

  let rejectedFalseAiFlag = false;
  try {
    await client.query(
      'INSERT INTO design_briefs (id, design_package_id, source_version_ids, original_content, derived_summary, ai_generated, created_by) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5, $6, $7)',
      [
        '00000000-0000-4000-8000-000000000078', smokePackageId,
        '["frozen-version-1"]', '{"protected":true}',
        'invalid smoke brief', false, smokeActorId,
      ],
    );
  } catch {
    rejectedFalseAiFlag = true;
  }
  if (!rejectedFalseAiFlag) throw new Error('AI_GENERATED_FALSE_ACCEPTED');

  const visible = await client.query(
    'SELECT count(*)::int AS count FROM design_packages WHERE id = $1 AND workspace_id = $2 AND project_id = $3',
    [smokePackageId, smokeWorkspaceId, smokeProjectId],
  );
  if (visible.rows[0].count !== 1) throw new Error('SCOPED_PACKAGE_NOT_VISIBLE');

  const wrongWorkspace = await client.query(
    'SELECT count(*)::int AS count FROM design_packages WHERE id = $1 AND workspace_id = $2 AND project_id = $3',
    [smokePackageId, '00000000-0000-4000-8000-000000000076', smokeProjectId],
  );
  if (wrongWorkspace.rows[0].count !== 0) throw new Error('CROSS_WORKSPACE_DATA_VISIBLE');

  const wrongProject = await client.query(
    'SELECT count(*)::int AS count FROM design_briefs b INNER JOIN design_packages p ON p.id = b.design_package_id WHERE b.id = $1 AND p.workspace_id = $2 AND p.project_id = $3',
    [smokeBriefId, smokeWorkspaceId, '00000000-0000-4000-8000-000000000077'],
  );
  if (wrongProject.rows[0].count !== 0) throw new Error('CROSS_PROJECT_DATA_VISIBLE');

  console.log('PostgreSQL smoke test passed');
} finally {
  await client.query('DELETE FROM design_briefs WHERE design_package_id = $1', [smokePackageId]);
  await client.query('DELETE FROM design_packages WHERE id = $1', [smokePackageId]);
  await client.end();
}
