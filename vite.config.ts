import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function createFallbackGuardMiddleware(targetRoot: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const rawUrl = req.url || '/';
    const pathname = decodeURIComponent(rawUrl.split('?')[0].split('#')[0]);

    // Local Vite dev/preview does not run Cloudflare Pages Functions (/functions/api/*).
    // Return clean JSON 503 instead of Vite's HTML SPA fallback (which throws SyntaxError '<').
    if (pathname.startsWith('/api/')) {
      res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(
        JSON.stringify({
          ok: false,
          error: 'API_LOCAL_UNAVAILABLE',
          products: [],
        })
      );
      return;
    }

    // Never return index.html for missing JS/CSS/JSON/media asset paths (prevents Unexpected token '<').
    if (
      !pathname.startsWith('/@') &&
      !pathname.startsWith('/node_modules/') &&
      /\.(?:js|mjs|cjs|ts|tsx|jsx|css|json|map|webp|png|jpe?g|gif|svg|ico|woff2?|ttf|otf|mp4|webm|mov|m3u8)$/i.test(
        pathname
      )
    ) {
      const relPath = pathname.replace(/^\/+/, '');
      const absPath = path.resolve(targetRoot, relPath);
      const insideRoot =
        absPath === targetRoot || absPath.startsWith(targetRoot + path.sep);
      if (!insideRoot || !fs.existsSync(absPath)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Not Found');
        return;
      }
    }

    next();
  };
}

function copyDirectoryRecursive(srcDir: string, destDir: string, skipRootIndexHtml: boolean) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    if (skipRootIndexHtml && entry.name === 'index.html' && entry.isFile()) {
      continue;
    }
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath, false);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rawxStaticAssetsPlugin(): Plugin {
  const projectRoot = process.cwd();
  const publicRoot = path.resolve(projectRoot, 'public');
  const distRoot = path.resolve(projectRoot, 'dist');

  return {
    name: 'rawx-static-assets',
    configureServer(server) {
      server.middlewares.use(createFallbackGuardMiddleware(publicRoot));
    },
    configurePreviewServer(server) {
      const guard = createFallbackGuardMiddleware(distRoot);
      const stack = (server.middlewares as unknown as {
        stack?: Array<{ route: string; handle: typeof guard }>;
      }).stack;
      if (Array.isArray(stack)) {
        stack.unshift({ route: '', handle: guard });
      } else {
        server.middlewares.use(guard);
      }
    },
    closeBundle() {
      // Copy /rawx-root/*, /rawx-lingerie-main/*, /sw.js, /assets/legacy/* etc. into dist/
      // preserving Vite's compiled dist/index.html and dist/assets/*.css.
      copyDirectoryRecursive(publicRoot, distRoot, true);
    },
  };
}

export default defineConfig({
  root: 'public',
  publicDir: false,
  plugins: [react(), tailwindcss(), rawxStaticAssetsPlugin()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
