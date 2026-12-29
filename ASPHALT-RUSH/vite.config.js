import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { playgamaBridge } from '@playgama/bridge/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLAYGAMA_RUNTIME = path.resolve(__dirname, 'node_modules/@playgama/bridge/dist/playgama-bridge.js');

// The official plugin injects `./playgama-bridge.js` (relative, for Playgama
// uploads) and serves it in dev under the literal "./playgama-bridge.js" URL,
// which browsers normalize to "/playgama-bridge.js". This tiny middleware
// serves that normalized path in dev so local development has zero 404s too.
function playgamaDevServe() {
  return {
    name: 'playgama-dev-serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0];
        if (url === '/playgama-bridge.js') {
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          if (fs.existsSync(PLAYGAMA_RUNTIME)) {
            fs.createReadStream(PLAYGAMA_RUNTIME).pipe(res);
          } else {
            res.statusCode = 204;
            res.end('');
          }
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [playgamaBridge({ mode: 'local' }), playgamaDevServe()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020',
    chunkSizeWarningLimit: 1600,
  },
  server: { host: true },
});
