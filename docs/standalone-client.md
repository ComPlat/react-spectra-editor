# Standalone ChemSpectra Client

`ChemSpectraClient` is the ChemSpectra upload page: a spectrum, molfile and prediction-JSON input
around the editor, with no login and no persistence. It was published separately as
`@complat/chem-spectra-client`, which pinned an old editor release. It now lives in this package,
under [`src/standalone/`](../src/standalone), and always uses this package's editor.

## Using it

```js
import { ChemSpectraClient } from '@complat/react-spectra-editor/standalone';

<ChemSpectraClient />            // full page: molfile, spectrum and prediction inputs
<ChemSpectraClient editorOnly /> // spectrum input only
```

`@complat/react-spectra-editor/dist/standalone` is kept in `package.json` `"exports"` as a compatibility alias.

- It is a separate entry point. The main entry (`dist/app.mjs` / `dist/app.cjs`) loads nothing from
  `standalone/`, so hosts that embed only the editor are unaffected.
- It talks to a [chem-spectra-app](https://github.com/ComPlat/chem-spectra-app) backend on the
  same origin: run it with `pnpm start` (below), which proxies the backend calls.
- It accepts files up to 200 MB.
- It ships no CSS: nothing under `src/standalone/` may import a stylesheet, so the published
  library bundle has no CSS side-effect imports that would break a host's build.

## Running it locally

`pnpm start` serves the page against the chem-spectra-app at `CHEM_SPECTRA_APP_URL`, and proxies
the backend calls to it. The URL is required: without it, `pnpm start` stops and says so.

```bash
CHEM_SPECTRA_APP_URL=http://localhost:3007 pnpm start
CHEM_SPECTRA_APP_URL=https://your-backend PORT=4010 pnpm start
CHEM_SPECTRA_APP_URL=http://localhost:3007 CHEM_SPECTRA_EDITOR_ONLY=true pnpm start
```

The page is on port 4000 unless `PORT` is set (chem-spectra-app's `just serve` also uses 4000,
so set `PORT` when running both that way). `CHEM_SPECTRA_EDITOR_ONLY=true` serves the
`editorOnly` variant.

`pnpm start:dev` serves the editor dev page instead: the editor with the test fixtures as sample
spectra and host callbacks that only log, for developing the editor and for the Cypress specs.

How it fits together, all dev-server only and never compiled into `dist/`:

- [`scripts/start.js`](../scripts/start.js) picks the page and sets `VITE_PAGE` (Vite exposes
  `VITE_*` variables to client code).
- [`src/index.ts`](../src/index.ts) loads [`src/standalone_page.tsx`](../src/standalone_page.tsx) or
  [`src/dev/index.tsx`](../src/dev/index.tsx) with a dynamic `import()`, so each page's bundle holds
  only its own code; the client's has none of the sample spectra.
- [`vite.config.mjs`](../vite.config.mjs) forwards `/api/v1/chemspectra` to
  `CHEM_SPECTRA_APP_URL` with `requestTimeout = 0`, for the client's start only.

## How it is built

| Part | Files | Role |
|---|---|---|
| Entry | `index.tsx`, `store.ts` | `ChemSpectraClient` and `createClientStore()`. The store and its root saga are created on the first render, once per page, not on import. |
| Page | `frame.tsx`, `components/input_*.tsx`, `notice.tsx`, `loading.tsx` | Dropzones for the spectrum, molfile and prediction JSON, the submit form, notices and the loading overlay. |
| Editor host | `components/content.tsx` | Renders `SpectraEditor` with the converted file, builds its `operations`, `forecast` and `others`, and shows written peaks or multiplicities in a text area. |
| State | `reducers/` | `file`, `mol`, `predict`, `desc`, `jcamp` (comparison spectra), `notice`, `loading`, `form`. |
| Effects | `sagas/`, `fetchers/` | Upload checks and every backend call. |

The client has its own Redux store; the editor keeps its own, as it does in any host.

## Backend calls

All are `POST` with `FormData` and `credentials: 'same-origin'`:

| Endpoint | Sent by | Returns |
|---|---|---|
| `/api/v1/chemspectra/file/convert` | submitting a spectrum, adding a comparison spectrum | base64 JCAMP (`jcamp`) or a list (`list_jcamps`), plus a preview image |
| `/api/v1/chemspectra/file/save` | the **save** operation | a zip, downloaded as `<filename>.zip` |
| `/api/v1/chemspectra/file/refresh` | the editor's **Refresh Simulation** | a refreshed JCAMP |
| `/api/v1/chemspectra/molfile/convert` | dropping a `.mol` file | SVG, SMILES and mass |
| `/api/v1/chemspectra/predict/infrared`, `/predict/nmr_peaks_form` | the editor's **Predict** | prediction results |

Save posts `src`, `dst`, `molfile`, `filename`, `peaks_str`, `shift_select_x`, `shift_ref_name`,
`shift_ref_value`, `mass`, `scan`, `thres`, `predict`, `integration`, `multiplicity`,
`wave_length`, `cyclic_volta`, `dsc_meta_data` and, for multi-spectrum uploads, `dst_list`. The
unit tests pin this list field by field.

## Contract with the editor

- **Operations** (write peaks, write multiplicity, save) receive the Submit payload
  `{ spectra_list: [perCurvePayload, ...], curveSt: { curveIdx } }`. In each per-curve payload
  the shift, integration and multiplicity are the selected entry, not whole lists.
  `resolveOperationParams` in `content.tsx` picks the selected curve and rebuilds the index-keyed
  lists the formatting helpers expect.
- **Save** posts the selected curve's own integration and multiplicity entry, which is what
  chem-spectra-app reads. A curve the editor holds no entry for is posted as `{}` (none), never
  another curve's data. This is the normal case for cyclic voltammetry, where the editor keeps
  one integration and one multiplicity entry but a shift per curve. See `buildSavePayload`.
- **Forecast** callbacks (`btnCb` for prediction, `refreshCb` for simulation refresh) receive the
  flat payload with whole lists, unchanged from older releases.

The contract tests in
[`src/__tests__/units/standalone/`](../src/__tests__/units/standalone) render the real editor and
click its Submit, Predict and Refresh buttons, with only drawing and `fetch` stubbed, so a
reshaped payload fails a test.

## Known limitations

- No LC/MS: save sends no `lcms_*` fields, and the editor's LC/MS page requests are not wired.
- Saving a multi-spectrum upload sends the selected curve, with the other converted files as
  `dst_list`, as the old client did. The ELN saves every curve in `spectra_list`.
