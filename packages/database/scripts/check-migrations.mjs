import { readdir } from 'node:fs/promises';

const files = (await readdir(new URL('../migrations/', import.meta.url)))
  .filter((name) => name.endsWith('.sql'))
  .sort();

if (files.length === 0 || files[0] !== '0001_mvp_survey_freeze.sql') {
  throw new Error('MVP migration is missing or incorrectly named');
}

console.log(files.join('\n'));
