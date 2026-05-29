import { defineConfig } from 'vite';
import { createScoreStore } from './server/score-store.js';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function scoreApiPlugin() {
  const store = createScoreStore();

  async function handleScoresApi(req, res, next) {
    const url = new URL(req.url, 'http://localhost');
    const slugMatch = url.pathname.match(/^\/api\/scores\/([a-z0-9-]+)$/);

    try {
      if (req.method === 'GET' && url.pathname === '/api/scores') {
        sendJson(res, 200, { scores: await store.listScores() });
        return;
      }

      if (req.method === 'GET' && slugMatch) {
        sendJson(res, 200, { score: await store.readScore(slugMatch[1]) });
        return;
      }

      if (req.method === 'POST' && url.pathname === '/api/scores') {
        const score = await store.saveScore(await readJsonBody(req));
        sendJson(res, 200, { score });
        return;
      }

      next();
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
  }

  return {
    name: 'score-api',
    configureServer(server) {
      server.middlewares.use(handleScoresApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleScoresApi);
    },
  };
}

export default defineConfig({
  plugins: [scoreApiPlugin()],
});
