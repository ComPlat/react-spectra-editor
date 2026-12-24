// Packs the library, installs it into a throwaway React 17 consumer, bundles the ESM build
// with webpack 5 (no `resolve.fullySpecified` rule) and mounts both entry points in jsdom.
// The esbuild check in smoke-react17.mjs is more lenient about ESM/CJS interop than webpack.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { format } from 'node:util';
import { JSDOM, VirtualConsole } from 'jsdom';
import webpack from 'webpack';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const fixtureSrc = fs.readFileSync(path.join(repoRoot, 'src/__tests__/fixtures/ir_jcamp.js'), 'utf8');
const jcamp = fixtureSrc.slice(fixtureSrc.indexOf('`') + 1, fixtureSrc.lastIndexOf('`'));

const entry = `
import React from 'react';
import ReactDOM from 'react-dom';
import { SpectraEditor, FN } from '@complat/react-spectra-editor';
import { ChemSpectraClient } from '@complat/react-spectra-editor/standalone';

function mount(element) {
  const root = document.createElement('div');
  document.body.appendChild(root);
  ReactDOM.render(element, root);
  return root;
}

window.__MOUNT__ = () => {
  const { entity, xLabel, yLabel } = FN.buildData(FN.ExtractJcamp(window.__JCAMP__));
  const editor = mount(React.createElement(SpectraEditor, {
    entity,
    xLabel,
    yLabel,
    operations: [],
    cLabel: '',
    forecast: { btnCb() {}, inputCb() {}, molecule: '' },
    molSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="5" height="5"/>',
  }));
  if (!editor.querySelector('svg path')) {
    throw new Error('SpectraEditor mounted without drawing the spectrum');
  }
  const client = mount(React.createElement(ChemSpectraClient));
  if (!client.textContent.includes('Welcome to ChemSpectra')) {
    throw new Error('ChemSpectraClient did not render its welcome text');
  }
};
`;

// Only what jsdom lacks and a browser has.
function stubMissingBrowserApis(window) {
  window.document.execCommand = () => false;
  window.matchMedia = () => ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  window.SVGSVGElement.prototype.createSVGPoint = () => ({
    x: 0,
    y: 0,
    matrixTransform() {
      return { x: this.x, y: this.y };
    },
  });
}

async function bundle(consumerDir) {
  const outDir = path.join(consumerDir, 'out');
  const compiler = webpack({
    mode: 'development',
    devtool: false,
    target: 'web',
    context: consumerDir,
    entry: './entry.js',
    output: { path: outDir, filename: 'bundle.js' },
    module: {
      rules: [{ test: /\.css$/, use: [require.resolve('style-loader'), require.resolve('css-loader')] }],
    },
  });
  const stats = await new Promise((resolve, reject) => {
    compiler.run((err, result) => {
      if (err) {
        reject(err);
        return;
      }
      compiler.close((closeErr) => (closeErr ? reject(closeErr) : resolve(result)));
    });
  });
  if (stats.hasErrors()) {
    throw new Error(`webpack build failed:\n${stats.toString({ all: false, errors: true })}`);
  }

  const inputs = [...stats.compilation.modules]
    .map((m) => m.resource ?? m.rootModule?.resource ?? '')
    .filter((r) => r.includes('react-spectra-editor/dist/'));
  if (!inputs.length || inputs.some((r) => r.endsWith('.cjs'))) {
    throw new Error(`webpack did not bundle the ESM build: ${inputs.join(', ')}`);
  }
  return fs.readFileSync(path.join(outDir, 'bundle.js'), 'utf8');
}

// Logged through console.error by react-dropzone 8 itself; not a failure.
const KNOWN_NOTICES = [/^Warning: The prop `disableClick` of `Dropzone` is deprecated/];

async function mountInJsdom(code) {
  const errors = [];
  const describe = (e) => String(e?.stack ?? e);
  const virtualConsole = new VirtualConsole()
    .on('error', (...args) => {
      const message = format(...args);
      if (!KNOWN_NOTICES.some((notice) => notice.test(message))) errors.push(message);
    })
    .on('jsdomError', (e) => errors.push(describe(e.cause ?? e)));
  const { window } = new JSDOM('<!doctype html><body></body>', {
    url: 'http://localhost',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole,
  });
  stubMissingBrowserApis(window);
  window.addEventListener('unhandledrejection', (e) => errors.push(describe(e.reason)));
  window.__JCAMP__ = jcamp;

  try {
    window.eval(code);
    window.__MOUNT__();
    // Let effects, sagas and timers scheduled by the mount run.
    await new Promise((resolve) => { setTimeout(resolve, 1000); });
  } catch (e) {
    errors.unshift(describe(e));
  } finally {
    window.close();
  }
  if (errors.length) {
    const shown = errors.slice(0, 5).map((e) => e.slice(0, 700)).join('\n\n');
    throw new Error(`Mounting failed with ${errors.length} error(s), the first ones:\n${shown}`);
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rse-smoke-wp5-'));
const packDir = path.join(tmpDir, 'pack');
const consumerDir = path.join(tmpDir, 'consumer');

const env = {
  ...process.env,
  COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
};

try {
  fs.mkdirSync(packDir);
  fs.mkdirSync(consumerDir);

  execFileSync('pnpm', ['pack', '--pack-destination', packDir], {
    cwd: repoRoot,
    env,
    stdio: 'inherit',
  });
  const tgzName = fs.readdirSync(packDir).find((f) => f.endsWith('.tgz'));
  if (!tgzName) {
    throw new Error('pnpm pack did not produce a .tgz archive');
  }

  fs.writeFileSync(
    path.join(consumerDir, 'package.json'),
    JSON.stringify(
      {
        name: 'rse-smoke-wp5',
        private: true,
        dependencies: { react: '17.0.2', 'react-dom': '17.0.2' },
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
  execFileSync('pnpm', ['add', path.join(packDir, tgzName)], {
    cwd: consumerDir,
    env,
    stdio: 'inherit',
  });

  fs.writeFileSync(path.join(consumerDir, 'entry.js'), entry);
  await mountInJsdom(await bundle(consumerDir));
  console.log('[smoke:webpack5] SpectraEditor and ChemSpectraClient mounted (React 17, webpack 5)');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
