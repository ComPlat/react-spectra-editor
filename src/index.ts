// The dev server's entry. `pnpm start` serves the standalone ChemSpectra client, `pnpm start:dev`
// the editor dev page (scripts/start.js sets VITE_PAGE). Each loads only its own code. Never
// compiled into dist: the package entry is app.tsx.
if (import.meta.env.VITE_PAGE === 'dev') {
  import('./dev/index');
} else {
  import('./standalone_page');
}
