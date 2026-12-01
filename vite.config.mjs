import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

// Phase 2 bridge: source files still carry JSX in `.js` until Phase 4 migrates them to `.tsx`.
const jsxInJsPlugin = () => {
  let isDev = false;
  return {
    name: 'jsx-in-js',
    enforce: 'pre',
    configResolved(config) {
      isDev = config.command === 'serve';
    },
    transform: {
      filter: {
        id: /\/src\/.*\.js$/,
      },
      async handler(code, id) {
        const result = await transformWithOxc(code, id, {
          lang: 'jsx',
          jsx: {
            runtime: 'automatic',
            development: isDev,
          },
        });
        return {
          code: result.code,
          map: result.map,
        };
      },
    },
  };
};

// Node cuts a request whose upload takes longer than the server's requestTimeout (300 s)
// with a 408. A large spectrum on a slow link can take that long, and the backend allows
// more, so lift the limit for standalone backend proxy requests.
const standaloneProxyTimeoutPlugin = () => ({
  name: 'standalone-proxy-timeout',
  configureServer(server) {
    if (process.env.VITE_PAGE !== 'standalone') return;
    server.middlewares.use('/api/v1/chemspectra', (req, _res, next) => {
      if (req.socket?.server && req.socket.server.requestTimeout !== 0) {
        req.socket.server.requestTimeout = 0;
      }
      next();
    });
  },
});

const standaloneTarget = process.env.VITE_PAGE === 'standalone'
  ? process.env.CHEM_SPECTRA_APP_URL
  : undefined;

const defaultPort = process.env.VITE_PAGE === 'dev' ? 3000 : 4000;

export default defineConfig({
  plugins: [jsxInJsPlugin(), react(), standaloneProxyTimeoutPlugin()],
  server: {
    port: Number(process.env.PORT) || defaultPort,
    ...(standaloneTarget
      ? {
        proxy: {
          '/api/v1/chemspectra': {
            target: standaloneTarget,
            changeOrigin: true,
          },
        },
      }
      : {}),
  },
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
      },
    },
  },
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    mockReset: true,
    testTimeout: 20000,
    include: ['src/__tests__/**/*.{test,spec}.{js,jsx,ts,tsx}'],
    exclude: ['src/__tests__/fixtures/**', 'node_modules/**'],
    setupFiles: ['./src/__tests__/vitest.setup.js'],
  },
});
