import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Plugin pembangunan: jalankan fungsi serverless dalam folder /api terus
 * melalui `npm run dev` (meniru gaya Vercel: req.body, req.query,
 * res.status().json()). Di production, Vercel menjalankan fail yang sama.
 */
function devApiPlugin(env) {
  return {
    name: 'cipta-dev-api',
    configureServer(server) {
      // Jadikan pemboleh ubah .env (termasuk rahsia server) tersedia kepada /api semasa dev
      for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v;

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) return next();
        const url = new URL(req.url, 'http://localhost');
        const route = url.pathname.replace(/^\/api\//, '').replace(/\/$/, '');
        const file = path.resolve('api', `${route}.js`);
        if (route.split('/').some((s) => s.startsWith('_')) || !fs.existsSync(file)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ error: 'Not found' }));
        }
        try {
          const chunks = [];
          for await (const c of req) chunks.push(c);
          const raw = Buffer.concat(chunks).toString('utf8');
          const type = req.headers['content-type'] || '';
          if (type.includes('application/json')) req.body = raw ? JSON.parse(raw) : {};
          else if (type.includes('application/x-www-form-urlencoded')) req.body = Object.fromEntries(new URLSearchParams(raw));
          else req.body = raw;
          req.query = Object.fromEntries(url.searchParams);
          res.status = (code) => { res.statusCode = code; return res; };
          res.json = (data) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
            return res;
          };
          res.send = (data) => { res.end(typeof data === 'string' ? data : JSON.stringify(data)); return res; };
          const mod = await server.ssrLoadModule(file);
          await mod.default(req, res);
        } catch (err) {
          console.error('[dev-api]', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Ralat server semasa pembangunan.' }));
          }
        }
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), devApiPlugin(env)],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js']
          }
        }
      }
    }
  };
});
