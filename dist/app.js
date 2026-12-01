"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "FN", {
  enumerable: true,
  get: function get() {
    return _fn.default;
  }
});
Object.defineProperty(exports, "LIST_HOST_HOOK_CLASS", {
  enumerable: true,
  get: function get() {
    return _list_graph.LIST_HOST_HOOK_CLASS;
  }
});
exports.store = exports.SpectraEditor = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactRedux = require("react-redux");
var _redux = require("redux");
var _material = require("@mui/material");
var _reduxSaga = _interopRequireDefault(require("redux-saga"));
var _index = _interopRequireDefault(require("./reducers/index"));
var _index2 = _interopRequireDefault(require("./sagas/index"));
var _layer_init = _interopRequireDefault(require("./layer_init"));
var _fn = _interopRequireDefault(require("./fn"));
var _list_graph = require("./constants/list_graph");
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/function-component-definition */

// import { logger } from 'redux-logger';

// - - - store & middleware - - -
const sagaMiddleware = (0, _reduxSaga.default)();
const middlewares = [sagaMiddleware]; // logger

const store = exports.store = (0, _redux.compose)((0, _redux.applyMiddleware)(...middlewares))(_redux.createStore)(_index.default);
try {
  sagaMiddleware.run(_index2.default);
} catch (error) {
  // Keep startup failure visible without crashing silently.
  console.error('[SpectraEditor] Failed to start sagas', error); // eslint-disable-line no-console
}

// - - - helper - - -
const ensureQuillDelta = descs => {
  const isArr = Array.isArray(descs);
  return isArr ? descs : [{
    insert: descs
  }];
};

// - - - React - - -
// LC/MS: when `onLcmsPageRequest` is set, the host (e.g. ELN) must reload `multiEntities`
// with MS data for the requested RT/polarity. Triggers include `user_click`, `initial`,
// and `tic_polarity` (TIC polarity dropdown). The standalone demo in `src/dev/index.tsx`
// implements a local mock via `buildLcmsStandaloneMultiEntities`.
const SpectraEditor = ({
  entity,
  others = {
    others: [],
    addOthersCb: false
  },
  cLabel = '',
  xLabel = '',
  yLabel = '',
  operations = [],
  forecast = {},
  molSvg = '',
  editorOnly = false,
  descriptions = [],
  exactMass = '',
  canChangeDescription = false,
  onDescriptionChanged,
  multiEntities = [],
  multiMolSvgs = [],
  entityFileNames = [],
  userManualLink = {},
  curveIdx,
  sweepExtent,
  onLcmsPageRequest = null
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactRedux.Provider, {
  store: store,
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_material.StyledEngineProvider, {
    injectFirst: true,
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_layer_init.default, {
      entity: entity,
      multiEntities: multiEntities,
      curveIdx: curveIdx,
      sweepExtent: sweepExtent,
      entityFileNames: entityFileNames,
      userManualLink: userManualLink,
      others: others,
      cLabel: cLabel,
      xLabel: xLabel,
      yLabel: yLabel,
      forecast: forecast,
      operations: operations,
      descriptions: ensureQuillDelta(descriptions),
      molSvg: molSvg,
      multiMolSvgs: multiMolSvgs,
      editorOnly: editorOnly,
      exactMass: exactMass,
      canChangeDescription: canChangeDescription,
      onDescriptionChanged: onDescriptionChanged,
      onLcmsPageRequest: onLcmsPageRequest
    })
  })
});
exports.SpectraEditor = SpectraEditor;