import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('writes one review line of 1..140 characters, deterministically', () => {
  const outs = [0, 1].map(() => {
    const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
    const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
      encoding: 'utf8',
    });
    assert.equal(run.status, 0, run.stderr);
    return readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  });
  assert.equal(outs[0], outs[1], 'both runs identical');
  const characters = [...outs[0]].length;
  assert.ok(characters >= 1 && characters <= 140, `${characters} characters`);
  assert.ok(outs[0].trim().length > 0, 'not only whitespace');
  assert.ok(!/[\r\n]/.test(outs[0]), 'single line');
  assert.match(outs[0], /alarm/i);
});
