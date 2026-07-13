import pg from 'pg';

const { Client } = pg;
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required for postgres smoke tests');
  process.exit(2);
}

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  const required = [
    'customer_workspaces',
    'projects',
    'locations',
    'carriers',
    'survey_activities',
    'visits',
    'packages',
    'package_versions',
    'freezes',
    'idempotency_keys',
    'digital_assets',
    'asset_versions',
    'visit_assets',
    'visit_measurements',
    'design_packages',
    'design_briefs',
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
    'design_packages.workspace_id',
    'design_packages.project_id',
    'design_packages.source_version_ids',
    'design_packages.protected_content',
    'design_briefs.design_package_id',
    'design_briefs.original_content',
    'design_briefs.derived_summary',
    'design_briefs.ai_generated',
  ]) {
    if (!actualColumns.has(column)) throw new Error('MISSING_COLUMN:' + column);
  }

  const trigger = await client.query(
    'SELECT 1 FROM pg_trigger WHERE tgname = $1',
    ['package_versions_immutable_after_freeze'],
  );
  if (trigger.rowCount !== 1) throw new Error('MISSING_FREEZE_TRIGGER');

  console.log('PostgreSQL smoke test passed');
} finally {
  await client.end();
}
