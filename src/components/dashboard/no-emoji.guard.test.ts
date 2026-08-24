import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The admin interface carries no emoji — they cheapen it and are off-brand.
 * Icons are restrained inline SVGs (see dash-icon.tsx); anything else is text.
 *
 * Matches pictographic emoji, dingbats, the emoji variation selector (U+FE0F)
 * and the zero-width joiner used in compound emoji. Deliberately EXCLUDES
 * typographic arrows (→ ←, U+2190–U+21FF) and the multiplication sign (×,
 * U+00D7) used for close buttons — those are punctuation, not emoji.
 */
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/u;

const ROOTS = ['src/app/admin', 'src/app/coach', 'src/components/dashboard'];
// Shared components that render inside the dashboard chrome.
const EXTRA_FILES = ['src/components/ui/toast.tsx'];

function walk(dir: string): string[] {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return [full];
  });
}

describe('the admin interface contains no emoji', () => {
  const files = [
    ...ROOTS.flatMap((r) => walk(join(process.cwd(), r))),
    ...EXTRA_FILES.map((f) => join(process.cwd(), f)),
  ].filter((f) => /\.(ts|tsx)$/.test(f) && !/\.(test|spec)\.[tj]sx?$/.test(f));

  it.each(files)('%s uses no emoji', (file) => {
    const contents = readFileSync(file, 'utf8');
    const offenders: string[] = [];
    contents.split('\n').forEach((line, i) => {
      if (EMOJI.test(line)) {
        const chars = [...line].filter((c) => EMOJI.test(c)).join(' ');
        offenders.push(`${i + 1}: ${chars} — ${line.trim().slice(0, 80)}`);
      }
    });
    expect(offenders, `emoji found in ${file}:\n${offenders.join('\n')}`).toEqual([]);
  });
});
