import pg from 'pg';

const { Client } = pg;
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required for survey freeze conformance');
  process.exit(2);
}

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const ids = {
  workspace: '00000000-0000-4000-8000-000000000081',
  project: '00000000-0000-4000-8000-000000000082',
  activity: '00000000-0000-4000-8000-000000000083',
  visit: '00000000-0000-4000-8000-000000000084',
  package: '00000000-0000-4000-8000-000000000085',
  version: '00000000-0000-4000-8000-000000000086',
  actor: '00000000-0000-4000-8000-000000000087',
};

try {
  await client.query('BEGIN');
  await client.query('INSERT INTO customer_workspaces (id, name, created_by) VALUES ($1, $2, $3)', [ids.workspace, 'survey freeze smoke', ids.actor]);
  await client.query('INSERT INTO projects (id, workspace_id, name, owner_id, created_by) VALUES ($1, $2, $3, $4, $5)', [ids.project, ids.workspace, 'survey freeze smoke', ids.actor, ids.actor]);
  await client.query('INSERT INTO survey_activities (id, project_id, purpose, owner_id, created_by) VALUES ($1, $2, $3, $4, $5)', [ids.activity, ids.project, 'smoke', ids.actor, ids.actor]);
  await client.query('INSERT INTO visits (id, survey_activity_id, recorder_id, occurred_at, created_by) VALUES ($1, $2, $3, now(), $4)', [ids.visit, ids.activity, ids.actor, ids.actor]);
  await client.query('INSERT INTO packages (id, project_id, package_type, created_by) VALUES ($1, $2, $3, $4)', [ids.package, ids.project, 'survey', ids.actor]);
  await client.query('INSERT INTO package_versions (id, package_id, version_number, manifest_hash, source_snapshot, created_by) VALUES ($1, $2, 1, $3, $4::jsonb, $5)', [ids.version, ids.package, 'smoke-manifest', '{"purpose":"smoke","workspaceId":"00000000-0000-4000-8000-000000000081"}', ids.actor]);
  await client.query('COMMIT');

  const submitted = await client.query('UPDATE package_versions SET status = $1, submitted_at = now() WHERE id = $2 AND status = $3 RETURNING status', ['review', ids.version, 'draft']);
  if (submitted.rowCount !== 1 || submitted.rows[0].status !== 'review') throw new Error('SUBMIT_FAILED');

  const approved = await client.query('UPDATE package_versions SET status = $1, approved_at = now() WHERE id = $2 AND status = $3 RETURNING status', ['approved', ids.version, 'review']);
  if (approved.rowCount !== 1 || approved.rows[0].status !== 'approved') throw new Error('APPROVE_FAILED');

  await client.query('BEGIN');
  await client.query('UPDATE package_versions SET status = $1, frozen_at = now(), frozen_by = $2 WHERE id = $3 AND status = $4', ['frozen', ids.actor, ids.version, 'approved']);
  await client.query('INSERT INTO freezes (id, package_version_id, actor_id, reason) VALUES (gen_random_uuid(), $1, $2, $3)', [ids.version, ids.actor, 'smoke conformance']);
  await client.query('COMMIT');

  let rejectedMutation = false;
  try {
    await client.query('UPDATE package_versions SET manifest_hash = $1 WHERE id = $2', ['tampered', ids.version]);
  } catch {
    rejectedMutation = true;
  }
  if (!rejectedMutation) throw new Error('FROZEN_VERSION_MUTABLE');

  const frozen = await client.query('SELECT status, frozen_by, source_snapshot FROM package_versions WHERE id = $1', [ids.version]);
  if (frozen.rowCount !== 1 || frozen.rows[0].status !== 'frozen' || frozen.rows[0].frozen_by !== ids.actor || frozen.rows[0].source_snapshot.purpose !== 'smoke') {
    throw new Error('FROZEN_VERSION_CONTEXT_INVALID');
  }

  console.log('PostgreSQL survey freeze conformance passed');
} finally {
  await client.query('DELETE FROM freezes WHERE package_version_id = $1', [ids.version]);
  await client.query('DELETE FROM package_versions WHERE id = $1', [ids.version]);
  await client.query('DELETE FROM packages WHERE id = $1', [ids.package]);
  await client.query('DELETE FROM visits WHERE id = $1', [ids.visit]);
  await client.query('DELETE FROM survey_activities WHERE id = $1', [ids.activity]);
  await client.query('DELETE FROM projects WHERE id = $1', [ids.project]);
  await client.query('DELETE FROM customer_workspaces WHERE id = $1', [ids.workspace]);
  await client.end();
}
