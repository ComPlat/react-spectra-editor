import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    app: 'src/app.tsx',
    'standalone/index': 'src/standalone/index.tsx',
  },
  format: ['esm', 'cjs'],
  dts: true,
  tsconfig: './tsconfig.build.json',
  splitting: true,
  clean: true,
  sourcemap: false,
  target: 'es2022',
  outDir: 'dist',
  outExtension({ format }) {
    return {
      js: format === 'esm' ? '.mjs' : '.cjs',
    };
  },
});
