import '@strudel/repl';
import './styles.css';
import { lemonUncleGroove, grooveTitle } from './patterns.js';

const app = document.querySelector('#app');
let currentScore = {
  slug: 'lemon-uncle-groove',
  title: grooveTitle,
};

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
      <aside class="notes" aria-label="Score library">
        <h2>Score Library</h2>
        <label class="field">
          <span>Title</span>
          <input id="score-title" type="text" value="${escapeHtml(grooveTitle)}" />
        </label>
        <div class="library-actions">
          <button id="save-score" type="button">Save Score</button>
          <button id="new-score" type="button">New Score</button>
        </div>
        <label class="field">
          <span>Saved Scores</span>
          <select id="score-list"></select>
        </label>
        <button id="load-score" type="button">Load Score</button>
        <p id="score-status" class="status">Scores are saved as files under scores/.</p>
        <h3>Current Score</h3>
        <pre><code id="score-preview">${escapeHtml(lemonUncleGroove)}</code></pre>
      </aside>
    </section>
  </main>
`;

const editorHost = document.querySelector('#editor-host');
const scoreTitle = document.querySelector('#score-title');
const scoreList = document.querySelector('#score-list');
const scorePreview = document.querySelector('#score-preview');
const scoreStatus = document.querySelector('#score-status');

async function apiJson(url, options) {
  const response = await fetch(url, {
    headers: { 'content-type': 'application/json' },
    ...options,
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || 'Score API request failed');
  }

  return payload;
}

function setStatus(message) {
  scoreStatus.textContent = message;
}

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

function currentCode() {
  return currentEditor()?.editor?.code ?? lemonUncleGroove;
}

function setEditorCode(code) {
  let repl = currentEditor();

  if (repl?.editor?.setCode) {
    repl.editor.setCode(code);
  } else {
    repl = mountEditor(code);
  }

  scorePreview.innerHTML = escapeHtml(code);
  return repl;
}

async function refreshScores(selectedSlug = currentScore.slug) {
  const { scores } = await apiJson('/api/scores');

  scoreList.replaceChildren(
    ...scores.map((score) => {
      const option = document.createElement('option');
      option.value = score.slug;
      option.textContent = score.title;
      option.selected = score.slug === selectedSlug;
      return option;
    }),
  );
}

async function loadScore(slug) {
  const { score } = await apiJson(`/api/scores/${slug}`);

  currentScore = {
    slug: score.slug,
    title: score.title,
  };
  scoreTitle.value = score.title;
  setEditorCode(score.code);
  await refreshScores(score.slug);
  setStatus(`Loaded ${score.file}`);
}

async function saveScore() {
  const title = scoreTitle.value.trim() || currentScore.title;
  const { score } = await apiJson('/api/scores', {
    body: JSON.stringify({
      code: currentCode(),
      slug: currentScore.slug,
      title,
    }),
    method: 'POST',
  });

  currentScore = {
    slug: score.slug,
    title: score.title,
  };
  scoreTitle.value = score.title;
  await refreshScores(score.slug);
  setStatus(`Saved scores/${score.file}`);
}

document.querySelector('#play-groove').addEventListener('click', () => {
  const repl = currentEditor() ?? mountEditor(lemonUncleGroove);

  repl.editor?.evaluate?.();
  repl.editor?.start?.();
});

document.querySelector('#stop-groove').addEventListener('click', () => {
  currentEditor()?.editor?.stop?.();
});

document.querySelector('#save-score').addEventListener('click', async () => {
  try {
    await saveScore();
  } catch (error) {
    setStatus(error.message);
  }
});

document.querySelector('#load-score').addEventListener('click', async () => {
  try {
    await loadScore(scoreList.value);
  } catch (error) {
    setStatus(error.message);
  }
});

document.querySelector('#new-score').addEventListener('click', () => {
  currentScore = {
    slug: undefined,
    title: 'Untitled Score',
  };
  scoreTitle.value = currentScore.title;
  setEditorCode('setcps(0.82)\n\ns("bd sd hh*2")\n');
  setStatus('New unsaved score');
});

editorHost.addEventListener('keyup', () => {
  scorePreview.innerHTML = escapeHtml(currentCode());
});

mountEditor(lemonUncleGroove);
refreshScores().catch((error) => setStatus(error.message));
