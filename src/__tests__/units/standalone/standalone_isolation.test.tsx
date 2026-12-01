import { vi } from 'vitest';

vi.setConfig({ testTimeout: 20000 });

// The standalone client must stay a separate entry point: hosts that only embed the
// editor must not load the upload UI, store or sagas by importing the package main.
const mockLoaded = vi.hoisted(() => ({ standalone: false }));
vi.mock('../../../standalone/index', () => {
  mockLoaded.standalone = true;
  return {};
});
vi.mock('../../../standalone/store', () => {
  mockLoaded.standalone = true;
  return {};
});

describe('package main entry', () => {
  it('does not load anything from standalone/', async () => {
    vi.resetModules();
    const editor = await import('../../../app');
    expect(editor.SpectraEditor).toBeDefined();
    expect(editor.FN).toBeDefined();
    expect(mockLoaded.standalone).toBe(false);
  });
});
