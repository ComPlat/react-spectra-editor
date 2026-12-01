import { startEnv } from '../../../../scripts/start_env';

describe('pnpm start / pnpm start:dev', () => {
  const backend = 'http://localhost:3007';

  it('pnpm start serves the client against CHEM_SPECTRA_APP_URL, on port 4000', () => {
    const { env, error } = startEnv({ CHEM_SPECTRA_APP_URL: ` ${backend} ` });
    expect(error).toBeNull();
    expect(env.VITE_PAGE).toBe('standalone');
    expect(env.CHEM_SPECTRA_APP_URL).toBe(backend);
    expect(env.VITE_STANDALONE_EDITOR_ONLY).toBe('false');
    expect(env.PORT).toBe('4000');
  });

  it('keeps PORT and serves the editorOnly variant on request', () => {
    const { env } = startEnv({
      CHEM_SPECTRA_APP_URL: backend, CHEM_SPECTRA_EDITOR_ONLY: 'true', PORT: '4010',
    });
    expect(env.PORT).toBe('4010');
    expect(env.VITE_STANDALONE_EDITOR_ONLY).toBe('true');
  });

  it('pnpm start refuses without a backend URL, and names pnpm start:dev', () => {
    ['', '  ', undefined].forEach((url) => {
      const { error } = startEnv({ CHEM_SPECTRA_APP_URL: url });
      expect(error).toMatch(/CHEM_SPECTRA_APP_URL/);
      expect(error).toMatch(/pnpm start:dev/);
    });
  });

  it('pnpm start:dev serves the dev page, on the default port, with or without a backend URL', () => {
    [{}, { CHEM_SPECTRA_APP_URL: backend }].forEach((input) => {
      const { env, error } = startEnv(input, { dev: true });
      expect(error).toBeNull();
      expect(env.VITE_PAGE).toBe('dev');
      expect(env.PORT).toBeUndefined();
    });
  });
});
