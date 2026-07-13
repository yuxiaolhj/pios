const required = [
  'PIOS_PERSISTENCE', 'PIOS_DESIGN_HANDOFF_PROVIDER', 'DATABASE_URL',
  'AUTH_JWKS_URL', 'AUTH_ISSUER', 'AUTH_AUDIENCE',
];
const missing = required.filter((name) => !process.env[name]);
if (missing.length > 0) {
  throw new Error('Integration test configuration is incomplete: ' + missing.join(', '));
}
if (process.env.PIOS_PERSISTENCE !== 'postgres' || process.env.PIOS_DESIGN_HANDOFF_PROVIDER !== 'postgres') {
  throw new Error('Integration provider flags must be set to postgres');
}
for (const name of ['DATABASE_URL', 'AUTH_JWKS_URL', 'AUTH_ISSUER']) {
  try { new URL(process.env[name]); }
  catch { throw new Error(name + ' must be a valid URL'); }
}
if (process.env.AUTH_AUDIENCE.trim().length === 0) throw new Error('AUTH_AUDIENCE must not be empty');
if (process.argv.includes('--check-jwks')) {
  const response = await fetch(process.env.AUTH_JWKS_URL);
  if (!response.ok) throw new Error('AUTH_JWKS_URL returned HTTP ' + response.status);
  const payload = await response.json();
  if (!Array.isArray(payload.keys) || payload.keys.length === 0) throw new Error('AUTH_JWKS_URL must return a non-empty JWKS');
}
console.log('Integration test configuration is present and well-formed.');