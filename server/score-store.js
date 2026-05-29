import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const SCORE_EXT = '.strudel.js';
const INDEX_FILE = 'index.json';

function normalizeCode(code) {
  const value = String(code ?? '').replace(/\r\n/g, '\n');
  return value.endsWith('\n') ? value : `${value}\n`;
}

function slugify(value) {
  const slug = String(value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug || `score-${Date.now()}`;
}

function assertSafeSlug(slug) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
    throw new Error('Invalid score slug');
  }
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

export function createScoreStore({ rootDir = process.cwd(), scoresDir = resolve(rootDir, 'scores') } = {}) {
  const indexPath = join(scoresDir, INDEX_FILE);

  async function ensureScoresDir() {
    await mkdir(scoresDir, { recursive: true });
  }

  async function readIndex() {
    await ensureScoresDir();
    try {
      return JSON.parse(await readFile(indexPath, 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async function writeIndex(scores) {
    await ensureScoresDir();
    await writeFile(indexPath, `${JSON.stringify(scores, null, 2)}\n`, 'utf8');
  }

  async function listScores() {
    const scores = await readIndex();
    return scores.sort((left, right) => String(right.updatedAt).localeCompare(String(left.updatedAt)));
  }

  async function readScore(slug) {
    assertSafeSlug(slug);

    const scores = await readIndex();
    const metadata = scores.find((score) => score.slug === slug) ?? {
      file: `${slug}${SCORE_EXT}`,
      slug,
      title: titleFromSlug(slug),
      updatedAt: null,
    };
    const code = await readFile(join(scoresDir, metadata.file), 'utf8');

    return { ...metadata, code };
  }

  async function saveScore({ title, code, slug }) {
    const cleanTitle = String(title ?? '').trim();
    if (!cleanTitle) {
      throw new Error('Score title is required');
    }
    if (!String(code ?? '').trim()) {
      throw new Error('Score code is required');
    }

    const cleanSlug = slug ? slugify(slug) : slugify(cleanTitle);
    assertSafeSlug(cleanSlug);

    const metadata = {
      file: `${cleanSlug}${SCORE_EXT}`,
      slug: cleanSlug,
      title: cleanTitle,
      updatedAt: new Date().toISOString(),
    };
    const normalizedCode = normalizeCode(code);

    await ensureScoresDir();
    await writeFile(join(scoresDir, metadata.file), normalizedCode, 'utf8');

    const scores = await readIndex();
    const nextScores = [metadata, ...scores.filter((score) => score.slug !== cleanSlug)];
    await writeIndex(nextScores);

    return metadata;
  }

  return {
    listScores,
    readScore,
    saveScore,
    scoresDir,
  };
}
