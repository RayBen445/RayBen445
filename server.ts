import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const README_PATH = path.join(__dirname, 'README.md');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

interface CachedGitHubStats {
  fetchedAt: number;
  payload: {
    login: string;
    publicRepos: number;
    followers: number;
    following: number;
    totalStars: number;
    languages: { name: string; count: number; percentage: number }[];
  };
}

const statsCache = new Map<string, CachedGitHubStats>();
const CACHE_TTL_MS = 5 * 60 * 1000;

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/readme', async (_req: Request, res: Response) => {
    try {
      const content = await fs.readFile(README_PATH, 'utf-8');
      res.json({ content });
    } catch (err) {
      console.error('Failed to read README.md:', err);
      res.status(500).json({ error: 'Unable to read README.md' });
    }
  });

  app.put('/api/readme', async (req: Request, res: Response) => {
    const content = req.body?.content;
    if (typeof content !== 'string' || !content.trim()) {
      res.status(400).json({ error: 'Valid markdown content is required' });
      return;
    }
    try {
      await fs.writeFile(README_PATH, content, 'utf-8');
      res.json({ ok: true, content });
    } catch (err) {
      console.error('Failed to write README.md:', err);
      res.status(500).json({ error: 'Unable to save README.md' });
    }
  });

  app.get('/api/github-stats', async (req: Request, res: Response) => {
    const rawUser = typeof req.query.username === 'string' ? req.query.username.trim() : 'RayBen445';
    const username = rawUser.replace(/[^a-zA-Z0-9-]/g, '') || 'RayBen445';

    const cached = statsCache.get(username.toLowerCase());
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      res.json(cached.payload);
      return;
    }

    try {
      const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'RayBen445-Profile-Builder',
      };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
          headers,
        }),
      ]);

      if (!userRes.ok) {
        res.status(userRes.status).json({ error: 'GitHub user lookup failed' });
        return;
      }

      const userData = (await userRes.json()) as {
        login: string;
        public_repos: number;
        followers: number;
        following: number;
      };

      const reposData = reposRes.ok
        ? ((await reposRes.json()) as { stargazers_count?: number; language?: string | null; fork?: boolean }[])
        : [];

      let totalStars = 0;
      const langCounts = new Map<string, number>();

      for (const repo of reposData) {
        totalStars += repo.stargazers_count ?? 0;
        if (repo.language && !repo.fork) {
          langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
        }
      }

      const totalLangRepos = Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
      const languages = Array.from(langCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, count]) => ({
          name,
          count,
          percentage: Math.round((count / totalLangRepos) * 100),
        }));

      const payload = {
        login: userData.login,
        publicRepos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
        totalStars,
        languages,
      };

      statsCache.set(username.toLowerCase(), { fetchedAt: Date.now(), payload });
      res.json(payload);
    } catch (err) {
      console.error('GitHub API error:', err);
      res.status(502).json({ error: 'Unable to fetch GitHub stats' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
  });
}

void startServer();
