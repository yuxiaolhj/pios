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
  ];

  const result = await client.query(
    'SELECT table_name FROM information_schema.tables WHERE table_schema = $1',
    ['public'],
  );
  const actual = new Set(result.rows.map((row) => row.table_name));
  for (const table of required) {
    if (!actual.has(table)) throw new Error('MISSING_TABLE:' + table);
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
