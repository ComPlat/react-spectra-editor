# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Breaking (planned for v2.0.0)
- **Strict `package.json` `"exports"` map**: Only `.`, `./standalone`, `./dist/standalone` (compatibility alias), and `./package.json` are exported. Deep imports into internal `dist/*` files are blocked with `ERR_PACKAGE_PATH_NOT_EXPORTED`.
- **`chemotion_ELN` upgrade note**: When upgrading `chemotion_ELN` to v2.0.0, remove lines 44–51 of `chemotion_ELN/package_postinstall.sh` (which `require.resolve`d eight internal `dist/*.js` files to `sed`-patch `const d3 = require('d3');`). `d3` is now imported as native ESM throughout `src/`.
- **Dual ESM + CJS library build**: Replaced per-file Babel transpilation with `tsup`, emitting bundled ESM (`.js`), CJS (`.cjs`), and TypeScript declarations (`.d.ts` / `.d.mts`) in `dist/`. Note: raw Node native ESM without a bundler should consume the CJS entry or bundle through Vite/Webpack/esbuild because `@mui/material@5` does not define package `"exports"`. Webpack 5 consumers need no `resolve: { fullySpecified: false }` rule for this package: the ESM files are `.js` without `"type": "module"`, which `pnpm smoke:webpack5` checks with React 17.
- **Types under `moduleResolution: node10`**: `typesVersions` maps `./standalone` to its declarations.
- **Node 24 LTS, CJS `engines.node` & pnpm**: Bumped `.nvmrc` to Node `24.23.0`, declared `"engines": { "node": "^20.19.0 || >=22.12.0" }` (the CJS build uses native `require('d3')` for ESM `d3@7`), and switched repository development from Yarn 1 to Corepack-managed `pnpm@11.29.0`.
- **Known React 18 peer warning**: `@complat/react-svg-file-zoom-pan@1.1.5` currently declares only `react@^17`, so React 18 hosts may see an unmet-peer warning until that package is updated.

### Added
- **React 18 support alongside React 17**: Expanded `peerDependencies` to `"react": "^17.0.2 || ^18.0.0"` and `"react-dom": "^17.0.2 || ^18.0.0"` with zero React 18-only APIs in `dist/`. Unit tests run on React 18.3 + `@testing-library/react@16`, and `pnpm smoke:react17` verifies packed-tarball consumption on React 17.0.2.
- **Full TypeScript migration**: Migrated all source and test files (`.ts` / `.tsx`, `strict: true`, `pnpm typecheck`) and published `.d.ts` / `.d.mts` declarations.
- Implemented unit test coverage for `carbonFeatures`, `InitScale`, `MountZoom`, and `calcMpyComplat`.

### Changed
- Replaced Create React App (`react-scripts`) and Jest 27 with **Vite 8** and **Vitest 5**; removed unused Enzyme dependencies.
- Replaced deprecated `@mui/styles` with an Emotion-backed `withStyles` helper (`src/helpers/with_styles.tsx`) and `@mui/material/styles` `styled()`.
- Migrated ESLint 8 (`eslint-config-airbnb`) to **ESLint 9** flat config (`eslint.config.mjs`).
- Upgraded GitHub Actions workflows to `ubuntu-26.04`, Node 24 LTS, `pnpm`, latest action majors (`actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`, `cypress-io/github-action@v7`), and Cypress 16.4.0 with `browser: chrome` (required for Chrome 158+ compatibility per `cypress-io/cypress#35195`; pinned `pnpm@11.29.0` because `pnpm@12` rejects non-UTF-8 PAX headers in Cypress 15+/16+ npm tarballs).

## [1.9.0] - 2026-12-02

### Added
- The ChemSpectra upload page, formerly `@complat/chem-spectra-client`, ships with the editor: `import { ChemSpectraClient } from '@complat/react-spectra-editor/dist/standalone'`. It runs on this editor instead of a pinned old copy, and the main entry does not load it. `CHEM_SPECTRA_APP_URL=… yarn start` serves it on port 4000 against a chem-spectra-app; the editor's dev page moved to `yarn start:dev`. Supersedes `@complat/chem-spectra-client` (#347)
- Multi-spectrum comparison: several spectra overlaid, with a selector for the one being edited. Shift, peaks, integrations, multiplets and threshold are kept per spectrum, a Normalize toggle scales the others to the selected one, and toolbar controls that don't apply to a layout are hidden. Hosts can pass `curveIdx` (the spectrum selected on open) and `sweepExtent` (a zoom to restore) (#310)
- Analysis and prediction with several NMR or IR spectra open. The simulation and Predict's counts follow the selected spectrum, and a host that tags `forecast.predictions.curveIdx` keeps predictions per spectrum. Untagged predictions behave as before (#354)

### Changed
- Standalone page: save posts the selected spectrum's integration and multiplicity entry (`{}` when there is none) instead of the whole list, and uploads up to 200 MB (#347)
- Clear All Multiplicity also removes the multiplets' integrations (#310)
- The npm package no longer ships compiled tests, fixtures or the dev page (1.8.5 published 292 files, 8.4 MB unpacked; 1.9.0 has 214 files, 1.1 MB). `@babel/runtime` is declared, `regenerator-runtime` is no longer needed, and `typescript`, `@types/*` and `browserslist` are dev dependencies (#346)

### Fixed
- Acetone-d6's 13C reference is 29.84 ppm, not 29.64. Spectra saved with the old value reopen referenced to the new one. Ship with a chem-spectra-app that has the same correction (#358)
- Predict's "expected" count no longer merges predicted signals that differ by less than 0.005 ppm (#361)
- With several spectra open, Restore Threshold and the edit toggle act on the selected spectrum, and each spectrum keeps (and saves) its own reference threshold. Opening another set of spectra resets the thresholds (#355, #310)
- Switching between HPLC UV/VIS and NMR no longer leaves the previous spectrum's peak labels, AUC or integral bars, and the multi-spectrum chart always redraws peak markers on a curve switch (#355)
- The analysis view no longer crashes while predictions are incomplete (#354)
- Standalone page: chem-spectra-app's reason is shown when it refuses a request, a refused save no longer downloads the error as a zip, a failed prediction no longer stops the page, Refresh Simulation asks for a simulation, and empty optional fields are left out instead of sent as "undefined" (#347)

### Documentation
- The manual moved to `docs/user-manual.md` and describes the current editor; `DEMO_MANUAL.md` stays as a pointer. New `docs/standalone-client.md`. The standalone page's "User manual" link opens `docs/user-manual.md` (#348, #347)

### CI
- Lint runs over all of `src/` in the unit-test job; `.nvmrc` sets one Node version for every workflow; a `verify:dist` check keeps `dist/` in step with `src/`; E2E runs on Cypress's bundled Electron (#346, #310)

### Dependencies
- Bump shell-quote 1.10.0 → 1.12.0 (#349), source-map-js 1.2.1 → 1.2.2 (#350), handlebars 4.7.9 → 4.7.10 (#351), compression 1.8.1 → 1.8.2 (#352), follow-redirects 1.16.0 → 1.16.2 (#353, #365), proxy-addr 2.0.7 → 2.0.8 (#356), launch-editor 2.14.1 → 2.14.2 (#357), brace-expansion 1.1.15 → 1.1.21 (#359), fast-uri 3.1.7 → 3.1.9 (#362), postcss-selector-parser 6.1.2 → 6.1.5 (#363), node-forge 1.4.0 → 1.4.3 (#364, #367), js-yaml 3.14.2 → 3.15.2 (#366), form-data 3.0.4 → 3.0.5 (#368), cross-spawn 7.0.6 → 7.1.2 (#369)
- Add `humps` and `base-64` for the standalone page (#347)

[1.9.0]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.9.0

## [1.8.5] - 2026-10-04

### Fixed
- A JCAMP whose `##DATA TYPE` the editor doesn't recognise now opens in the neutral PLAIN layout, with a non-reversed x-axis, instead of keeping the previous spectrum's layout and its NMR controls. Gel permeation chromatography is now read as SEC. The MS bar chart no longer crashes when a threshold comes out empty, and LC/MS panes no longer grow without bound in an unsized host (#336)
- NMR: opening a spectrum without multiplets right after one with multiplets no longer leaves the previous spectrum's multiplet bars and labels on the chart (#342)

[1.8.5]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.5

## [1.8.4] - 2026-09-25

### Fixed
- NMR: simulated peaks returned by the host's Refresh Simulation now show in place, without reopening the editor (#339)

[1.8.4]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.4

## [1.8.3] - 2026-09-24

### Fixed
- Multi-curve: opening a spectrum no longer loops into "Maximum update depth exceeded" when the host rebuilds its entity on every render, and Clear All Peaks now persists (#330)
- The editor fits the space its host gives it: charts draw at their container's size, the toolbar wraps with Layout first and Submit last in every layout, and the info panel scrolls as one (#335)

### Dependencies
- Bump fast-uri 3.1.5 → 3.1.7 (#332)
- Bump browserslist 4.28.2 → 4.28.7 (#333)

[1.8.3]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.3

## [1.8.2] - 2026-08-27

### Fixed
- LC/MS retention time is normalized to minutes and the UV and TIC panes share an aligned domain (#323)
- LC/MS: a UV/VIS axis delivered in seconds behind a MINUTES label is corrected (#326)
- LC/MS: the three-graph stack, the toolbar and the panel now fit their container (#325)
- CV: an incomplete feature no longer takes the whole editor down (#327)

[1.8.2]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.2

## [1.8.1] - 2026-08-25

### Fixed
- LC/MS layout detection: a plain MS jcamp is no longer rendered with the LC/MS layout (#322)

### Dependencies
- Bump shell-quote 1.8.4 → 1.10.0 (#319)
- Bump fast-uri 3.1.2 → 3.1.5 (#320)

[1.8.1]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.1

## [1.8.0] - 2026-06-29

### Added
- LC/MS visualization support for OpenLab and Chemstation data (#289)
- Two-click integration: creation, split, and visual split with JCAMP persistence (#303)
- Developer architecture documentation (#307)

### Fixed
- LC/MS review regressions B1, B4–B7 (#316):
  - peak-add restored on non-LC/MS layouts (NMR/IR/MS)
  - `Convert2Peak` honours stored LC/MS peaks (with offset) instead of recomputing
  - CV current-density factor corrected for areas in mm² (chart, panel and submit/export)
  - crash guards for the UV-Vis viewer update path and `drawBar`

### CI / Build
- GitHub Actions moved to node24 action runtimes; Node pinned to 22.23.1 (#315)

### Dependencies
- Bump http-proxy-middleware 2.0.9 → 2.0.10 (#311)
- Bump tmp 0.2.4 → 0.2.7 (#306)

[1.8.0]: https://github.com/ComPlat/react-spectra-editor/releases/tag/v1.8.0
