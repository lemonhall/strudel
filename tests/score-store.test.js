import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { afterEach, describe, expect, test } from 'vitest';
import { createScoreStore } from '../server/score-store.js';

let tempRoot;

afterEach(async () => {
  if (tempRoot) {
    await rm(tempRoot, { force: true, recursive: true });
    tempRoot = undefined;
  }
});

async function makeStore() {
  tempRoot = await mkdtemp(join(tmpdir(), 'strudel-score-store-'));
  return createScoreStore({ rootDir: tempRoot });
}

describe('score store', () => {
  test('saves scores as readable files on disk and lists metadata', async () => {
    const store = await makeStore();

    const saved = await store.saveScore({
      title: 'Lemon Uncle Groove',
      code: 'setcps(0.82)\ns("bd sd")\n',
    });

    expect(saved.slug).toBe('lemon-uncle-groove');
    expect(saved.file).toBe('lemon-uncle-groove.strudel.js');

    const fileText = await readFile(join(tempRoot, 'scores', saved.file), 'utf8');
    expect(fileText).toContain('setcps(0.82)');
    expect(fileText.endsWith('\n')).toBe(true);

    const scores = await store.listScores();
    expect(scores).toEqual([
      expect.objectContaining({
        file: 'lemon-uncle-groove.strudel.js',
        slug: 'lemon-uncle-groove',
        title: 'Lemon Uncle Groove',
      }),
    ]);
  });

  test('reads a saved score by slug and rejects unsafe slugs', async () => {
    const store = await makeStore();

    await store.saveScore({
      title: 'A/B Demo',
      code: 's("hh*8")',
    });

    await expect(store.readScore('a-b-demo')).resolves.toEqual(
      expect.objectContaining({
        code: 's("hh*8")\n',
        slug: 'a-b-demo',
        title: 'A/B Demo',
      }),
    );
    await expect(store.readScore('../package')).rejects.toThrow('Invalid score slug');
  });

  test('ships a diverse HDD-backed starter score library', async () => {
    const store = createScoreStore({ rootDir: resolve(import.meta.dirname, '..') });
    const scores = await store.listScores();

    expect(scores.length).toBeGreaterThanOrEqual(7);
    expect(scores.map((score) => score.slug)).toEqual(
      expect.arrayContaining([
        'ambient-glass-drift',
        'chiptune-pocket-boss',
        'lofi-rain-keys',
        'neon-trap-steps',
        'warehouse-techno-loop',
        'xian-latin-funk',
      ]),
    );
  });
});
