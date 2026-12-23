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
  // ESM stays `.js` (no "type" in package.json): webpack 5 treats `.mjs` as strict ESM, which
  // breaks default imports of CommonJS dependencies and extensionless requests into them.
  outExtension({ format }) {
    return format === 'esm' ? { js: '.js', dts: '.d.mts' } : { js: '.cjs', dts: '.d.ts' };
  },
});
