/**
 * The exact faf-cli arguments the extension runs. One place, so a test can run
 * the real bundled CLI with them: faf-cli 8.2.2 removed `sync --direction`, and
 * nothing caught it until a review (#6). See test/unit/cli-args.test.ts.
 */
export const FAF_ARGS = {
  init: ['init', '--yolo'],
  sync: ['sync'],
  dna: ['dna'],
} as const satisfies Record<string, readonly string[]>;

/**
 * The first thing faf printed, for a failure toast: faf states its reason on the
 * first line (e.g. why init won't write project.faf in this folder). Drops faf's
 * "faf: " prefix and caps the length; `null` when there's no output.
 */
export function fafReason(output: string, max = 400): string | null {
  const line = output
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l.length > 0);
  if (!line) {
    return null;
  }
  const text = line.replace(/^faf:\s*/, '');
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
