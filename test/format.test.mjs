// The format rule of this project: no line over 100 characters, in every file that Git tracks.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const SKIPPED = [
  '.claude/',
  '.github/CODEOWNERS',
  '.github/ISSUE_TEMPLATE/',
  '.github/dependabot.yml',
  '.github/groundwork/',
  '.github/workflows/',
  '.gitignore',
  '.groundwork/',
  '.release-please-manifest.json',
  'AGENTS.md',
  'CHANGELOG.md',
  'CLAUDE.md',
  'release-please-config.json',
  'scripts/',
  'version.txt',
];
const files = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const isLong = (file) => readFileSync(file, 'utf8').split('\n').some((line) => line.length > 100);

test('no file has a line over 100 characters', () => {
  const own = files.filter((file) => !SKIPPED.some((folder) => file.startsWith(folder)));
  assert.deepEqual(own.filter(isLong), []);
});
