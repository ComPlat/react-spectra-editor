import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function findEsbuildBin() {
  const pnpmStoreDir = path.join(repoRoot, 'node_modules', '.pnpm');
  const entry = fs.readdirSync(pnpmStoreDir).find((name) => name.startsWith('esbuild@'));
  if (!entry) {
    throw new Error('Could not locate esbuild binary inside node_modules/.pnpm');
  }
  const binPath = path.join(pnpmStoreDir, entry, 'node_modules', 'esbuild', 'bin', 'esbuild');
  if (!fs.existsSync(binPath)) {
    throw new Error(`Missing esbuild binary at ${binPath}`);
  }
  return binPath;
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rse-smoke-r17-'));
const packDir = path.join(tmpDir, 'pack');
const consumerDir = path.join(tmpDir, 'consumer');
fs.mkdirSync(packDir, { recursive: true });
fs.mkdirSync(consumerDir, { recursive: true });

const env = {
  ...process.env,
  COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
};

try {
  execFileSync('pnpm', ['pack', '--pack-destination', packDir], {
    cwd: repoRoot,
    env,
    stdio: 'inherit',
  });

  const tgzName = fs.readdirSync(packDir).find((f) => f.endsWith('.tgz'));
  if (!tgzName) {
    throw new Error('pnpm pack did not produce a .tgz archive');
  }
  const tgzPath = path.join(packDir, tgzName);

  fs.writeFileSync(
    path.join(consumerDir, 'package.json'),
    JSON.stringify(
      {
        name: 'rse-smoke-r17',
        private: true,
        dependencies: {
          react: '17.0.2',
          'react-dom': '17.0.2',
          jsdom: '^25.0.0',
        },
      },
      null,
      2,
    ),
  );

  fs.writeFileSync(
    path.join(consumerDir, 'pnpm-workspace.yaml'),
    [
      'allowBuilds:',
      '  core-js: false',
      'peerDependencyRules:',
      '  allowedVersions:',
      '    "@emotion/react>react": "17"',
      '    "@mui/material>react": "17"',
      '',
    ].join('\n'),
  );

  execFileSync('pnpm', ['add', tgzPath], {
    cwd: consumerDir,
    env,
    stdio: 'inherit',
  });

  // 1. CJS require + ERR_PACKAGE_PATH_NOT_EXPORTED + React 17 ReactDOM.render
  execFileSync(
    process.execPath,
    [
      '-e',
      `
      const { JSDOM } = require('jsdom');
      const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>');
      dom.window.document.execCommand = () => false;
      Object.assign(globalThis, {
        window: dom.window,
        document: dom.window.document,
        Node: dom.window.Node,
        Element: dom.window.Element,
        HTMLElement: dom.window.HTMLElement,
        SVGElement: dom.window.SVGElement,
        MutationObserver: dom.window.MutationObserver,
        requestAnimationFrame: (cb) => setTimeout(cb, 0),
        cancelAnimationFrame: (id) => clearTimeout(id),
      });
      Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });

      const React = require('react');
      const ReactDOM = require('react-dom');
      const main = require('@complat/react-spectra-editor');
      if (!main.SpectraEditor || !main.FN?.ExtractJcamp || !main.store || !main.LIST_HOST_HOOK_CLASS) {
        throw new Error('Missing CJS main exports: ' + Object.keys(main).join(', '));
      }
      const st = require('@complat/react-spectra-editor/standalone');
      const stCompat = require('@complat/react-spectra-editor/dist/standalone');
      if (!st.ChemSpectraClient || st.ChemSpectraClient !== stCompat.ChemSpectraClient) {
        throw new Error('Missing or mismatched CJS standalone exports');
      }
      try {
        require('@complat/react-spectra-editor/dist/helpers/chem.js');
        throw new Error('Expected ERR_PACKAGE_PATH_NOT_EXPORTED');
      } catch (err) {
        if (err.code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw err;
      }
      ReactDOM.render(React.createElement(st.ChemSpectraClient), document.getElementById('root'));
      if (!document.body.textContent.includes('Welcome to ChemSpectra')) {
        throw new Error('Expected Welcome to ChemSpectra in React 17 CJS render');
      }
      console.log('[smoke:react17] CJS + exports check OK (React ' + React.version + ')');
      dom.window.close();
      process.exit(0);
      `,
    ],
    { cwd: consumerDir, env, stdio: 'inherit' },
  );

  // 2. ESM bundler check + React 17 render
  const esbuildBin = findEsbuildBin();
  const entryPath = path.join(consumerDir, 'entry.mjs');
  const metaPath = path.join(consumerDir, 'meta.json');
  const bundlePath = path.join(consumerDir, 'bundle.mjs');

  fs.writeFileSync(
    entryPath,
    `
    import React from 'react';
    import ReactDOM from 'react-dom';
    import { SpectraEditor, FN, store, LIST_HOST_HOOK_CLASS } from '@complat/react-spectra-editor';
    import { ChemSpectraClient } from '@complat/react-spectra-editor/standalone';
    import { ChemSpectraClient as CompatClient } from '@complat/react-spectra-editor/dist/standalone';

    export function verify() {
      if (!SpectraEditor || !FN?.ExtractJcamp || !store || !LIST_HOST_HOOK_CLASS) {
        throw new Error('Missing ESM main exports');
      }
      if (!ChemSpectraClient || ChemSpectraClient !== CompatClient) {
        throw new Error('Missing or mismatched ESM standalone exports');
      }
      ReactDOM.render(React.createElement(ChemSpectraClient), document.getElementById('root'));
      if (!document.body.textContent.includes('Welcome to ChemSpectra')) {
        throw new Error('Expected Welcome to ChemSpectra in React 17 ESM render');
      }
    }
    `,
  );

  execFileSync(
    esbuildBin,
    [
      entryPath,
      '--bundle',
      '--format=esm',
      '--platform=browser',
      '--define:process.env.NODE_ENV="production"',
      `--metafile=${metaPath}`,
      `--outfile=${bundlePath}`,
    ],
    { cwd: consumerDir, env, stdio: 'inherit' },
  );

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const rseInputs = Object.keys(meta.inputs).filter((k) => k.includes('react-spectra-editor/dist/'));
  if (!rseInputs.some((p) => p.endsWith('dist/app.mjs'))) {
    throw new Error('ESM bundler did not resolve dist/app.mjs');
  }
  if (!rseInputs.some((p) => p.endsWith('dist/standalone/index.mjs'))) {
    throw new Error('ESM bundler did not resolve dist/standalone/index.mjs');
  }
  if (rseInputs.some((p) => p.endsWith('.cjs'))) {
    throw new Error('ESM bundler unexpectedly resolved .cjs files');
  }

  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
      import { JSDOM } from 'jsdom';
      const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>');
      dom.window.document.execCommand = () => false;
      Object.assign(globalThis, {
        window: dom.window,
        document: dom.window.document,
        Node: dom.window.Node,
        Element: dom.window.Element,
        HTMLElement: dom.window.HTMLElement,
        SVGElement: dom.window.SVGElement,
        MutationObserver: dom.window.MutationObserver,
        requestAnimationFrame: (cb) => setTimeout(cb, 0),
        cancelAnimationFrame: (id) => clearTimeout(id),
      });
      Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
      const mod = await import(${JSON.stringify(bundlePath)});
      mod.verify();
      console.log('[smoke:react17] ESM bundle check OK');
      dom.window.close();
      process.exit(0);
      `,
    ],
    { cwd: consumerDir, env, stdio: 'inherit' },
  );
} finally {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    execSync(`rm -rf ${JSON.stringify(tmpDir)}`);
  }
}
