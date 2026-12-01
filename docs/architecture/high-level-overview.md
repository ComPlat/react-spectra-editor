# High-Level Overview

This page describes the high-level architecture of `@complat/react-spectra-editor`. The public entry point is `SpectraEditor` in [`src/app.tsx`](../../src/app.tsx).

The package is a stateful React editor for chemical spectra. A host application owns data loading, backend communication, persistence, and product workflows. The editor owns client-side spectrum rendering, editing interactions, Redux state orchestration, and callback-based integration.

## Project Purpose

`react-spectra-editor` provides an embedded editor for viewing and editing chemical spectra. The package supports NMR, IR, MS, UV, CV, XRD, and additional layout types listed in [`src/constants/list_layout.ts`](../../src/constants/list_layout.ts). See [`README.md`](../../README.md) for the published feature summary.

Supported layout identifiers include:

- `PLAIN`
- `IR`
- `RAMAN`
- `UV/VIS`
- `1H`, `13C`, `19F`, `31P`, `15N`, `29Si`
- `MS`
- `THERMOGRAVIMETRIC ANALYSIS`
- `X-RAY DIFFRACTION`
- `HPLC UV/VIS`
- `CYCLIC VOLTAMMETRY`
- `CIRCULAR DICHROISM SPECTROSCOPY`
- `SIZE EXCLUSION CHROMATOGRAPHY`
- `AIF`
- `Emissions`
- `DLS ACF`
- `DLS intensity`
- `DIFFERENTIAL SCANNING CALORIMETRY`
- `GAS CHROMATOGRAPHY`
- `LC/MS`

`PLAIN` is the fallback: a JCAMP-DX file whose `##DATA TYPE` the editor does not recognise opens in it, with neutral controls and a non-reversed x-axis, and the user can pick a layout by hand.

The editor supports these main user-facing responsibilities:

- Display spectrum data as line charts, MS bar charts, or multi-spectrum overlays.
- Navigate spectra through zooming, brushing, scan selection, and curve selection, and invert the y-axis as a viewing preference (seeded from a file's `##$CSINVERTY` record).
- Edit peak data, thresholds, shifts, integrations, multiplicities, and cyclic voltammetry peaks.
- Compare compatible spectra through the comparison panel.
- Submit edited spectrum payloads through host-provided operations.
- Trigger prediction workflows and display forecast results when the host supplies `forecast` props and callbacks.

The package provides these main technical responsibilities:

- Convert JCAMP sources into the editor data model through `ExtractJcamp` in [`src/helpers/chem.ts`](../../src/helpers/chem.ts).
- Initialize Redux state from host-provided props in [`src/layer_init.tsx`](../../src/layer_init.tsx).
- Derive renderable spectrum inputs through selectors and helpers in [`src/helpers/chem.ts`](../../src/helpers/chem.ts) and [`src/helpers/extractParams.ts`](../../src/helpers/extractParams.ts).
- Select the appropriate rendering branch in [`src/layer_content.tsx`](../../src/layer_content.tsx).
- Render spectra with D3/SVG through [`src/components/d3_line`](../../src/components/d3_line), [`src/components/d3_rect`](../../src/components/d3_rect), and [`src/components/d3_multi`](../../src/components/d3_multi).
- Coordinate editing workflows through Redux reducers, undoable state, and Redux Saga.
- Expose integration helpers through `FN` in [`src/fn.ts`](../../src/fn.ts).

## Technology Stack

| Technology | Source files | Architectural role |
|---|---|---|
| React 17 & 18 | [`package.json`](../../package.json), [`src/app.tsx`](../../src/app.tsx) | Peer dependency `^17.0.2 \|\| ^18.0.0`. Vitest tests run on React 18 (`@testing-library/react@16`) and `pnpm smoke:react17` verifies packed-tarball rendering on React 17. |
| TypeScript | [`tsconfig.json`](../../tsconfig.json), [`tsconfig.build.json`](../../tsconfig.build.json) | All source and test files are written in strict TypeScript (`pnpm typecheck`), with `.d.ts` / `.d.mts` declarations emitted for consumers. |
| React Redux | [`src/app.tsx`](../../src/app.tsx), [`src/reducers/index.ts`](../../src/reducers/index.ts) | Holds the editor-wide state model for layouts, UI mode, thresholds, peaks, integrations, multiplicities, curves, forecast state, comparison state, and cyclic voltammetry data. |
| Redux Saga | [`src/app.tsx`](../../src/app.tsx), [`src/sagas/index.ts`](../../src/sagas/index.ts) | Coordinates action-driven workflows that span multiple reducers, especially UI interactions, resets, metadata calculation, multiplicity updates, and multi-entity initialization. |
| Redux Undo | [`src/reducers/undo_redo_config.ts`](../../src/reducers/undo_redo_config.ts), [`src/reducers/reducer_edit_peak.ts`](../../src/reducers/reducer_edit_peak.ts), [`src/reducers/reducer_integration.ts`](../../src/reducers/reducer_integration.ts), [`src/reducers/reducer_multiplicity.ts`](../../src/reducers/reducer_multiplicity.ts) | Provides bounded undo/redo history for editing-sensitive state: peaks, integrations, and multiplicities. |
| D3 | [`src/components/d3_line`](../../src/components/d3_line), [`src/components/d3_rect`](../../src/components/d3_rect), [`src/components/d3_multi`](../../src/components/d3_multi), [`src/helpers/mount.ts`](../../src/helpers/mount.ts) | Owns SVG rendering, axes, grids, paths, brushes, tooltips, markers, overlays, comparison lines, integrations, and multiplicity visualization. |
| Material UI + Emotion | [`src/app.tsx`](../../src/app.tsx), [`src/helpers/with_styles.tsx`](../../src/helpers/with_styles.tsx), [`src/components/cmd_bar/index.tsx`](../../src/components/cmd_bar/index.tsx), [`src/components/panel/index.tsx`](../../src/components/panel/index.tsx) | Provides UI structure for grids, buttons, tooltips, accordions, panel styling, and theme integration via Emotion (`@mui/styles` removed). |
| `jcampconverter` | [`src/helpers/chem.ts`](../../src/helpers/chem.ts), [`package.json`](../../package.json) | Converts JCAMP input into the internal `entity` shape consumed by initialization, selectors, and viewers. |
| `reselect` | [`src/helpers/chem.ts`](../../src/helpers/chem.ts) | Memoizes derived rendering data such as seed points, peaks, thresholds, comparisons, and frequency values. |
| Vite 8 & Vitest 5 | [`vite.config.mjs`](../../vite.config.mjs), [`package.json`](../../package.json) | Runs the dev server (`pnpm start` for the standalone client, `pnpm start:dev` for the editor dev page), production app `build`, and unit/integration tests (`pnpm test`). |
| `tsup` library build | [`tsup.config.ts`](../../tsup.config.ts), [`package.json`](../../package.json) | Emits dual ESM (`.mjs`) + CJS (`.cjs`) bundles and `.d.ts` / `.d.mts` declarations into `dist/` for `.` and `./standalone` (`./dist/standalone` compatibility alias), checked by `pnpm verify:dist`. Dev-server pages (`src/index.ts`, `src/dev/`, `src/standalone_page.tsx`) are not published. |
| ESLint 9 flat config | [`eslint.config.mjs`](../../eslint.config.mjs) | `pnpm lint` checks all of `src/`, tests included (excluding `src/__tests__/fixtures/**`). CI runs it alongside `pnpm typecheck` before tests. |
| Cypress 14 | [`cypress.config.ts`](../../cypress.config.ts) | End-to-end tests against the editor dev page (`pnpm start:dev`, then `pnpm e2e`; runs on `chrome` in CI). |

## System Boundaries

The package is an embedded editor. It owns the in-browser editing experience and delegates persistence, prediction services, and product workflows to the host application.

![Frontend Context Map](../diagrams/generated/frontend-context-map.svg)

### Frontend Package Responsibilities

The package owns:

- The public editor component, `SpectraEditor`, exported from [`src/app.tsx`](../../src/app.tsx).
- The internal Redux store, reducers, and sagas.
- JCAMP conversion helpers exposed through `FN.ExtractJcamp`.
- Spectrum rendering through D3/SVG viewers.
- Editor controls for viewer mode, zoom, peak editing, integration, multiplicity, submit, thresholds, layout, wavelength, axes, detector, and cyclic voltammetry density.
- Panel UI for spectrum information, peaks, multiplicity, comparisons, graph selection, and cyclic voltammetry data.
- Construction of host-facing submit payloads in [`src/components/cmd_bar/r05_submit_btn.tsx`](../../src/components/cmd_bar/r05_submit_btn.tsx).
- Construction of host-facing prediction payloads in [`src/components/cmd_bar/r06_predict_btn.tsx`](../../src/components/cmd_bar/r06_predict_btn.tsx).

### Host Application Responsibilities

The host application owns the application context around the editor:

- Loading spectrum data and passing it as `entity` or `multiEntities`.
- Calling backend services and persisting edited results.
- Providing submit operations through the `operations` prop.
- Providing prediction callbacks and forecast state through the `forecast` prop.
- Providing comparison data and file import behavior through the `others` prop and `addOthersCb`.
- Handling rich description changes through `onDescriptionChanged`.
- Owning authentication, authorization, routing, ELN synchronization, and product-level navigation.

### Data Entry and Exit Points

Data enters the editor through props:

- `entity` initializes the main spectrum.
- `multiEntities` initializes multi-spectrum and cyclic voltammetry workflows.
- `others` initializes comparison spectra and the comparison import callback.
- `forecast` initializes prediction state and prediction callbacks.
- `descriptions`, `molSvg`, `multiMolSvgs`, `exactMass`, `entityFileNames`, and labels provide display context.

Edited data exits the editor through callbacks:

- `operation.value(payload)` receives the submit payload built by [`src/components/cmd_bar/r05_submit_btn.tsx`](../../src/components/cmd_bar/r05_submit_btn.tsx).
- `forecast.btnCb(payload)` receives prediction requests.
- `forecast.refreshCb(payload)` receives simulation refresh requests.
- `forecast.predictions.curveIdx`, when a host sets it, ties those predictions to one curve of a multi-spectrum view.
- `forecast.inputCb(...)` is passed into forecast viewers for analysis interactions.
- `others.addOthersCb({ jcamps })` receives dropped comparison files from [`src/components/panel/compare.tsx`](../../src/components/panel/compare.tsx).
- `onDescriptionChanged(delta)` receives user-authored rich description changes from the info panel flow.

The integration model is callback-driven. The editor manages local rendering and editing state, then returns structured payloads to the host for persistence, prediction, and synchronization.

## Global Architecture

The application composition starts in [`src/app.tsx`](../../src/app.tsx). `SpectraEditor` creates the Redux store, starts the root saga, wraps the editor in the Redux `Provider`, applies Material UI style injection, and renders `LayerInit`.

![Application Composition](../diagrams/generated/application-composition.svg)

### Main Layers

| Layer | File | Responsibility |
|---|---|---|
| `SpectraEditor` | [`src/app.tsx`](../../src/app.tsx) | Public component boundary, Redux provider setup, saga startup, helper export through `FN`. |
| `LayerInit` | [`src/layer_init.tsx`](../../src/layer_init.tsx) | Converts host props into Redux initialization actions and chooses the workspace: `HPLCViewer` for an LC/MS group, `MultiJcampsViewer` for several entities or cyclic voltammetry, otherwise `LayerPrism`. |
| `LayerPrism` | [`src/layer_prism.tsx`](../../src/layer_prism.tsx) | Main single-entity workspace. It composes the command bar, content viewer, and side panels. |
| `LayerContent` | [`src/layer_content.tsx`](../../src/layer_content.tsx) | Selects `ForecastViewer` when `forecast` is non-empty and the layout supports prediction (NMR, IR, UV/VIS including HPLC UV/VIS, XRD); otherwise `ViewerRect` for MS and LC/MS, or `ViewerLine` for other layouts. |
| `MultiJcampsViewer` | [`src/components/multi_jcamps_viewer.tsx`](../../src/components/multi_jcamps_viewer.tsx) | Multi-entity and cyclic voltammetry workspace. It composes the command bar, `ViewerMulti`, cyclic voltammetry panel, and side panels. |
| `HPLCViewer` | [`src/components/hplc_viewer.tsx`](../../src/components/hplc_viewer.tsx) | LC/MS workspace for a group of TIC, UV/VIS and m/z entities. It composes the command bar, the stacked `ViewerLineRect` charts, and side panels; m/z pages can be requested from the host through `onLcmsPageRequest`. |
| `CmdBar` | [`src/components/cmd_bar/index.tsx`](../../src/components/cmd_bar/index.tsx) | Central command surface for editing and display actions. |
| `PanelViewer` | [`src/components/panel/index.tsx`](../../src/components/panel/index.tsx) | Side-panel system for metadata, peaks, multiplicity, comparisons, graph selection, and CV data. |
| D3 viewers | [`src/components/d3_line`](../../src/components/d3_line), [`src/components/d3_rect`](../../src/components/d3_rect), [`src/components/d3_multi`](../../src/components/d3_multi) | Rendering branches for line spectra, MS spectra, and multi-spectrum/CV views. |

Redux crosses the full tree. Components derive render data from Redux and props, dispatch actions from UI interactions, and rely on sagas to coordinate cross-slice workflows.

## Rendering Architecture

Rendering is split between React composition and D3-managed SVG drawing. [`src/layer_content.tsx`](../../src/layer_content.tsx) selects the viewer branch from the active layout and forecast state.

![Rendering Branches](../diagrams/generated/rendering-branches.svg)

| Branch | Viewer | Used for |
|---|---|---|
| Line | [`ViewerLine`](../../src/components/d3_line/index.tsx) | Line-chart layouts (NMR, IR, UV/VIS, XRD, Raman, and related types) |
| MS | [`ViewerRect`](../../src/components/d3_rect/index.tsx) | Mass spectrometry bar charts |
| Multi | [`ViewerMulti`](../../src/components/d3_multi/index.tsx) | `multiEntities` overlays and cyclic voltammetry |
| LC/MS | [`ViewerLineRect`](../../src/components/d3_line_rect/index.tsx) | LC/MS groups: the UV/VIS line chart, the TIC (positive and negative traces), and the m/z bar chart, stacked |

React mounts containers and passes Redux-derived inputs; D3 focus classes own the SVG lifecycle (`create` / `update`, brush, overlays). See [Frontend Architecture: Rendering Pipeline](frontend-architecture.md#rendering-pipeline-architecture) for the full pipeline, helpers, and debugging notes.

## State Management

Redux and Redux Saga coordinate editor-wide state from [`src/reducers/index.ts`](../../src/reducers/index.ts) and [`src/sagas/index.ts`](../../src/sagas/index.ts). Undoable editing applies to peaks, integrations, and multiplicities. `LayerInit` initializes state from host props; D3 viewers dispatch `resetAll(feature)` to stay aligned with the active feature.

See [Frontend Architecture](frontend-architecture.md) for reducer domains, saga modules, the data transformation pipeline, multi-curve/CV behavior, and runtime synchronization flows.

## Second Entry Point: the Standalone Client

The package also ships `ChemSpectraClient` at `@complat/react-spectra-editor/standalone` (with `@complat/react-spectra-editor/dist/standalone` as a compatibility alias): the ChemSpectra upload page, which hosts `SpectraEditor` itself and calls a chem-spectra-app backend. It is a separate entry point, so the main entry does not load it. See [Standalone ChemSpectra Client](../standalone-client.md).

## Related Documentation

- [Frontend Architecture](frontend-architecture.md): Redux, sagas, pipelines, host contracts, and synchronization
- [Diagram Generation](../diagram.md): maintain architecture diagrams
