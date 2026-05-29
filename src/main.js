import '@strudel/repl';
import './styles.css';
import { lemonUncleGroove, grooveTitle } from './patterns.js';

const app = document.querySelector('#app');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Strudel local lab</p>
        <h1>${grooveTitle}</h1>
      </div>
      <div class="actions">
        <button id="play-groove" type="button">Play Groove</button>
        <button id="stop-groove" type="button">Stop</button>
      </div>
    </header>
    <section class="workspace" aria-label="Strudel editor">
      <div id="editor-host"></div>
      <aside class="notes" aria-label="Pattern notes">
        <h2>Pattern</h2>
        <p>Drums, bass, and electric piano are stacked in one Strudel pattern.</p>
        <pre><code>${escapeHtml(lemonUncleGroove)}</code></pre>
      </aside>
    </section>
  </main>
`;

const editorHost = document.querySelector('#editor-host');

function mountEditor(code) {
  const repl = document.createElement('strudel-editor');
  repl.id = 'strudel-editor';
  repl.setAttribute('code', code);
  editorHost.replaceChildren(repl);
  return repl;
}

function currentEditor() {
  return document.querySelector('#strudel-editor');
}

document.querySelector('#play-groove').addEventListener('click', () => {
  let repl = currentEditor();

  if (repl?.editor?.setCode) {
    repl.editor.setCode(lemonUncleGroove);
  } else {
    repl = mountEditor(lemonUncleGroove);
  }

  repl.editor?.evaluate?.();
  repl.editor?.start?.();
});

document.querySelector('#stop-groove').addEventListener('click', () => {
  currentEditor()?.editor?.stop?.();
});

mountEditor(lemonUncleGroove);
