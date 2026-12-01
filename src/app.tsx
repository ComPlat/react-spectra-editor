/* eslint-disable react/function-component-definition */
import React from 'react';
import { Provider } from 'react-redux';
import { createStore, compose, applyMiddleware } from 'redux';
import { StyledEngineProvider } from '@mui/material';

import createSagaMiddleware from 'redux-saga';
// import { logger } from 'redux-logger';

import reducers from './reducers/index';
import sagas from './sagas/index';
import LayerInit from './layer_init';
import FN from './fn';
import { LIST_HOST_HOOK_CLASS } from './constants/list_graph';
import type { AnyRecord } from './types/index';

export interface QuillDeltaOp {
  insert?: string | AnyRecord;
  attributes?: AnyRecord;
  [key: string]: any;
}

export interface SpectraOperation {
  name: string;
  value: (...args: any[]) => any;
  [key: string]: any;
}

export interface SpectraOthers {
  others?: AnyRecord[];
  addOthersCb?: ((...args: any[]) => any) | false;
  [key: string]: any;
}

export interface SweepExtentProp {
  xExtent?: [number, number] | boolean;
  yExtent?: [number, number] | boolean;
  [key: string]: any;
}

export interface LcmsPageRequest {
  retentionTime?: number | null;
  polarity?: string;
  trigger?: string;
  [key: string]: any;
}

export interface SpectraEditorProps {
  entity: AnyRecord;
  multiEntities?: AnyRecord[];
  curveIdx?: number;
  sweepExtent?: SweepExtentProp;
  entityFileNames?: string[];
  others?: SpectraOthers;
  cLabel?: string;
  xLabel?: string;
  yLabel?: string;
  forecast?: AnyRecord;
  operations?: SpectraOperation[];
  descriptions?: string | QuillDeltaOp[];
  molSvg?: string;
  multiMolSvgs?: string[];
  editorOnly?: boolean;
  canChangeDescription?: boolean;
  onDescriptionChanged?: (...args: any[]) => void;
  onLcmsPageRequest?: ((request: LcmsPageRequest) => void) | null;
  userManualLink?: Record<string, string>;
  exactMass?: string;
}

// - - - store & middleware - - -
const sagaMiddleware = createSagaMiddleware();
const middlewares = [sagaMiddleware]; // logger

const store = compose(
  applyMiddleware(...middlewares),
)(createStore)(reducers);

try {
  sagaMiddleware.run(sagas);
} catch (error) {
  // Keep startup failure visible without crashing silently.
  console.error('[SpectraEditor] Failed to start sagas', error); // eslint-disable-line no-console
}

// - - - helper - - -
const ensureQuillDelta = (descs: string | QuillDeltaOp[]): QuillDeltaOp[] => {
  const isArr = Array.isArray(descs);
  return isArr ? descs : [{ insert: descs }];
};

// - - - stable default props - - -
const DEFAULT_OTHERS: SpectraOthers = { others: [], addOthersCb: false };
const DEFAULT_OPERATIONS: SpectraOperation[] = [];
const DEFAULT_FORECAST: AnyRecord = {};
const DEFAULT_DESCRIPTIONS: QuillDeltaOp[] = [];
const DEFAULT_MULTI_ENTITIES: AnyRecord[] = [];
const DEFAULT_MULTI_MOL_SVGS: string[] = [];
const DEFAULT_ENTITY_FILE_NAMES: string[] = [];
const DEFAULT_USER_MANUAL_LINK: Record<string, string> = {};

// - - - React - - -
// LC/MS: when `onLcmsPageRequest` is set, the host (e.g. ELN) must reload `multiEntities`
// with MS data for the requested RT/polarity. Triggers include `user_click`, `initial`,
// and `tic_polarity` (TIC polarity dropdown). The standalone demo in `src/dev/index.tsx`
// implements a local mock via `buildLcmsStandaloneMultiEntities`.
const SpectraEditor: React.FC<SpectraEditorProps> = ({
  entity,
  others = DEFAULT_OTHERS,
  cLabel = '',
  xLabel = '',
  yLabel = '',
  operations = DEFAULT_OPERATIONS,
  forecast = DEFAULT_FORECAST,
  molSvg = '',
  editorOnly = false,
  descriptions = DEFAULT_DESCRIPTIONS,
  exactMass = '',
  canChangeDescription = false,
  onDescriptionChanged,
  multiEntities = DEFAULT_MULTI_ENTITIES,
  multiMolSvgs = DEFAULT_MULTI_MOL_SVGS,
  entityFileNames = DEFAULT_ENTITY_FILE_NAMES,
  userManualLink = DEFAULT_USER_MANUAL_LINK,
  curveIdx,
  sweepExtent,
  onLcmsPageRequest = null,
}) => (
  <Provider store={store}>
    <StyledEngineProvider injectFirst>
      <LayerInit
        entity={entity}
        multiEntities={multiEntities}
        curveIdx={curveIdx}
        sweepExtent={sweepExtent}
        entityFileNames={entityFileNames}
        userManualLink={userManualLink}
        others={others}
        cLabel={cLabel}
        xLabel={xLabel}
        yLabel={yLabel}
        forecast={forecast}
        operations={operations}
        descriptions={ensureQuillDelta(descriptions)}
        molSvg={molSvg}
        multiMolSvgs={multiMolSvgs}
        editorOnly={editorOnly}
        exactMass={exactMass}
        canChangeDescription={canChangeDescription}
        onDescriptionChanged={onDescriptionChanged}
        onLcmsPageRequest={onLcmsPageRequest}
      />
    </StyledEngineProvider>
  </Provider>
);

export {
  SpectraEditor, FN, store,
  // Published DOM hook class names - see docs/architecture/frontend-architecture.md.
  // Exported here so a host can reference them programmatically instead of deep-importing
  // dist/constants/list_graph or hard-coding the literals, which is the coupling the
  // constant exists to remove.
  LIST_HOST_HOOK_CLASS,
};
