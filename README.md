# react-spectra-editor

An editor to view and edit chemical spectra: NMR, IR, Raman, UV/VIS, MS, LC/MS, HPLC, GC, SEC, XRD, cyclic voltammetry, DSC, TGA and more. JCAMP-DX files whose data type it does not recognise open in a neutral plain layout.

![GitHub package.json version](https://img.shields.io/github/package-json/v/ComPlat/react-spectra-editor)
![Testing](https://github.com/ComPlat/react-spectra-editor/actions/workflows/testing.yml/badge.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

### Usage

#### Installing from npm
With pnpm
```
$ pnpm add @complat/react-spectra-editor
```

Or with npm / yarn
```
$ npm i @complat/react-spectra-editor
```

#### Installing from github source
```
$ pnpm add https://github.com/ComPlat/react-spectra-editor
```

> **Runtime & bundler notes (`v2.0.0+`):** Requires Node `^20.19.0 || >=22.12.0` when importing the CJS build (`require('d3')` loads ESM `d3@7`). The ESM build is emitted as `.js`, so webpack 5 bundles it without `resolve: { fullySpecified: false }` (checked with React 17 by `pnpm smoke:webpack5`).

#### Allows users manual edit spectra's description
1. Set *canChangeDescription* to be ***true***
2. Handle changed value on function *onDescriptionChanged*. The content is formatted with [Delta Object](https://quilljs.com/docs/delta/)

#### Editor dev page
For developing the editor: the editor with built-in sample spectra, and host callbacks that only log. No backend needed. It is what the E2E tests open.
```
$ pnpm install

$ pnpm start:dev                                          # http://localhost:3000
```

#### Standalone ChemSpectra client
The ChemSpectra upload page (spectrum, molfile and prediction-JSON inputs around the editor), formerly published as `@complat/chem-spectra-client`, ships with the editor as a separate entry point (`@complat/react-spectra-editor/standalone`, with `@complat/react-spectra-editor/dist/standalone` kept as a compatibility alias). The main entry does not load it.
```
import { ChemSpectraClient } from '@complat/react-spectra-editor/standalone';

<ChemSpectraClient />            // full page: molfile, spectrum and prediction inputs
<ChemSpectraClient editorOnly /> // spectrum input only
```
It talks to a [chem-spectra-app](https://github.com/ComPlat/chem-spectra-app) backend, served from the same origin, with these calls:
`POST /api/v1/chemspectra/file/convert`, `file/save` and `file/refresh`, `molfile/convert`, and `predict/nmr_peaks_form` and `predict/infrared`.

To run it, `pnpm start` serves it against the chem-spectra-app at `CHEM_SPECTRA_APP_URL` (local or remote; required), and proxies the backend calls above to it. The page is on port 4000 unless `PORT` is set; `CHEM_SPECTRA_EDITOR_ONLY=true` serves the `editorOnly` variant:
```
$ pnpm install

$ CHEM_SPECTRA_APP_URL=http://localhost:3007 pnpm start
```

See [the standalone client docs](docs/standalone-client.md) for its backend calls, its contract with the editor, and its known limitations.

### Demo & Manual

[User manual](docs/user-manual.md): try the editor, then a step-by-step guide to every toolbar action.

### Documentation

- [Developer documentation](docs/README.md): architecture and diagrams

### Testing
#### Lint
```
$ pnpm lint
```
Checks all of `src/`, tests included (ESLint 9 flat config). CI runs it alongside TypeScript typechecking before the unit tests.

#### Typecheck
```
$ pnpm typecheck
```

#### Unit test
```
$ pnpm test
```

#### React 17 consumer smoke test
```
$ pnpm smoke:react17
```

#### Webpack 5 consumer smoke test
```
$ pnpm smoke:webpack5
```

#### E2E test
```
$ pnpm start:dev
```

Open another terminal
```
$ pnpm e2e
```


## Acknowledgments

This project has been funded by the **[DFG]**.

[![DFG Logo]][DFG]


Funded by the [Deutsche Forschungsgemeinschaft (DFG, German Research Foundation)](https://www.dfg.de/) under the [National Research Data Infrastructure – NFDI4Chem](https://nfdi4chem.de/) – Projektnummer **441958208** since 2020.

Funded by the [Helmholtz Association](https://www.helmholtz.de/en/) under the program Biointerfaces (BIF-TM); currently supported by the Helmholtz program Information (until 2027).


[DFG]: https://www.dfg.de/en/
[DFG Logo]: https://chemotion.net/img/logos/DFG_logo.png
