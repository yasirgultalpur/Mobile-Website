import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import {
  handleCreateSmartphone,
  handleDeleteSmartphone,
  handleMigrateSmartphones,
  handleUpdateSmartphone,
} from './server/adminPhonesHandler.ts';
import { processDiscoveryRequest } from './server/discoveryHandler.ts';
import { processImageDiscoveryRequest } from './server/imageDiscoveryHandler.ts';

function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isInteger(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0) {
    return envPort;
  }
  return 3000;
}

const PORT = resolvePort();
const HOST = '0.0.0.0';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/admin/smartphones/create', async (req: Request, res: Response) => {
    const result = await handleCreateSmartphone({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/smartphones/update', async (req: Request, res: Response) => {
    const result = await handleUpdateSmartphone({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.put('/api/admin/smartphones/update', async (req: Request, res: Response) => {
    const result = await handleUpdateSmartphone({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/smartphones/delete', async (req: Request, res: Response) => {
    const result = await handleDeleteSmartphone({
      authorizationHeader: req.headers.authorization,
      body: req.body,
      queryId: typeof req.query.id === 'string' ? req.query.id : undefined,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.delete('/api/admin/smartphones/delete', async (req: Request, res: Response) => {
    const result = await handleDeleteSmartphone({
      authorizationHeader: req.headers.authorization,
      body: req.body,
      queryId: typeof req.query.id === 'string' ? req.query.id : undefined,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/smartphones/migrate', async (req: Request, res: Response) => {
    const result = await handleMigrateSmartphones({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/discover-phones', async (req: Request, res: Response) => {
    const result = await processDiscoveryRequest({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/discover-images', async (req: Request, res: Response) => {
    const result = await processImageDiscoveryRequest({
      authorizationHeader: req.headers.authorization,
      body: req.body,
    });
    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  const resolveRequestOrigin = (req: Request): string => {
    const forwardedProto = req.headers['x-forwarded-proto'];
    const proto =
      typeof forwardedProto === 'string' && forwardedProto.trim()
        ? forwardedProto.split(',')[0].trim()
        : req.protocol || 'https';
    const host = req.get('host');
    if (host) {
      return `${proto}://${host}`;
    }
    return process.env.APP_URL || 'https://dialspecs.pk';
  };

  const readSeoAsset = (fileName: 'robots.txt' | 'sitemap.xml', origin: string): string | null => {
    const distPath = path.resolve(process.cwd(), 'dist', fileName);
    const publicPath = path.resolve(process.cwd(), 'public', fileName);
    const targetPath = fs.existsSync(distPath) ? distPath : fs.existsSync(publicPath) ? publicPath : null;
    if (!targetPath) return null;
    const raw = fs.readFileSync(targetPath, 'utf8');
    return raw.replaceAll('https://dialspecs.pk', origin.replace(/\/+$/, ''));
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const body =
      readSeoAsset('robots.txt', origin) ??
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /admin/',
        'Disallow: /api/',
        '',
        `Sitemap: ${origin.replace(/\/+$/, '')}/sitemap.xml`,
        '',
      ].join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(body);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = resolveRequestOrigin(req);
    const body = readSeoAsset('sitemap.xml', origin);
    if (!body) {
      res.status(404).type('text/plain').send('Sitemap not generated.');
      return;
    }
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.status(200).send(body);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`DialSpecs server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start DialSpecs server:', err);
  process.exit(1);
});
