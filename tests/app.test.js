import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');

describe('Strudel lab scaffold', () => {
  test('provides a browser entry that loads the app module', () => {
    expect(existsSync(resolve(root, 'index.html'))).toBe(true);

    const html = read('index.html');

    expect(html).toContain('<div id="app"></div>');
    expect(html).toContain('/src/main.js');
  });

  test('mounts the Strudel web component with the original groove', () => {
    expect(existsSync(resolve(root, 'src/main.js'))).toBe(true);
    expect(existsSync(resolve(root, 'src/patterns.js'))).toBe(true);

    const main = read('src/main.js');
    const patterns = read('src/patterns.js');

    expect(main).toContain("import '@strudel/repl'");
    expect(main).toContain('strudel-editor');
    expect(main).toContain('lemonUncleGroove');
    expect(patterns).toContain('export const lemonUncleGroove');
    expect(patterns).toContain('stack(');
    expect(patterns).toContain('bd');
    expect(patterns).toContain('hh');
    expect(patterns).toContain('bass');
  });

  test('does not enable Strudel global canvas visualizers', () => {
    const patterns = read('src/patterns.js');

    expect(patterns).not.toContain('.punchcard(');
    expect(patterns).not.toContain('.pianoroll(');
    expect(patterns).not.toContain('.spiral(');
    expect(patterns).not.toContain('.scope(');
  });

  test('uses an inline Strudel visualizer inside the editor', () => {
    const patterns = read('src/patterns.js');

    expect(patterns).toContain('._punchcard(');
    expect(patterns).toContain('color(');
    expect(patterns).toContain('labels: 1');
    expect(patterns).toContain('width: 1100');
  });

  test('keeps the empty Strudel custom element from creating a blank pane', () => {
    const css = read('src/styles.css');

    expect(css).toContain('strudel-editor {');
    expect(css).toContain('display: none;');
    expect(css).toContain('#editor-host > div');
  });

  test('offers obvious playback controls and renders pattern text safely', () => {
    const main = read('src/main.js');

    expect(main).toContain('Play Groove');
    expect(main).toContain('escapeHtml');
    expect(main).toContain('play-groove');
    expect(main).toContain('evaluate?.()');
    expect(main).toContain('start?.()');
  });

  test('offers HDD-backed score controls through local API calls', () => {
    const main = read('src/main.js');

    expect(main).toContain('Save Score');
    expect(main).toContain('Load Score');
    expect(main).toContain('/api/scores');
    expect(main).toContain('editor?.code');
  });

  test('registers Vite middleware for score files on disk', () => {
    expect(existsSync(resolve(root, 'vite.config.js'))).toBe(true);

    const config = read('vite.config.js');

    expect(config).toContain("from './server/score-store.js'");
    expect(config).toContain('/api/scores');
    expect(config).toContain('saveScore');
    expect(config).toContain('readScore');
    expect(config).toContain('listScores');
  });
});
