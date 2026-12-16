/**
 * The bundled faf-cli accepts the exact arguments the extension runs (#6).
 * faf-cli 8.2.2 removed `sync --direction`; the extension kept sending it and
 * every Sync failed, with no test noticing. This runs the real dist/cli.js.
 */
import { describe, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { FAF_ARGS, fafReason } from '../../src/faf/args';

const cliJs = join(dirname(createRequire(import.meta.url).resolve('faf-cli')), 'cli.js');
const faf = (args: readonly string[], cwd: string) =>
  spawnSync('node', [cliJs, ...args], { cwd, encoding: 'utf8', timeout: 60_000 });

describe('the bundled faf-cli takes the extension’s arguments', () => {
  test('init, then sync, then dna, in a fresh project', () => {
    const dir = mkdtempSync(join(tmpdir(), 'faf-vscode-args-'));
    try {
      writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'args-probe', version: '1.0.0' }));
      const init = faf(FAF_ARGS.init, dir);
      expect(init.status).toBe(0);
      expect(existsSync(join(dir, 'project.faf'))).toBe(true);

      const sync = faf(FAF_ARGS.sync, dir);
      expect(`${sync.stdout}${sync.stderr}`).not.toContain('unknown option');
      expect(sync.status).toBe(0);
      expect(existsSync(join(dir, 'CLAUDE.md'))).toBe(true);

      const dna = faf(FAF_ARGS.dna, dir);
      expect(`${dna.stdout}${dna.stderr}`).not.toContain('unknown option');
      expect(dna.status).toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 120_000);
});

describe('fafReason', () => {
  test('first non-empty line, without the faf: prefix', () => {
    expect(fafReason('\n\nfaf: /x is inside the git repo /r, so faf did not create project.faf there.\n  cd …')).toBe(
      '/x is inside the git repo /r, so faf did not create project.faf there.',
    );
    expect(fafReason('project.faf already exists. Use --new for a fresh one.')).toBe(
      'project.faf already exists. Use --new for a fresh one.',
    );
  });

  test('empty output gives null; long lines are capped', () => {
    expect(fafReason('')).toBeNull();
    expect(fafReason('   \n  ')).toBeNull();
    expect(fafReason('a'.repeat(500), 20)).toHaveLength(20);
  });
});
