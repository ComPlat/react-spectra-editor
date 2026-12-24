// The environment the dev server runs with. `pnpm start` serves the standalone ChemSpectra client
// against the chem-spectra-app at CHEM_SPECTRA_APP_URL (vite.config.mjs forwards the API
// calls), and needs that URL. `pnpm start:dev` serves the editor dev page, for developing the
// editor and for the Cypress specs. Vite only passes VITE_* variables to the page,
// so the choice is made here.
const CLIENT_PORT = '4000';

const startEnv = (env, { dev = false } = {}) => {
  if (dev) {
    return { env: { ...env, VITE_PAGE: 'dev' }, error: null };
  }
  const backend = (env.CHEM_SPECTRA_APP_URL || '').trim();
  if (!backend) {
    return {
      env,
      error: 'set CHEM_SPECTRA_APP_URL to a chem-spectra-app, e.g. '
        + 'CHEM_SPECTRA_APP_URL=http://localhost:3007 pnpm start '
        + '(for the editor dev page: pnpm start:dev)',
    };
  }
  return {
    env: {
      ...env,
      CHEM_SPECTRA_APP_URL: backend,
      VITE_PAGE: 'standalone',
      VITE_STANDALONE_EDITOR_ONLY: env.CHEM_SPECTRA_EDITOR_ONLY === 'true' ? 'true' : 'false',
      PORT: env.PORT || CLIENT_PORT,
    },
    error: null,
  };
};

module.exports = { startEnv };
