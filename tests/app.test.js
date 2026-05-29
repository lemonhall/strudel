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

  test('enables a background visualizer for the output pane', () => {
    const patterns = read('src/patterns.js');

    expect(patterns).toContain('.punchcard(');
    expect(patterns).toContain('color(');
    expect(patterns).toContain('labels: 1');
  });

  test('offers obvious playback controls and renders pattern text safely', () => {
    const main = read('src/main.js');

    expect(main).toContain('Play Groove');
    expect(main).toContain('escapeHtml');
    expect(main).toContain('play-groove');
    expect(main).toContain('evaluate?.()');
    expect(main).toContain('start?.()');
  });
});
