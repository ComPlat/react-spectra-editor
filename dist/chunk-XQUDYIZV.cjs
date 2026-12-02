"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireWildcard(obj) { if (obj && obj.__esModule) { return obj; } else { var newObj = {}; if (obj != null) { for (var key in obj) { if (Object.prototype.hasOwnProperty.call(obj, key)) { newObj[key] = obj[key]; } } } newObj.default = obj; return newObj; } } function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; } var _class; var _class2;// src/app.tsx
var _reactredux = require('react-redux');
var _redux = require('redux');
var _material = require('@mui/material');
var _reduxsaga = require('redux-saga'); var _reduxsaga2 = _interopRequireDefault(_reduxsaga);

// src/reducers/index.ts


// src/constants/action_type.ts
var THRESHOLD = {
  UPDATE_VALUE: "THRESHOLD_UPDATE_VALUE",
  RESET_VALUE: "THRESHOLD_RESET_VALUE",
  TOGGLE_ISEDIT: "THRESHOLD_TOGGLE_ISEDIT",
  UPDATE_UPPER_VALUE: "THRESHOLD_UPDATE_UPPER_VALUE",
  UPDATE_LOWER_VALUE: "THRESHOLD_UPDATE_LOWER_VALUE"
};
var EDITPEAK = {
  ADD_POSITIVE: "ADD_TO_POSITIVE_EDITPEAK_LIST",
  ADD_NEGATIVE: "ADD_TO_NEGATIVE_EDITPEAK_LIST",
  RM_NEGATIVE: "RM_FROM_NEGATIVE_EDITPEAK_LIST",
  RM_POSITIVE: "RM_FROM_POSITIVE_EDITPEAK_LIST",
  SHIFT: "EDITPEAK_SHIFT",
  CLEAR_ALL: "EDITPEAK_CLEAR_ALL"
};
var STATUS = {
  TOGGLEBTNSUBMIT: "TOGGLE_BTN_SUBMIT",
  TOGGLEBTNALL: "TOGGLE_BTN_ALL",
  ENABLEBTNALL: "ENABLE_BTN_ALL"
};
var MANAGER = {
  RESETALL: "RESET_ALL",
  RESETSHIFT: "RESET_SHIFT",
  RESET_INIT_COMMON: "RESET_INIT_COMMON",
  RESET_INIT_NMR: "RESET_INIT_NMR",
  RESET_INIT_MS: "RESET_INIT_MS",
  RESET_INIT_COMMON_WITH_INTERGATION: "RESET_INIT_COMMON_WITH_INTERGATION",
  RESET_DETECTOR: "RESET_DETECTOR",
  RESET_MULTIPLICITY: "RESET_MULTIPLICITY"
};
var LAYOUT = {
  UPDATE: "UPDATE_LAYOUT"
};
var SHIFT = {
  SET_REF: "SHIFT_SET_REF",
  SET_PEAK: "SHIFT_SET_PEAK",
  RM_PEAK: "SHIFT_RM_PEAK"
};
var SCAN = {
  SET_TARGET: "SCAN_SET_TARGET",
  RESET_TARGET: "SCAN_RESET_TARGET",
  TOGGLE_ISAUTO: "SCAN_TOGGLE_ISAUTO"
};
var UI = {
  CLICK_TARGET: "UI_CLICK_TARGET",
  VIEWER: {
    SET_TYPE: "UI_VIEWER_SET_TYPE"
  },
  SWEEP: {
    SET_TYPE: "UI_SWEEP_SET_TYPE",
    SELECT: "UI_SWEEP_SELECT",
    SELECT_ZOOMIN: "UI_SWEEP_SELECT_ZOOMIN",
    SELECT_ZOOMIN_SUBVIEW: "UI_SWEEP_SELECT_ZOOMIN",
    SELECT_ZOOMRESET: "UI_SWEEP_SELECT_ZOOMRESET",
    SELECT_INTEGRATION: "UI_SWEEP_SELECT_INTEGRATION",
    SELECT_MULTIPLICITY: "UI_SWEEP_SELECT_MULTIPLICITY",
    SELECT_MULTIPLICITY_RDC: "UI_SWEEP_SELECT_MULTIPLICITY_RDC"
  },
  WHEEL: {
    SCROLL: "UI_WHEEL_SCROLL"
  },
  SUB_VIEWER: {
    DISPLAY_VIEWER_AT: "DISPLAY_VIEWER_AT"
  }
};
var FORECAST = {
  INIT_STATUS: "FORECAST_INIT_STATUS",
  SET_IR_STATUS: "FORECAST_SET_IR_STATUS",
  SET_NMR_STATUS: "FORECAST_SET_NMR_STATUS",
  CLEAR_STATUS: "FORECAST_CLEAR_STATUS"
};
var SUBMIT = {
  TOGGLE_IS_ASCEND: "SUBMIT_TOGGLE_IS_ASCEND",
  TOGGLE_IS_INTENSITY: "SUBMIT_TOGGLE_IS_INTENSITY",
  UPDATE_OPERATION: "SUBMIT_UPDATE_OPERATION",
  UPDATE_DECIMAL: "SUBMIT_UPDATE_DECIMAL"
};
var INTEGRATION = {
  RM_ONE: "INTEGRATION_RM_ONE",
  SET_REF: "INTEGRATION_SET_REF",
  SET_FKR: "INTEGRATION_SET_FKR",
  RESET_ALL_RDC: "INTEGRATION_RESET_ALL_RDC",
  CLEAR_ALL: "INTEGRATION_CLEAR_ALL",
  SWEEP: "INTEGRATION_SWEEP",
  SPLIT: "INTEGRATION_SPLIT",
  ADD_VISUAL_SPLIT: "INTEGRATION_ADD_VISUAL_SPLIT",
  RM_VISUAL_SPLIT: "INTEGRATION_RM_VISUAL_SPLIT"
};
var SIMULATION = {
  RESET_ALL_RDC: "SIMULATION_RESET_ALL_RDC"
};
var MULTIPLICITY = {
  ONE_CLICK: "MULTIPLICITY_ONE_CLICK",
  ONE_CLICK_BY_UI: "MULTIPLICITY_ONE_CLICK_BY_UI",
  PEAK_RM_BY_PANEL: "MULTIPLICITY_PEAK_RM_BY_PANEL",
  PEAK_RM_BY_PANEL_RDC: "MULTIPLICITY_PEAK_RM_BY_PANEL_RDC",
  PEAK_ADD_BY_UI_SAG: "MULTIPLICITY_PEAK_ADD_BY_UI_SAG",
  PEAK_ADD_BY_UI_RDC: "MULTIPLICITY_PEAK_ADD_BY_UI_RDC",
  PEAK_RM_BY_UI: "MULTIPLICITY_PEAK_RM_BY_UI",
  PEAK_RM_BY_UI_RDC: "MULTIPLICITY_PEAK_RM_BY_UI_RDC",
  TYPE_SELECT: "MULTIPLICITY_TYPE_SELECT",
  TYPE_SELECT_RDC: "MULTIPLICITY_TYPE_SELECT_RDC",
  RESET_ALL_RDC: "MULTIPLICITY_RESET_ALL_RDC",
  RESET_ONE: "MULTIPLICITY_RESET_ONE",
  RESET_ONE_RDC: "MULTIPLICITY_RESET_ONE_RDC",
  UPDATE_J: "MULTIPLICITY_UPDATE_J",
  CLEAR_ALL: "MULTIPLICITY_CLEAR_ALL"
};
var META = {
  UPDATE_PEAKS: "META_UPDATE_PEAKS",
  UPDATE_PEAKS_RDC: "META_UPDATE_PEAKS_RDC",
  UPDATE_META_DATA: "UPDATE_META_DATA",
  UPDATE_META_DATA_RDC: "UPDATE_META_DATA_RDC"
};
var JCAMP = {
  ADD_OTHERS: "JCAMP_ADD_OTHERS",
  RM_OTHERS_ONE: "JCAMP_RM_OTHERS_ONE",
  TOGGLE_SHOW: "JCAMP_TOGGLE_SHOW",
  CLEAR_ALL: "JCAMP_CLEAR_ALL"
};
var XRD = {
  UPDATE_WAVE_LENGTH: "UPDATE_WAVE_LENGTH"
};
var CYCLIC_VOLTA_METRY = {
  ADD_PAIR_PEAKS: "ADD_PAIR_PEAKS",
  REMOVE_PAIR_PEAKS: "REMOVE_PAIR_PEAKS",
  ADD_MAX_PEAK: "ADD_MAX_PEAK",
  REMOVE_MAX_PEAK: "REMOVE_MAX_PEAK",
  ADD_MIN_PEAK: "ADD_MIN_PEAK",
  REMOVE_MIN_PEAK: "REMOVE_MIN_PEAK",
  SELECT_PAIR_PEAK: "SELECT_PAIR_PEAK",
  WORK_WITH_MAX_PEAK: "WORK_WITH_MAX_PEAK",
  ADD_PECKER: "ADD_PECKER",
  REMOVE_PECKER: "REMOVE_PECKER",
  RESETALL: "RESETALL_VOLTA_METRY",
  SET_REF: "VOLTA_METRY_SET_REF",
  SELECT_REF_PEAK: "SELECT_REF_PEAK",
  SET_FACTOR: "CYCLIC_VOLTA_METRY_SET_FACTOR",
  SET_AREA_VALUE: "CYCLIC_VOLTA_METRY_SET_AREA_VALUE",
  SET_AREA_UNIT: "CYCLIC_VOLTA_METRY_SET_AREA_UNIT",
  TOGGLE_DENSITY: "CYCLIC_VOLTA_METRY_TOGGLE_DENSITY"
};
var CURVE = {
  SELECT_WORKING_CURVE: "SELECT_WORKING_CURVE",
  SET_ALL_CURVES: "SET_ALL_CURVES",
  SET_SHOULD_SHOW_ALL_CURVES: "SET_SHOULD_SHOW_ALL_CURVES",
  SET_NORMALIZED: "SET_CURVES_NORMALIZED"
};
var AXES = {
  UPDATE_X_AXIS: "UPDATE_X_AXIS",
  UPDATE_Y_AXIS: "UPDATE_Y_AXIS"
};
var SEC = {
  UPDATE_DETECTOR: "UPDATE_DETECTOR"
};
var INVERT_Y = {
  TOGGLE: "INVERT_Y_TOGGLE",
  SEED: "INVERT_Y_SEED"
};
var HPLC_MS = {
  SET_LCMS_INTEGRATIONS_EXPORT: "HPLC_MS_SET_LCMS_INTEGRATIONS_EXPORT",
  UPDATE_UVVIS_WAVE_LENGTH: "UPDATE_UVVIS_WAVE_LENGTH",
  SELECT_TIC_CURVE: "SELECT_TIC_CURVE",
  UPDATE_HPLCMS_INTEGRATIONS: "UPDATE_HPLCMS_INTEGRATIONS",
  UPDATE_CURRENT_PAGE_VALUE: "UPDATE_CURRENT_PAGE_VALUE",
  UVVIS_UNDO: "HPLC_MS_UVVIS_UNDO",
  UVVIS_REDO: "HPLC_MS_UVVIS_REDO",
  UPDATE_HPLCMS_PEAKS: "UPDATE_HPLCMS_PEAKS",
  REMOVE_HPLCMS_PEAK: "REMOVE_HPLCMS_PEAK",
  CLEAR_INTEGRATION_ALL_HPLCMS: "CLEAR_INTEGRATION_ALL_HPLCMS",
  CLEAR_ALL_PEAKS_HPLCMS: "CLEAR_ALL_PEAKS_HPLCMS",
  CLEAR_STATE: "HPLC_MS_CLEAR_STATE"
};

// src/reducers/reducer_threshold.ts
var initialState = {
  selectedIdx: 0,
  list: [
    {
      isEdit: true,
      value: false,
      upper: false,
      lower: false
    }
  ]
};
var defaultThresHold = {
  isEdit: true,
  value: false,
  upper: false,
  lower: false
};
var setThresHoldValue = (state, action) => {
  const { payload } = action;
  const { list, selectedIdx } = state;
  if (payload) {
    const { value, curveIdx } = payload;
    const selectedThres2 = list[curveIdx];
    const newSelectedThres2 = Object.assign({}, selectedThres2, { value });
    const newListThres2 = [...list];
    newListThres2[curveIdx] = newSelectedThres2;
    return Object.assign({}, state, { list: newListThres2, selectedIdx: curveIdx });
  }
  const selectedThres = list[selectedIdx];
  const newSelectedThres = Object.assign({}, selectedThres, { value: payload });
  const newListThres = [...list];
  newListThres[selectedIdx] = newSelectedThres;
  return Object.assign({}, state, { list: newListThres });
};
var setThresHoldUpper = (state, action) => {
  const { payload } = action;
  const { list, selectedIdx } = state;
  if (payload) {
    const { value, curveIdx } = payload;
    const selectedThres2 = list[curveIdx];
    const newSelectedThres2 = Object.assign({}, selectedThres2, { upper: value });
    const newListThres2 = [...list];
    newListThres2[curveIdx] = newSelectedThres2;
    return Object.assign({}, state, { list: newListThres2, selectedIdx: curveIdx });
  }
  const selectedThres = list[selectedIdx];
  const newSelectedThres = Object.assign({}, selectedThres, { upper: payload });
  const newListThres = [...list];
  newListThres[selectedIdx] = newSelectedThres;
  return Object.assign({}, state, { list: newListThres });
};
var setThresHoldLower = (state, action) => {
  const { payload } = action;
  const { list, selectedIdx } = state;
  if (payload) {
    const { value, curveIdx } = payload;
    const selectedThres2 = list[curveIdx];
    const newSelectedThres2 = Object.assign({}, selectedThres2, { lower: value });
    const newListThres2 = [...list];
    newListThres2[curveIdx] = newSelectedThres2;
    return Object.assign({}, state, { list: newListThres2, selectedIdx: curveIdx });
  }
  const selectedThres = list[selectedIdx];
  const newSelectedThres = Object.assign({}, selectedThres, { lower: payload });
  const newListThres = [...list];
  newListThres[selectedIdx] = newSelectedThres;
  return Object.assign({}, state, { list: newListThres });
};
var setThresHoldIsEdit = (state, action) => {
  const { payload } = action;
  const { list, selectedIdx } = state;
  const curveIdx = payload && Number.isInteger(payload.curveIdx) ? payload.curveIdx : selectedIdx;
  const selectedThres = list[curveIdx] || defaultThresHold;
  const { isEdit } = selectedThres;
  const newSelectedThres = Object.assign({}, selectedThres, { isEdit: !isEdit });
  const newListThres = [...list];
  newListThres[curveIdx] = newSelectedThres;
  return Object.assign({}, state, { list: newListThres, selectedIdx: curveIdx });
};
var resetAll = (state, action) => {
  const { payload } = action;
  const { list } = state;
  const value = list.length > 1 ? false : payload && payload.thresRef;
  const newList = list.map((item) => ({
    isEdit: item.isEdit,
    value,
    upper: item.upper,
    lower: item.lower
  }));
  return Object.assign(
    {},
    state,
    {
      selectedIdx: 0,
      list: newList
    }
  );
};
var setListThreshold = (state, action) => {
  const { payload } = action;
  const { list } = state;
  if (payload && payload.length > list.length) {
    const newList = payload.map(() => ({
      isEdit: true,
      value: false,
      upper: false,
      lower: false
    }));
    return Object.assign({}, state, { list: newList });
  }
  return state;
};
var resetInitCommon = (state) => {
  const { list } = state;
  const newList = list.map((item) => ({
    isEdit: true,
    value: item.value,
    upper: item.upper,
    lower: item.lower
  }));
  return Object.assign(
    {},
    state,
    {
      selectedIdx: 0,
      list: newList
    }
  );
};
var thresholdReducer = (state = initialState, action) => {
  switch (action.type) {
    case CURVE.SET_ALL_CURVES:
      return setListThreshold(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    case THRESHOLD.UPDATE_VALUE:
      return setThresHoldValue(state, action);
    case THRESHOLD.UPDATE_UPPER_VALUE:
      return setThresHoldUpper(state, action);
    case THRESHOLD.UPDATE_LOWER_VALUE:
      return setThresHoldLower(state, action);
    case THRESHOLD.RESET_VALUE:
      return setThresHoldValue(state, action);
    case THRESHOLD.TOGGLE_ISEDIT:
      return setThresHoldIsEdit(state, action);
    case MANAGER.RESET_INIT_COMMON:
      return resetInitCommon(state);
    case MANAGER.RESETALL:
      return resetAll(state, action);
    default:
      return state;
  }
};
var reducer_threshold_default = thresholdReducer;

// src/reducers/reducer_edit_peak.ts
var _reduxundo = require('redux-undo'); var _reduxundo2 = _interopRequireDefault(_reduxundo);

// src/reducers/undo_redo_config.ts

var integrationLegacy = INTEGRATION;
var undoRedoActions = [
  EDITPEAK.ADD_POSITIVE,
  EDITPEAK.ADD_NEGATIVE,
  EDITPEAK.RM_POSITIVE,
  EDITPEAK.RM_NEGATIVE,
  EDITPEAK.SHIFT,
  EDITPEAK.CLEAR_ALL,
  MANAGER.RESETALL,
  MANAGER.RESETSHIFT,
  MANAGER.RESET_INIT_COMMON,
  MANAGER.RESET_INIT_NMR,
  MANAGER.RESET_INIT_MS,
  MANAGER.RESET_INIT_COMMON_WITH_INTERGATION,
  UI.SWEEP.SELECT_INTEGRATION,
  UI.SWEEP.SELECT_MULTIPLICITY_RDC,
  INTEGRATION.RM_ONE,
  INTEGRATION.SET_REF,
  INTEGRATION.SET_FKR,
  INTEGRATION.SPLIT,
  INTEGRATION.ADD_VISUAL_SPLIT,
  INTEGRATION.RM_VISUAL_SPLIT,
  integrationLegacy.RESET_ALL,
  INTEGRATION.CLEAR_ALL,
  MULTIPLICITY.PEAK_RM_BY_PANEL_RDC,
  MULTIPLICITY.PEAK_RM_BY_UI_RDC,
  MULTIPLICITY.PEAK_ADD_BY_UI_RDC,
  MULTIPLICITY.RESET_ONE_RDC,
  MULTIPLICITY.UPDATE_J,
  MULTIPLICITY.TYPE_SELECT_RDC,
  MULTIPLICITY.ONE_CLICK,
  MULTIPLICITY.ONE_CLICK_BY_UI,
  MULTIPLICITY.RESET_ALL_RDC,
  MULTIPLICITY.CLEAR_ALL
];
var undoRedoConfig = {
  debug: false,
  limit: 10,
  ignoreInitialState: false,
  filter: _reduxundo.includeAction.call(void 0, undoRedoActions),
  clearHistoryType: [
    EDITPEAK.SHIFT,
    EDITPEAK.CLEAR_ALL,
    MANAGER.RESETALL,
    MANAGER.RESETSHIFT,
    MANAGER.RESET_INIT_COMMON,
    MANAGER.RESET_INIT_NMR,
    MANAGER.RESET_INIT_MS,
    MANAGER.RESET_INIT_COMMON_WITH_INTERGATION
  ],
  neverSkipReducer: [
    EDITPEAK.SHIFT,
    EDITPEAK.CLEAR_ALL,
    MANAGER.RESETALL,
    MANAGER.RESETSHIFT,
    MANAGER.RESET_INIT_COMMON,
    MANAGER.RESET_INIT_NMR,
    MANAGER.RESET_INIT_MS,
    MANAGER.RESET_INIT_COMMON_WITH_INTERGATION
  ]
};

// src/helpers/calc.ts
var almostEqual = (a, b) => Math.abs(a - b) < 1e-8 * Math.abs(a + b);
var calcSlope = (x1, y1, x2, y2) => {
  if (x2 === x1) {
    return 0;
  }
  return (y2 - y1) / (x2 - x1);
};
var findClosest = (arr, target) => arr.reduce((prev, curr) => Math.abs(curr - target) < Math.abs(prev - target) ? curr : prev);

// src/reducers/reducer_edit_peak.ts
var initialState2 = {
  selectedIdx: 0,
  peaks: [
    {
      prevOffset: 0,
      pos: [],
      neg: []
    }
  ]
};
var defaultEmptyPeaks = {
  prevOffset: 0,
  pos: [],
  neg: []
};
var addToPos = (state, action) => {
  const { peaks } = state;
  const { payload } = action;
  const { dataToAdd, curveIdx } = payload;
  let selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    selectedEditPeaks = defaultEmptyPeaks;
  }
  const oriPosState = selectedEditPeaks.pos;
  const oriNegState = selectedEditPeaks.neg;
  const idxN = oriNegState.findIndex((n) => almostEqual(n.x, dataToAdd.x));
  if (idxN >= 0) {
    const neg = [
      ...oriNegState.slice(0, idxN),
      ...oriNegState.slice(idxN + 1)
    ];
    const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { neg });
    const newPeaks = [...peaks];
    newPeaks[curveIdx] = newSelectedEditPeaks;
    return Object.assign({}, state, { peaks: newPeaks });
  }
  const idxP = oriPosState.findIndex((p) => almostEqual(p.x, dataToAdd.x));
  if (idxP < 0) {
    const pos = [...oriPosState, dataToAdd];
    const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { pos });
    const newPeaks = [...peaks];
    newPeaks[curveIdx] = newSelectedEditPeaks;
    return Object.assign({}, state, { peaks: newPeaks, selectedIdx: curveIdx });
  }
  return state;
};
var rmFromPos = (state, action) => {
  const { selectedIdx, peaks } = state;
  const selectedEditPeaks = peaks[selectedIdx];
  const oriPosState = selectedEditPeaks.pos;
  const idx = oriPosState.findIndex((p) => p.x === action.payload.x);
  const pos = [
    ...oriPosState.slice(0, idx),
    ...oriPosState.slice(idx + 1)
  ];
  const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { pos });
  const newPeaks = [...peaks];
  newPeaks[selectedIdx] = newSelectedEditPeaks;
  return Object.assign({}, state, { peaks: newPeaks });
};
var addToNeg = (state, action) => {
  const { peaks } = state;
  const { payload } = action;
  const { dataToAdd, curveIdx } = payload;
  let selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    selectedEditPeaks = defaultEmptyPeaks;
  }
  const oriPosState = selectedEditPeaks.pos;
  const oriNegState = selectedEditPeaks.neg;
  const idxP = oriPosState.findIndex((n) => n.x === dataToAdd.x);
  if (idxP >= 0) {
    const pos = [
      ...oriPosState.slice(0, idxP),
      ...oriPosState.slice(idxP + 1)
    ];
    const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { pos });
    const newPeaks = [...peaks];
    newPeaks[curveIdx] = newSelectedEditPeaks;
    return Object.assign({}, state, { peaks: newPeaks });
  }
  const idxN = oriNegState.findIndex((n) => n.x === dataToAdd.x);
  if (idxN < 0) {
    const neg = [...oriNegState, dataToAdd];
    const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { neg });
    const newPeaks = [...peaks];
    newPeaks[curveIdx] = newSelectedEditPeaks;
    return Object.assign({}, state, { peaks: newPeaks, selectedIdx: curveIdx });
  }
  return state;
};
var rmFromNeg = (state, action) => {
  const { selectedIdx, peaks } = state;
  const selectedEditPeaks = peaks[selectedIdx];
  const oriNegState = selectedEditPeaks.neg;
  const idx = oriNegState.findIndex((n) => n.x === action.payload.x);
  const neg = [
    ...oriNegState.slice(0, idx),
    ...oriNegState.slice(idx + 1)
  ];
  const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { neg });
  const newPeaks = [...peaks];
  newPeaks[selectedIdx] = newSelectedEditPeaks;
  return Object.assign({}, state, { peaks: newPeaks });
};
var processShift = (state, action) => {
  const { payload } = action;
  const { curveIdx } = action.payload;
  const { peaks } = state;
  let selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    selectedEditPeaks = defaultEmptyPeaks;
  }
  const { pos, neg, prevOffset } = payload;
  const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, { pos, neg, prevOffset });
  const newPeaks = [...peaks];
  newPeaks[curveIdx] = newSelectedEditPeaks;
  return Object.assign({}, state, { peaks: newPeaks });
};
var clearAllPeaks = (state, action) => {
  const { curveIdx, dataPeaks } = action.payload;
  const { peaks } = state;
  let selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    selectedEditPeaks = defaultEmptyPeaks;
  }
  const { pos } = selectedEditPeaks;
  const newSelectedEditPeaks = Object.assign({}, selectedEditPeaks, {
    pos: [],
    neg: [...pos, ...dataPeaks]
  });
  const newPeaks = [...peaks];
  newPeaks[curveIdx] = newSelectedEditPeaks;
  return Object.assign({}, state, { peaks: newPeaks, selectedIdx: curveIdx });
};
var editPeakReducer = (state = initialState2, action) => {
  switch (action.type) {
    case EDITPEAK.ADD_POSITIVE:
      return addToPos(state, action);
    case EDITPEAK.ADD_NEGATIVE:
      return addToNeg(state, action);
    case EDITPEAK.RM_POSITIVE:
      return rmFromPos(state, action);
    case EDITPEAK.RM_NEGATIVE:
      return rmFromNeg(state, action);
    case EDITPEAK.SHIFT:
      return processShift(state, action);
    case EDITPEAK.CLEAR_ALL:
      return clearAllPeaks(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    case MANAGER.RESETALL:
      return {
        selectedIdx: 0,
        peaks: [
          {
            prevOffset: 0,
            pos: [],
            neg: []
          }
        ]
      };
    default:
      return undoRedoActions.indexOf(action.type) >= 0 ? Object.assign({}, state) : state;
  }
};
var undoableEditPeakReducer = _reduxundo2.default.call(void 0, 
  editPeakReducer,
  undoRedoConfig
);
var reducer_edit_peak_default = undoableEditPeakReducer;

// src/reducers/reducer_status.ts
var initialState3 = {
  btnSubmit: false
};
var legacyEditPeak = EDITPEAK;
var statusReducer = (state = initialState3, action) => {
  switch (action.type) {
    case STATUS.TOGGLEBTNSUBMIT:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }
        // !state.btnSubmit
      );
    case STATUS.TOGGLEBTNALL:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }
        // !state.btnSubmit
      );
    case STATUS.ENABLEBTNALL:
    case legacyEditPeak.ADDPOSITIVE:
    case legacyEditPeak.RMPOSITIVE:
    case legacyEditPeak.ADDNEGATIVE:
    case legacyEditPeak.RMNEGATIVE:
    case THRESHOLD.UPDATE_VALUE:
    case THRESHOLD.RESET_VALUE:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }
      );
    case LAYOUT.UPDATE:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }
      );
    case MANAGER.RESETALL:
      return initialState3;
    default:
      return initialState3;
  }
};
var reducer_status_default = statusReducer;

// src/reducers/reducer_manager.ts
var initialState4 = {};
var managerReducer = (state = initialState4, action) => {
  switch (action.type) {
    default:
      return state;
  }
};
var reducer_manager_default = managerReducer;

// src/constants/list_layout.ts
var LIST_LAYOUT = {
  PLAIN: "PLAIN",
  IR: "IR",
  RAMAN: "RAMAN",
  UVVIS: "UV/VIS",
  H1: "1H",
  C13: "13C",
  F19: "19F",
  P31: "31P",
  N15: "15N",
  Si29: "29Si",
  MS: "MS",
  TGA: "THERMOGRAVIMETRIC ANALYSIS",
  XRD: "X-RAY DIFFRACTION",
  HPLC_UVVIS: "HPLC UV/VIS",
  CYCLIC_VOLTAMMETRY: "CYCLIC VOLTAMMETRY",
  CDS: "CIRCULAR DICHROISM SPECTROSCOPY",
  SEC: "SIZE EXCLUSION CHROMATOGRAPHY",
  AIF: "AIF",
  EMISSIONS: "Emissions",
  DLS_ACF: "DLS ACF",
  DLS_INTENSITY: "DLS intensity",
  DSC: "DIFFERENTIAL SCANNING CALORIMETRY",
  GC: "GAS CHROMATOGRAPHY",
  LC_MS: "LC/MS"
};

// src/helpers/converter.ts
var ToXY = (data) => {
  const length = data ? data.length : 0;
  if (length === 0) return [];
  let peaks = [];
  let i = 0;
  for (i = 0; i < length; i += 1) {
    const { x, y } = data[i];
    peaks = [...peaks, [x, y]];
  }
  return peaks;
};
var IsSame = (one, two) => Math.abs((one - two) * 1e7) < 1;
var pksRmNeg = (dataPks, editPeakSt) => {
  const { selectedIdx, peaks } = editPeakSt;
  const selectedEditPeaks = peaks[selectedIdx];
  if (!selectedEditPeaks) {
    return dataPks;
  }
  const { neg } = selectedEditPeaks;
  if (!neg) {
    return dataPks;
  }
  const negXs = neg.map((n) => n.x);
  const result = dataPks.map((p) => {
    const idx = negXs.findIndex((nx) => IsSame(nx, p.x));
    return idx >= 0 ? null : p;
  }).filter((r) => r != null);
  return result;
};
var pksAddPos = (dataPks, editPeakSt) => {
  const { selectedIdx, peaks } = editPeakSt;
  const selectedEditPeaks = peaks[selectedIdx];
  if (!selectedEditPeaks) {
    return dataPks;
  }
  const { pos } = selectedEditPeaks;
  if (!pos) {
    return dataPks;
  }
  const posXs = pos.map((p) => p.x);
  const posPks = dataPks.map((p) => {
    const idx = posXs.findIndex((px) => px === p.x);
    return idx >= 0 ? null : p;
  }).filter((r) => r != null);
  const result = [...posPks, ...pos];
  return result;
};
var PksEdit = (dataPks, editPeakSt, voltammetryPeak = false) => {
  if (voltammetryPeak && voltammetryPeak.length > 0) {
    let modDataPks2 = [];
    voltammetryPeak.forEach((peak) => {
      if (peak.max) {
        modDataPks2 = [...modDataPks2, peak.max];
      }
      if (peak.min) {
        modDataPks2 = [...modDataPks2, peak.min];
      }
    });
    modDataPks2 = modDataPks2.sort((a, b) => a.x - b.x);
    return modDataPks2;
  }
  let modDataPks = pksAddPos(dataPks, editPeakSt);
  modDataPks = pksRmNeg(modDataPks, editPeakSt);
  modDataPks = modDataPks.sort((a, b) => a.x - b.x);
  return modDataPks;
};
var PeckersEdit = (voltammetryPeak) => {
  let modDataPeckers = [];
  voltammetryPeak.forEach((peak) => {
    if (peak.pecker) {
      modDataPeckers = [...modDataPeckers, peak.pecker];
    }
  });
  modDataPeckers = modDataPeckers.sort((a, b) => a.x - b.x);
  return modDataPeckers;
};

// src/third_party/jAnalyzer.ts
var patterns = ["s", "d", "t", "q", "quint", "h", "sept", "o", "n"];
var symRatio = 1.5;
var maxErrorIter1 = 2.5;
var maxErrorIter2 = 1;
var jAnalyzer_default = {
  /**
   * The compilation process implements at the first stage a normalization procedure described by Golotvin et al.
   * embedding in peak-component-counting method described by Hoyes et al.
   * @param {object} signal
   * @private
   */
  compilePattern(signal) {
    signal.multiplicity = "m";
    signal.symRank = symmetrizeChoiseBest(signal, maxErrorIter1, 1);
    signal.asymmetric = true;
    let i;
    let j;
    let n;
    let P1;
    let n2;
    let maxFlagged;
    if (signal.symRank >= 0.95 && signal.peaksComp.length < 32) {
      signal.asymmetric = false;
      let k = 1;
      let Jc = [];
      for (n = 0; n < 9; n++) {
        const peaks = normalize(signal, n);
        let validPattern = false;
        if (peaks.length === 1 && n === 0) {
          validPattern = true;
        } else if (peaks.length <= 1) {
          continue;
        }
        const ranges = getRanges(peaks);
        n2 = Math.pow(2, n);
        let heights = null;
        let counter = 1;
        while (!validPattern && (heights = getNextCombination(ranges, n2)) !== null && counter < 400) {
          const numbering = new Array(heights.length);
          k = 1;
          for (i = 0; i < heights.length; i++) {
            numbering[i] = new Array(heights[i]);
            for (j = 0; j < heights[i]; j++) {
              numbering[i][j] = k++;
            }
          }
          Jc = [];
          j = 1;
          Jc.push(peaks[1].x - peaks[0].x);
          P1 = peaks[0].x;
          numbering[0].splice(0, 1);
          numbering[1].splice(0, 1);
          k = 1;
          let nFlagged = 2;
          maxFlagged = Math.pow(2, n) - 1;
          while (Jc.length < n && nFlagged < maxFlagged && k < peaks.length) {
            counter += 1;
            j++;
            while (k < peaks.length && numbering[k].length === 0) {
              k++;
            }
            if (k < peaks.length) {
              Jc.push(peaks[k].x - peaks[0].x);
              numbering[k].splice(0, 1);
              nFlagged++;
              for (let u = 2; u <= j; u++) {
                let jSum = 0;
                for (i = 0; i < u; i++) {
                  jSum += Jc[i];
                }
                for (i = 1; i < numbering.length; i++) {
                  if (Math.abs(peaks[i].x - (P1 + jSum)) < 0.25) {
                    numbering[i].splice(0, 1);
                    nFlagged++;
                    break;
                  }
                }
              }
            }
          }
          const pattern = idealPattern(Jc);
          validPattern = true;
          for (i = 0; i < pattern.length; i++) {
            if (pattern[i].intensity !== heights[i]) {
              validPattern = false;
            }
          }
        }
        if (validPattern) {
          updateSignal(signal, Jc);
        }
      }
    }
    for (i = 0; i < signal.peaksComp.length; i++) {
      signal.peaksComp[i].x /= signal.observe;
    }
  }
};
function updateSignal(signal, Jc) {
  const peaks = signal.peaksComp;
  const nbPeaks = peaks.length;
  signal.startX = peaks[0].x / signal.observe - peaks[0].width;
  signal.stopX = peaks[nbPeaks - 1].x / signal.observe + peaks[nbPeaks - 1].width;
  signal.maskPattern = signal.mask2;
  signal.multiplicity = abstractPattern(signal, Jc);
  signal.pattern = signal.multiplicity;
}
function abstractPattern(signal, Jc) {
  const tol = 0.05;
  let i;
  let pattern = "";
  let cont = 1;
  const newNmrJs = [];
  if (Jc && Jc.length > 0) {
    Jc.sort((a, b) => Math.abs(b) - Math.abs(a));
    for (i = 0; i < Jc.length - 1; i++) {
      if (Math.abs(Jc[i] - Jc[i + 1]) < tol) {
        cont++;
      } else {
        newNmrJs.push({
          coupling: Math.abs(Jc[i]),
          multiplicity: patterns[cont]
        });
        pattern += patterns[cont];
        cont = 1;
      }
    }
    newNmrJs.push({ coupling: Math.abs(Jc[i]), multiplicity: patterns[cont] });
    pattern += patterns[cont];
    signal.nmrJs = newNmrJs;
  } else {
    pattern = "s";
  }
  return pattern;
}
function idealPattern(Jc) {
  const hsum = Math.pow(2, Jc.length);
  let i;
  let j;
  const pattern = [{ x: 0, intensity: hsum }];
  for (i = 0; i < Jc.length; i++) {
    for (j = pattern.length - 1; j >= 0; j--) {
      pattern.push({
        x: pattern[j].x + Jc[i] / 2,
        intensity: pattern[j].intensity / 2
      });
      pattern[j].x = pattern[j].x - Jc[i] / 2;
      pattern[j].intensity = pattern[j].intensity / 2;
    }
  }
  pattern.sort((a, b) => a.x - b.x);
  for (j = pattern.length - 2; j >= 0; j--) {
    if (Math.abs(pattern[j].x - pattern[j + 1].x) < 0.1) {
      pattern[j].intensity += pattern[j + 1].intensity;
      pattern.splice(j + 1, 1);
    }
  }
  return pattern;
}
function getNextCombination(ranges, value) {
  const half = Math.ceil(ranges.values.length * 0.5);
  const lng = ranges.values.length;
  let sum = 0;
  let i;
  let ok;
  while (sum !== value) {
    ok = false;
    while (!ok) {
      ok = true;
      ranges.currentIndex[ranges.active]++;
      if (ranges.currentIndex[ranges.active] >= ranges.values[ranges.active].length) {
        if (ranges.active + 1 === half) {
          return null;
        }
        ranges.currentIndex[ranges.active] = 0;
        ok = false;
        ranges.active++;
      } else {
        ranges.active = 0;
      }
    }
    sum = 0;
    for (i = 0; i < half; i++) {
      sum += ranges.values[i][ranges.currentIndex[i]] * 2;
    }
    if (ranges.values.length % 2 !== 0) {
      sum -= ranges.values[half - 1][ranges.currentIndex[half - 1]];
    }
  }
  if (sum === value) {
    const heights = new Array(lng);
    for (i = 0; i < half; i++) {
      heights[i] = ranges.values[i][ranges.currentIndex[i]];
      heights[lng - i - 1] = ranges.values[i][ranges.currentIndex[i]];
    }
    return heights;
  }
  return null;
}
function getRanges(peaks) {
  const ranges = new Array(peaks.length);
  const currentIndex = new Array(peaks.length);
  let min4;
  let max7;
  ranges[0] = [1];
  ranges[peaks.length - 1] = [1];
  currentIndex[0] = -1;
  currentIndex[peaks.length - 1] = 0;
  for (let i = 1; i < peaks.length - 1; i++) {
    min4 = Math.round(peaks[i].intensity * 0.85);
    max7 = Math.round(peaks[i].intensity * 1.15);
    ranges[i] = [];
    for (let j = min4; j <= max7; j++) {
      ranges[i].push(j);
    }
    currentIndex[i] = 0;
  }
  return { values: ranges, currentIndex, active: 0 };
}
function symmetrizeChoiseBest(signal, maxError, iteration) {
  const symRank1 = symmetrize(signal, maxError, iteration);
  const tmpPeaks = signal.peaksComp;
  const tmpMask = signal.mask;
  const cs = signal.delta1;
  signal.delta1 = (signal.peaks[0].x + signal.peaks[signal.peaks.length - 1].x) / 2;
  const symRank2 = symmetrize(signal, maxError, iteration);
  if (signal.peaksComp.length > tmpPeaks.length) {
    return symRank2;
  }
  signal.delta1 = cs;
  signal.peaksComp = tmpPeaks;
  signal.mask = tmpMask;
  return symRank1;
}
function symmetrize(signal, maxError, iteration) {
  let max7;
  let min4;
  let avg;
  let ratio;
  let avgWidth;
  let i;
  const peaks = new Array(signal.peaks.length);
  for (i = 0; i < peaks.length; i++) {
    peaks[i] = {
      x: signal.peaks[i].x * signal.observe,
      intensity: signal.peaks[i].intensity,
      width: signal.peaks[i].width
    };
  }
  for (i = peaks.length - 2; i >= 0; i--) {
    if (Math.abs(peaks[i].x - peaks[i + 1].x) < 0.25) {
      peaks[i].x = peaks[i].x * peaks[i].intensity + peaks[i + 1].x * peaks[i + 1].intensity;
      peaks[i].intensity = peaks[i].intensity + peaks[i + 1].intensity;
      peaks[i].x /= peaks[i].intensity;
      peaks[i].intensity /= 2;
      peaks[i].width += peaks[i + 1].width;
      peaks.splice(i + 1, 1);
    }
  }
  signal.peaksComp = peaks;
  const nbPeaks = peaks.length;
  const mask = new Array(nbPeaks);
  signal.mask = mask;
  let left = 0;
  let right = peaks.length - 1;
  let cs = signal.delta1 * signal.observe;
  let middle = [(peaks[0].x + peaks[nbPeaks - 1].x) / 2, 1];
  maxError = error(Math.abs(cs - middle[0]));
  let heightSum = 0;
  for (i = 0; i < nbPeaks; i++) {
    mask[i] = true;
    heightSum += signal.peaks[i].intensity;
  }
  while (left <= right) {
    mask[left] = true;
    mask[right] = true;
    if (left === right) {
      if (nbPeaks > 2 && Math.abs(peaks[left].x - cs) > maxError) {
        mask[left] = false;
      }
    } else {
      max7 = Math.max(peaks[left].intensity, peaks[right].intensity);
      min4 = Math.min(peaks[left].intensity, peaks[right].intensity);
      ratio = max7 / min4;
      if (ratio > symRatio) {
        if (peaks[left].intensity === min4) {
          mask[left] = false;
          right++;
        } else {
          mask[right] = false;
          left--;
        }
      } else {
        const diffL = Math.abs(peaks[left].x - cs);
        const diffR = Math.abs(peaks[right].x - cs);
        if (Math.abs(diffL - diffR) < maxError) {
          avg = Math.min(peaks[left].intensity, peaks[right].intensity);
          avgWidth = Math.min(peaks[left].width, peaks[right].width);
          peaks[left].intensity = peaks[right].intensity = avg;
          peaks[left].width = peaks[right].width = avgWidth;
          middle = [
            middle[0] + (peaks[right].x + peaks[left].x) / 2,
            middle[1] + 1
          ];
        } else if (Math.max(diffL, diffR) === diffR) {
          mask[right] = false;
          left--;
        } else {
          mask[left] = false;
          right++;
        }
      }
    }
    left++;
    right--;
    if (iteration === 1) {
      cs = chemicalShift(peaks, mask);
      if (isNaN(cs)) {
        return 0;
      }
    }
    maxError = error(Math.abs(cs - middle[0] / middle[1]));
  }
  for (i = nbPeaks - 1; i >= 0; i--) {
    if (mask[i] === false) {
      peaks.splice(i, 1);
    }
  }
  cs = chemicalShift(peaks);
  if (isNaN(cs)) {
    return 0;
  }
  signal.delta1 = cs / signal.observe;
  let symFactor = 0;
  let weight = 0;
  if (peaks.length > 1) {
    for (i = Math.ceil(peaks.length / 2) - 1; i >= 0; i--) {
      symFactor += (3 + Math.min(
        Math.abs(peaks[i].x - cs),
        Math.abs(peaks[peaks.length - 1 - i].x - cs)
      )) / (3 + Math.max(
        Math.abs(peaks[i].x - cs),
        Math.abs(peaks[peaks.length - 1 - i].x - cs)
      )) * peaks[i].intensity;
      weight += peaks[i].intensity;
    }
    symFactor /= weight;
  } else if (peaks.length === 1) {
    symFactor = 1;
  }
  let newSumHeights = 0;
  for (i = 0; i < peaks.length; i++) {
    newSumHeights += peaks[i].intensity;
  }
  symFactor -= (heightSum - newSumHeights) / heightSum * 0.12;
  if (symFactor > 0.8 && symFactor < 0.97 && iteration < 2) {
    return symmetrize(signal, maxErrorIter2, 2);
  }
  if (peaks.length > 1) {
    let dxi;
    for (i = Math.ceil(peaks.length / 2) - 1; i >= 0; i--) {
      dxi = (peaks[i].x - peaks[peaks.length - 1 - i].x) / 2;
      peaks[i].x = cs + dxi;
      peaks[peaks.length - 1 - i].x = cs - dxi;
    }
  }
  return symFactor;
}
function error(value) {
  let maxError = value * 2.5;
  if (maxError < 0.75) {
    maxError = 0.75;
  }
  if (maxError > 3) {
    maxError = 3;
  }
  return maxError;
}
function normalize(signal, n) {
  const peaks = JSON.parse(JSON.stringify(signal.peaksComp));
  let norm2 = 0;
  let norm22 = 0;
  let i;
  for (i = 0; i < peaks.length; i++) {
    norm2 += peaks[i].intensity;
  }
  norm2 = Math.pow(2, n) / norm2;
  signal.mask2 = JSON.parse(JSON.stringify(signal.mask));
  let index = signal.mask2.length - 1;
  for (i = peaks.length - 1; i >= 0; i--) {
    peaks[i].intensity *= norm2;
    while (index >= 0 && signal.mask2[index] === false) {
      index--;
    }
    if (peaks[i].intensity < 0.75) {
      peaks.splice(i, 1);
      signal.mask2[index] = false;
    } else {
      norm22 += peaks[i].intensity;
    }
    index--;
  }
  norm22 = Math.pow(2, n) / norm22;
  for (i = peaks.length - 1; i >= 0; i--) {
    peaks[i].intensity *= norm22;
  }
  return peaks;
}
function chemicalShift(peaks, mask) {
  let sum = 0;
  let cs = 0;
  let i;
  let area3;
  if (mask) {
    for (i = 0; i < peaks.length; i++) {
      if (mask[i] === true) {
        area3 = getArea(peaks[i]);
        sum += area3;
        cs += area3 * peaks[i].x;
      }
    }
  } else {
    for (i = 0; i < peaks.length; i++) {
      area3 = getArea(peaks[i]);
      sum += area3;
      cs += area3 * peaks[i].x;
    }
  }
  return cs / sum;
}
function getArea(peak) {
  return Math.abs(peak.intensity * peak.width * 1.57);
}

// src/helpers/multiplicity.ts
var mpyBasicPatterns = ["s", "d", "t", "q", "quint", "h", "sept", "o", "n"];
var getInterval = (peaks) => {
  let itvs = [];
  for (let idx = 0; idx < peaks.length - 1; idx += 1) {
    const itv = Math.abs(peaks[idx + 1].x - peaks[idx].x);
    itvs = [...itvs, itv];
  }
  return itvs;
};

// src/helpers/multiplicity_verify_basic.ts
var verifyTypePeakCount = (type, peaks) => {
  const isBasicWrong = type === "s" && peaks.length > 1 || type === "d" && peaks.length > 2 || type === "t" && peaks.length > 3 || type === "q" && peaks.length > 4 || type === "quint" && peaks.length > 5 || type === "h" && peaks.length > 6 || type === "sept" && peaks.length > 7 || type === "o" && peaks.length > 8 || type === "n" && peaks.length > 9;
  let limit = 1;
  let mStr = type;
  limit *= 5 ** (mStr.match(/quint/g) || []).length;
  mStr = mStr.replace(/quint/g, "");
  limit *= 7 ** (mStr.match(/sept/g) || []).length;
  mStr = mStr.replace(/sept/g, "");
  limit *= 2 ** (mStr.match(/d/g) || []).length;
  mStr = mStr.replace(/d/g, "");
  limit *= 3 ** (mStr.match(/t/g) || []).length;
  mStr = mStr.replace(/t/g, "");
  limit *= 4 ** (mStr.match(/q/g) || []).length;
  mStr = mStr.replace(/q/g, "");
  limit *= 6 ** (mStr.match(/h/g) || []).length;
  mStr = mStr.replace(/h/g, "");
  limit *= 8 ** (mStr.match(/o/g) || []).length;
  mStr = mStr.replace(/o/g, "");
  limit *= 9 ** (mStr.match(/n/g) || []).length;
  mStr = mStr.replace(/n/g, "");
  const isAdvanWrong = peaks.length > limit;
  return !(isBasicWrong || isAdvanWrong);
};
var allowedTolerance = 0.15;
var faktor = 1.1;
var passRuleIntervalCounts = (oivs, limit) => oivs.length === limit;
var getRuleParams = (oivs, metaSt) => {
  const { deltaX, observeFrequency } = metaSt.peaks;
  const sivs = [...oivs].sort((a, b) => b - a);
  const ref = sivs[0];
  const rDeltaX = Math.abs(2 * deltaX / ref);
  const tTolerance = rDeltaX > allowedTolerance ? rDeltaX : allowedTolerance;
  const tolerance = Math.abs(tTolerance * faktor);
  const roivs = oivs.map((oiv) => oiv / ref);
  const rsivs = sivs.map((siv) => siv / ref);
  return {
    roivs,
    rsivs,
    tolerance,
    observeFrequency
  };
};
var verifyTypeT = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 2)) return { type: "m", js: [] };
  const { rsivs, tolerance } = getRuleParams(oivs, metaSt);
  const isT = Math.abs(rsivs[0] - rsivs[1]) < tolerance;
  if (isT) return { type, js };
  return { type: "m", js: [] };
};
var verifyTypeQ = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 3)) return { type: "m", js: [] };
  const {
    roivs,
    rsivs,
    tolerance,
    observeFrequency
  } = getRuleParams(oivs, metaSt);
  const isQ = Math.abs(rsivs[0] - rsivs[2]) < tolerance;
  if (isQ) return { type, js };
  const isDD = Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[1]) >= tolerance;
  const ddJs = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency
  ];
  if (isDD) return { type: "dd", js: ddJs };
  return { type: "m", js: [] };
};
var verifyTypeQuint = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 4)) return { type: "m", js: [] };
  const { rsivs, tolerance } = getRuleParams(oivs, metaSt);
  const isQuint = Math.abs(rsivs[0] - rsivs[3]) < tolerance;
  if (isQuint) return { type, js };
  return { type: "m", js: [] };
};
var verifyTypeH = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 5)) return { type: "m", js: [] };
  const {
    roivs,
    rsivs,
    tolerance,
    observeFrequency
  } = getRuleParams(oivs, metaSt);
  const isH = Math.abs(rsivs[0] - rsivs[4]) < tolerance;
  if (isH) return { type, js };
  const isTD = Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[1] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[1]) >= tolerance;
  const tdJs = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency
  ];
  if (isTD) return { type: "td", js: tdJs };
  const isDT1 = Math.abs(roivs[0] - roivs[1]) < tolerance && Math.abs(roivs[0] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[2]) >= tolerance;
  const dt1Js = [
    oivs[0] * observeFrequency,
    (oivs[1] + oivs[2] + oivs[3]) * observeFrequency
  ];
  if (isDT1) return { type: "dt", js: dt1Js };
  const isDT2 = Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[1] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[2] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[2]) >= tolerance;
  const dt2Js = [
    oivs[0] * observeFrequency,
    (oivs[1] + oivs[2] + oivs[3]) * observeFrequency
  ];
  if (isDT2) return { type: "dt", js: dt2Js };
  return { type: "m", js: [] };
};
var verifyTypeSept = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 6)) return { type: "m", js: [] };
  const {
    roivs,
    rsivs,
    tolerance,
    observeFrequency
  } = getRuleParams(oivs, metaSt);
  const isSept = Math.abs(rsivs[0] - rsivs[5]) < tolerance;
  if (isSept) return { type, js };
  const isDDD = Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[5]) < tolerance && Math.abs(roivs[1] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[1]) >= tolerance;
  const dddJs = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency,
    (oivs[0] + oivs[1] + oivs[2]) * observeFrequency
  ];
  if (isDDD) return { type: "ddd", js: dddJs };
  return { type: "m", js: [] };
};
var verifyTypeO = (type, js, oivs, metaSt) => {
  if (!passRuleIntervalCounts(oivs, 7)) return { type: "m", js: [] };
  const {
    roivs,
    rsivs,
    tolerance,
    observeFrequency
  } = getRuleParams(oivs, metaSt);
  const isO = Math.abs(rsivs[0] - rsivs[6]) < tolerance;
  if (isO) return { type, js };
  const isQD = Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[6]) < tolerance && (Math.abs(roivs[1] - roivs[3]) < tolerance && Math.abs(roivs[1] - roivs[5]) < tolerance);
  const qdJs = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency
  ];
  if (isQD) return { type: "qd", js: qdJs };
  const isDQ1 = Math.abs(roivs[0] - roivs[1] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[2] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[3] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[4] - roivs[5]) < tolerance && Math.abs(roivs[0] - roivs[6]) < tolerance && Math.abs(roivs[1] - roivs[5]) < tolerance;
  const dq1Js = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency
  ];
  if (isDQ1) return { type: "dq", js: dq1Js };
  const isDQ2 = Math.abs(roivs[0] - roivs[1]) < tolerance && Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[5]) < tolerance && Math.abs(roivs[0] - roivs[6]) < tolerance && Math.abs(roivs[0] - roivs[3]) >= tolerance;
  const dq2Js = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1] + oivs[2] + oivs[3]) * observeFrequency
  ];
  if (isDQ2) return { type: "dq", js: dq2Js };
  const isDDD1 = Math.abs(roivs[0] - roivs[2]) < tolerance && Math.abs(roivs[0] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[6]) < tolerance && Math.abs(roivs[1] - roivs[5]) < tolerance;
  const ddd1Js = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency,
    (oivs[0] + oivs[1] + oivs[2] + oivs[3]) * observeFrequency
  ];
  if (isDDD1) return { type: "ddd", js: ddd1Js };
  const isDDD2 = Math.abs(roivs[0] - roivs[2] - roivs[3]) < tolerance && Math.abs(roivs[0] - roivs[3] - roivs[4]) < tolerance && Math.abs(roivs[0] - roivs[6]) < tolerance && Math.abs(roivs[1] - roivs[5]) < tolerance && Math.abs(roivs[0] - roivs[1]) >= tolerance;
  const ddd2Js = [
    oivs[0] * observeFrequency,
    (oivs[0] + oivs[1]) * observeFrequency,
    (oivs[0] + oivs[1] + oivs[2]) * observeFrequency
  ];
  if (isDDD2) return { type: "ddd", js: ddd2Js };
  return { type: "m", js: [] };
};

// src/helpers/multiplicity_calc.ts
var centerX = (ps, shift) => {
  const pxs = ps.map((p) => p.x).sort((a, b) => a - b);
  const centIdx = (ps.length - 1) / 2;
  if (centIdx < 0) return 0;
  return pxs[centIdx] - shift;
};
var calcMpyCenter = (ps, shift, typ) => {
  const count = ps.length;
  const avgX = ps.reduce((sum, nxt) => sum + nxt.x, 0) / ps.length - shift;
  if (typ === "m") return avgX;
  if (count % 2 === 0) return avgX;
  return centerX(ps, shift);
};
var calcMpyJStr = (js) => {
  if (!Array.isArray(js) || js.length === 0) return " - ";
  const cJ = js.map((j) => j.toFixed(3)).join(", ");
  return `${cJ}`;
};
var calcMpyPeakWidth = (x, metaSt) => {
  const { intervalL, intervalR, deltaX } = metaSt.peaks;
  let idxL = null;
  intervalL.every((l, idx) => {
    if (l.x < x) {
      idxL = idx - 1;
      return false;
    }
    return true;
  });
  let idxR = null;
  intervalR.every((l, idx) => {
    if (l.x < x) {
      idxR = idx;
      return false;
    }
    return true;
  });
  if (!idxL || !idxR) return 10 * deltaX;
  return Math.abs(intervalL[idxL].x - intervalR[idxR].x);
};
var calcMpyCoup = (pks, metaSt) => {
  if (pks.length === 0) return { type: "", js: "" };
  const orderPks = pks.sort((a, b) => b.x - a.x);
  const { observeFrequency } = metaSt.peaks;
  const peaks = orderPks.map((p) => ({
    x: p.x,
    intensity: p.y,
    width: calcMpyPeakWidth(p.x, metaSt)
  }));
  const signal = {
    nbPeaks: peaks.length,
    observe: observeFrequency,
    nucleus: "1H",
    peaks
  };
  jAnalyzer_default.compilePattern(signal);
  const type = signal.multiplicity;
  const js = signal.nmrJs ? signal.nmrJs.map((j) => j.coupling).sort() : [];
  const isTPCMatch = verifyTypePeakCount(type, peaks);
  if (!isTPCMatch) return { type: "m", js: [] };
  if (["s", "m"].indexOf(type) >= 0) return { type, js };
  const oivs = getInterval(orderPks);
  if (type === "t") return verifyTypeT(type, js, oivs, metaSt);
  if (type === "q") return verifyTypeQ(type, js, oivs, metaSt);
  if (type === "quint") return verifyTypeQuint(type, js, oivs, metaSt);
  if (type === "h") return verifyTypeH(type, js, oivs, metaSt);
  if (type === "sept") return verifyTypeSept(type, js, oivs, metaSt);
  if (type === "o") return verifyTypeO(type, js, oivs, metaSt);
  return { type, js };
};

// src/helpers/format.ts
var spectraDigit = (layout) => {
  switch (layout) {
    case LIST_LAYOUT.IR:
    case LIST_LAYOUT.RAMAN:
    case LIST_LAYOUT.UVVIS:
    case LIST_LAYOUT.HPLC_UVVIS:
    case LIST_LAYOUT.TGA:
    case LIST_LAYOUT.DSC:
    case LIST_LAYOUT.XRD:
    case LIST_LAYOUT.CDS:
    case LIST_LAYOUT.SEC:
    case LIST_LAYOUT.GC:
    case LIST_LAYOUT.LC_MS:
    case LIST_LAYOUT.MS:
      return 0;
    case LIST_LAYOUT.C13:
      return 1;
    case LIST_LAYOUT.H1:
    case LIST_LAYOUT.F19:
    case LIST_LAYOUT.P31:
    case LIST_LAYOUT.N15:
    case LIST_LAYOUT.Si29:
    case LIST_LAYOUT.PLAIN:
    case LIST_LAYOUT.CYCLIC_VOLTAMMETRY:
    default:
      return 2;
  }
};
var fixDigit = (input, precision) => {
  const output = Number(input) || 0;
  return output.toFixed(precision);
};
var clampDecimalPlaces = (value, fallback = 3) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(20, Math.trunc(n)));
};
var buildData = (entity) => {
  if (!entity) return { isExist: false };
  const sp = entity && entity.spectrum;
  const xLabel = sp ? `X (${sp.xUnit})` : "";
  const yLabel = sp ? `Y (${sp.yUnit})` : "";
  return {
    entity,
    xLabel,
    yLabel,
    isExist: true
  };
};
var toPeakStr = (peaks) => {
  const arr = peaks.map((p) => `${p.x},${p.y}`);
  const str = arr.join("#");
  return str;
};
var extractUvvisLcmsPeaks = (hplcMsSt) => {
  if (!_optionalChain([hplcMsSt, 'optionalAccess', _2 => _2.uvvis])) {
    return "{}";
  }
  const { listWaveLength = [], spectraList = [] } = hplcMsSt.uvvis;
  const byWavelength = {};
  spectraList.forEach((spectrum, idx) => {
    const wl = listWaveLength[idx];
    const wlKey = String(Math.round(wl));
    (spectrum.peaks || []).forEach((p, n) => {
      if (!byWavelength[wlKey]) byWavelength[wlKey] = [];
      byWavelength[wlKey].push({ x: p.x, y: p.y });
    });
  });
  return JSON.stringify(byWavelength);
};
var spectraOps = {
  [LIST_LAYOUT.PLAIN]: { head: "", tail: "." },
  [LIST_LAYOUT.H1]: { head: "1H", tail: "." },
  [LIST_LAYOUT.C13]: { head: "13C", tail: "." },
  [LIST_LAYOUT.F19]: { head: "19F", tail: "." },
  [LIST_LAYOUT.P31]: { head: "31P", tail: "." },
  [LIST_LAYOUT.N15]: { head: "15N", tail: "." },
  [LIST_LAYOUT.Si29]: { head: "29Si", tail: "." },
  [LIST_LAYOUT.IR]: { head: "IR", tail: " cm-1" },
  [LIST_LAYOUT.RAMAN]: { head: "RAMAN", tail: " cm-1" },
  [LIST_LAYOUT.UVVIS]: { head: "UV-VIS (absorption, solvent), \u03BBmax", tail: " nm" },
  [LIST_LAYOUT.HPLC_UVVIS]: { head: "HPLC UV/VIS (transmittance)", tail: "" },
  [LIST_LAYOUT.TGA]: { head: "THERMOGRAVIMETRIC ANALYSIS", tail: " SECONDS" },
  [LIST_LAYOUT.DSC]: { head: "DIFFERENTIAL SCANNING CALORIMETRY", tail: " SECONDS" },
  [LIST_LAYOUT.MS]: { head: "MASS", tail: " m/z" },
  [LIST_LAYOUT.XRD]: { head: "XRD", tail: "." },
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: { head: "CV", tail: "." },
  [LIST_LAYOUT.CDS]: { head: "CIRCULAR DICHROISM SPECTROSCOPY", tail: "." },
  [LIST_LAYOUT.SEC]: { head: "SIZE EXCLUSION CHROMATOGRAPHY", tail: "." },
  [LIST_LAYOUT.GC]: { head: "GAS CHROMATOGRAPHY", tail: "." },
  [LIST_LAYOUT.EMISSIONS]: { head: "EMISSION", tail: "." },
  [LIST_LAYOUT.DLS_INTENSITY]: { head: "DLS", tail: "." },
  [LIST_LAYOUT.LC_MS]: { head: "HPLC UV/VIS", tail: "" }
};
var shiftAnchorX = (selectedShift) => {
  if (!selectedShift) return null;
  const x = _nullishCoalesce(_optionalChain([selectedShift, 'access', _3 => _3.ref, 'optionalAccess', _4 => _4.value]), () => ( _optionalChain([selectedShift, 'access', _5 => _5.peak, 'optionalAccess', _6 => _6.x])));
  return x == null ? null : x;
};
var rmRef = (peaks, shift, atIndex = 0) => {
  if (!_optionalChain([shift, 'optionalAccess', _7 => _7.shifts])) return peaks;
  const refValue = shiftAnchorX(shift.shifts[atIndex]);
  if (refValue == null) return peaks;
  return peaks.map(
    (p) => IsSame(p.x, refValue) ? null : p
  ).filter((r) => r != null);
};
var isValidLcmsWavelengthLabel = (wl) => Number.isFinite(wl) && wl > 0;
var LCMS_INTEGRATION_EXPORT_MODES = ["percent", "area", "both"];
var isLcmsIntegrationExportMode = (v) => typeof v === "string" && LCMS_INTEGRATION_EXPORT_MODES.includes(v);
var formatedLCMS = (hplcMsSt, isAscend, decimal, options2 = {}) => {
  if (!_optionalChain([hplcMsSt, 'optionalAccess', _8 => _8.uvvis])) {
    return "";
  }
  const {
    lcmsIntegrationsExport: modeOpt,
    includeIntegrationArea = false
  } = options2;
  let lcmsIntegrationsExport = modeOpt;
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = _optionalChain([hplcMsSt, 'optionalAccess', _9 => _9.lcmsIntegrationsExport]);
  }
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = includeIntegrationArea ? "both" : "percent";
  }
  let result = "\n";
  const sections = [];
  const parsedDecimal = Number.isFinite(decimal) ? decimal : Number.parseInt(String(decimal), 10);
  const resolvedDecimal = Number.isFinite(parsedDecimal) ? parsedDecimal : 3;
  const { listWaveLength = [], spectraList = [] } = hplcMsSt.uvvis || {};
  const ms = hplcMsSt.ms || {};
  const tic = hplcMsSt.tic;
  const threshold = hplcMsSt.threshold;
  listWaveLength.forEach((wavelength, idx) => {
    const spectrum = spectraList[idx];
    if (!spectrum) {
      return;
    }
    const peaks = spectrum.peaks || [];
    const integrations = spectrum.integrations || [];
    const stack = _optionalChain([integrations, 'optionalAccess', _10 => _10[0], 'optionalAccess', _11 => _11.stack]);
    const hasStack = Array.isArray(stack) && stack.length > 0;
    const hasList = !hasStack && Array.isArray(integrations) && integrations.length > 0;
    const hasIntegrations = hasStack || hasList;
    const hasPeaks = peaks.length > 0;
    if (!hasPeaks && !hasIntegrations) {
      return;
    }
    const lines = [];
    if (isValidLcmsWavelengthLabel(wavelength)) {
      lines.push(`Wavelength ${wavelength} nm:`);
    }
    if (hasPeaks) {
      const sortedPeaks = [...peaks].sort((a, b) => b.y - a.y);
      const maxIntensity = sortedPeaks[0].y || 1;
      const peakLines = sortedPeaks.map((peak) => {
        const rt = peak.x.toFixed(resolvedDecimal);
        const percent = (peak.y / maxIntensity * 100).toFixed(1);
        return `${rt} min (${percent}%)`;
      });
      lines.push(`Peaks: ${peakLines.join(", ")}`);
    }
    if (hasIntegrations) {
      const entries = hasStack ? stack : integrations;
      const refAreaCandidate = hasStack ? _optionalChain([integrations, 'optionalAccess', _12 => _12[0], 'optionalAccess', _13 => _13.refArea]) : _nullishCoalesce(_optionalChain([integrations, 'optionalAccess', _14 => _14[0], 'optionalAccess', _15 => _15.refArea]), () => ( _optionalChain([integrations, 'optionalAccess', _16 => _16[0], 'optionalAccess', _17 => _17.area])));
      const refArea = refAreaCandidate && refAreaCandidate > 0 ? refAreaCandidate : 1;
      const sortedIntegrations = [...entries].sort((a, b) => a.xL - b.xL);
      const integrationLines = sortedIntegrations.map((integ) => {
        const rt = integ.xL.toFixed(resolvedDecimal);
        const area3 = integ.area || integ.absoluteArea || 0;
        const percent = (area3 / refArea * 100).toFixed(1);
        const areaStr = Number.isFinite(area3) ? area3.toExponential(3) : String(area3);
        if (lcmsIntegrationsExport === "area") {
          return `${rt} min (A=${areaStr})`;
        }
        if (lcmsIntegrationsExport === "both") {
          return `${rt} min (${percent}%, A=${areaStr})`;
        }
        return `${rt} min (${percent}%)`;
      });
      lines.push(`Integrations: ${integrationLines.join(", ")}`);
    }
    sections.push(lines.join("\n"));
  });
  if (sections.length > 0) {
    result = `
${sections.join("\n\n")}`;
  }
  const polarity = _optionalChain([tic, 'optionalAccess', _18 => _18.polarity]) || "positive";
  let polarityKey = "neutral";
  if (polarity === "negative") {
    polarityKey = "negative";
  } else if (polarity === "positive") {
    polarityKey = "positive";
  }
  let polarityLabel = "";
  if (polarity === "negative") {
    polarityLabel = "\u2212";
  } else if (polarity === "positive") {
    polarityLabel = "+";
  }
  if (tic && ms[polarityKey]) {
    const pageValues = Array.isArray(ms[polarityKey].pageValues) ? ms[polarityKey].pageValues : [];
    const peaksByPage = Array.isArray(ms[polarityKey].peaks) ? ms[polarityKey].peaks : [];
    let currentIndex = -1;
    if (Number.isFinite(tic.currentPageValue) && pageValues.length > 0) {
      currentIndex = pageValues.findIndex(
        (value) => Number.isFinite(value) && Math.abs(value - tic.currentPageValue) < 1e-6
      );
    }
    if (Array.isArray(_optionalChain([tic, 'access', _19 => _19[polarityKey], 'optionalAccess', _20 => _20.data, 'optionalAccess', _21 => _21.x]))) {
      const fallbackIndex = tic[polarityKey].data.x.findIndex(
        (x) => Math.abs(x - tic.currentPageValue) < 1e-6
      );
      if (currentIndex < 0) currentIndex = fallbackIndex;
    }
    if (currentIndex >= 0 && peaksByPage[currentIndex]) {
      const peaks = peaksByPage[currentIndex];
      const maxIntensity = Math.max(...peaks.map((p) => p.y)) || 1;
      const thresholdValue = _optionalChain([threshold, 'optionalAccess', _22 => _22.value]) != null ? threshold.value : 5;
      const filtered = peaks.filter(
        (peak) => peak.y / maxIntensity * 100 >= thresholdValue
      );
      const sortedPeaks = [...filtered].sort((a, b) => {
        if (isAscend) {
          return parseFloat(a.x) - parseFloat(b.x);
        }
        return parseFloat(b.x) - parseFloat(a.x);
      });
      const label = polarityLabel ? `${polarityLabel}ESI` : "ESI";
      if (result) {
        result += "\n\n";
      }
      const rtPage = _optionalChain([tic, 'optionalAccess', _23 => _23.currentPageValue]);
      const rtDecimal = Math.max(resolvedDecimal, 3);
      const rtPart = Number.isFinite(rtPage) ? `RT ${fixDigit(rtPage, rtDecimal)} min, ` : "";
      result += `MS (${label}), ${rtPart}m/z (\u2265${thresholdValue}%):
`;
      const lines = sortedPeaks.map((peak) => {
        const mass = fixDigit(peak.x, resolvedDecimal);
        const percent = Math.round(peak.y / maxIntensity * 100);
        return `${mass} (${percent}%)`;
      });
      result += `  ${lines.join(", ")}`;
    } else {
      if (result) {
        result += "\n\n";
      }
      result += "MS: No data for current retention time.\n";
    }
  }
  return result;
};
var formatedMS = (peaks, maxY2, decimal = 2, isAscend = true) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x} (${parseInt(String(100 * o.y / maxY2), 10)})`).join(", ");
};
var emLevel = (boundary, val, lowerIsStronger) => {
  const { maxY: maxY2, minY } = boundary;
  const ratio = lowerIsStronger ? 100 * (val - minY) / (maxY2 - minY) : 100 * (maxY2 - val) / (maxY2 - minY);
  if (ratio > 85) return "vw";
  if (ratio > 60) return "w";
  if (ratio > 45) return "m";
  if (ratio > 30) return "s";
  return "vs";
};
var formatedEm = (peaks, maxY2, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  if (isIntensity) {
    return ordered.map((o) => `${o.x} (${emLevel(boundary, o.y, lowerIsStronger)})`).join(", ");
  }
  return ordered.map((o) => `${o.x}`).join(", ");
};
var formatedUvVis = (peaks, maxY2, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x}`).join(", ");
};
var formatedEmissions = (peaks, maxY2, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x} nm (${fixDigit(o.y, 2)} a.u.)`).join(", ");
};
var formatedDLSIntensity = (peaks, maxY2, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > Number(orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: fixDigit(p.y, 2) });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x} nm (${o.y} %)`).join(", ");
};
var HPLC_RT_DECIMAL = 2;
var HPLC_VALUE_DECIMAL = 2;
var HPLC_RT_UNIT = "min";
var formatHplcRetentionTime = (rt) => `${fixDigit(rt, HPLC_RT_DECIMAL)} ${HPLC_RT_UNIT}`;
var formatHplcAuc = (area3) => fixDigit(area3, HPLC_VALUE_DECIMAL);
var findHplcPeakRetentionTime = (feature, xL, xU) => {
  if (!_optionalChain([feature, 'optionalAccess', _24 => _24.data, 'optionalAccess', _25 => _25[0]])) {
    return (xL + xU) / 2;
  }
  const { x, y } = feature.data[0];
  let maxY2 = -Infinity;
  let rt = (xL + xU) / 2;
  for (let i = 0; i < x.length; i += 1) {
    if (x[i] >= xL && x[i] <= xU && y[i] > maxY2) {
      maxY2 = y[i];
      rt = x[i];
    }
  }
  return rt;
};
var isSameHplcRt = (a, b) => fixDigit(a, HPLC_RT_DECIMAL) === fixDigit(b, HPLC_RT_DECIMAL);
var integrationApexRt = (inte, feature, peaks) => {
  if (_optionalChain([feature, 'optionalAccess', _26 => _26.data, 'optionalAccess', _27 => _27[0]])) {
    return findHplcPeakRetentionTime(feature, inte.xL, inte.xU);
  }
  if (!Array.isArray(peaks)) return null;
  const peaksInRange = peaks.filter((p) => p.x >= inte.xL && p.x <= inte.xU);
  if (peaksInRange.length === 0) return null;
  return peaksInRange.reduce(
    (best, p) => p.y > best.y ? p : best,
    peaksInRange[0]
  ).x;
};
var findIntegrationForPeak = (peakX, stack, peaks, feature) => {
  if (!Array.isArray(stack)) return null;
  const x = parseFloat(String(peakX));
  return stack.find((s) => {
    if (s.xL > x || x > s.xU) return false;
    const apexRt = integrationApexRt(s, feature, peaks);
    return apexRt != null && isSameHplcRt(x, apexRt);
  }) || null;
};
var formatHplcAucPanel = (integration, feature) => {
  if (!integration) return "";
  const stackIntegration = integration.stack;
  if (!Array.isArray(stackIntegration)) return "";
  const entries = stackIntegration.filter((inte) => inte.absoluteArea).map((inte) => ({
    rt: findHplcPeakRetentionTime(feature, inte.xL, inte.xU),
    area: inte.absoluteArea
  }));
  if (entries.length === 0) return "";
  const sumVal = entries.reduce((sum, e) => sum + e.area, 0);
  return entries.map((e) => {
    const areaVal = formatHplcAuc(e.area);
    const percent = fixDigit(e.area * 100 / sumVal, HPLC_VALUE_DECIMAL);
    return `${formatHplcRetentionTime(e.rt)}, AUC=${areaVal} (${percent}%)`;
  }).join(", ");
};
var formatedHplcUvVis = (peaks, decimal = 2, integration, feature, isAscend = false) => {
  let stack = [];
  if (integration) {
    stack = integration.stack;
  }
  let bestByX = {};
  peaks.forEach((p) => {
    const x = Number(p.x);
    const better = bestByX[x] === void 0 || p.y > bestByX[x];
    if (better) {
      bestByX = Object.assign({}, bestByX, { [x]: p.y });
    }
  });
  const sortFunc = isAscend ? (a, b) => a.x - b.x : (a, b) => b.x - a.x;
  const ordered = Object.keys(bestByX).map((k) => ({ x: parseFloat(k), y: bestByX[Number(k)] })).sort(sortFunc);
  const arrResult = [];
  ordered.forEach((o) => {
    const rt = formatHplcRetentionTime(o.x);
    const yVal = o.y.toFixed(HPLC_VALUE_DECIMAL);
    const inte = findIntegrationForPeak(o.x, stack, peaks, feature);
    const pStr = _optionalChain([inte, 'optionalAccess', _28 => _28.absoluteArea]) ? `${rt} (${yVal}, AUC=${formatHplcAuc(inte.absoluteArea)})` : `${rt} (${yVal})`;
    arrResult.push(pStr);
  });
  return arrResult.join(", ");
};
var formatedXRD = (peaks, isAscend = true, waveLength, temperature) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach((p) => {
    const x = fixDigit(p.x, 1);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });
  const XRDSource = waveLength.label;
  const XRDWavelength = `${waveLength.value} ${waveLength.unit}`;
  const ordered = Object.keys(orderedMap).sort(sortFunc).map((k) => ({ x: k, y: orderedMap[k] }));
  return `(${XRDSource}, ${XRDWavelength}, ${temperature} \xB0C), 2\u03B8 [\xB0] (d [nm]): ${ordered.map((o) => `${o.x} (${fixDigit(o.y, 2)})`).join(", ")}`;
};
var rmShiftFromPeaks = (peaks, shift, atIndex = 0) => {
  const peaksXY = ToXY(peaks);
  if (!_optionalChain([shift, 'optionalAccess', _29 => _29.shifts])) return peaks;
  const rmShiftX = shiftAnchorX(shift.shifts[atIndex]);
  if (rmShiftX == null) return peaks;
  const result = peaksXY.map((p) => {
    const srcX = parseFloat(String(p[0]));
    const x = IsSame(srcX, rmShiftX) ? null : srcX;
    if (!x) return null;
    const y = parseFloat(String(p[1]));
    return { x, y };
  }).filter((r) => r != null);
  return result;
};
var peaksBody = ({
  peaks,
  layout,
  decimal,
  shift,
  isAscend,
  isIntensity = false,
  boundary = {},
  integration,
  atIndex = 0,
  waveLength,
  temperature,
  hplcMsSt = null,
  feature
}) => {
  const result = rmShiftFromPeaks(peaks, shift, atIndex);
  const ascendFunc = (a, b) => parseFloat(a.x) - parseFloat(b.x);
  const descendFunc = (a, b) => parseFloat(b.x) - parseFloat(a.x);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const ordered = result.sort(sortFunc);
  const maxY2 = Math.max(...ordered.map((o) => o.y));
  if (layout === LIST_LAYOUT.LC_MS) {
    return formatedLCMS(hplcMsSt, isAscend, decimal);
  }
  if (layout === LIST_LAYOUT.MS) {
    return formatedMS(ordered, maxY2, decimal, isAscend);
  }
  if (layout === LIST_LAYOUT.IR) {
    return formatedEm(ordered, maxY2, decimal, isAscend, isIntensity, boundary, true);
  }
  if (layout === LIST_LAYOUT.UVVIS) {
    return formatedUvVis(ordered, maxY2, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.HPLC_UVVIS) {
    return formatedHplcUvVis(ordered, decimal, integration, feature, isAscend);
  }
  if (layout === LIST_LAYOUT.EMISSIONS) {
    return formatedEmissions(ordered, maxY2, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.DLS_INTENSITY) {
    return formatedDLSIntensity(ordered, maxY2, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.RAMAN || layout === LIST_LAYOUT.TGA || layout === LIST_LAYOUT.DSC || layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY || layout === LIST_LAYOUT.CDS || layout === LIST_LAYOUT.SEC || layout === LIST_LAYOUT.GC) {
    return formatedEm(ordered, maxY2, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.XRD) {
    return formatedXRD(ordered, isAscend, waveLength, temperature);
  }
  return ordered.map((o) => fixDigit(o.x, decimal)).join(", ");
};
var peaksWrapper = (layout, shift, atIndex = 0) => {
  let solvTxt = "";
  const selectedShift = _optionalChain([shift, 'optionalAccess', _30 => _30.shifts]) ? shift.shifts[atIndex] : shift;
  if (_optionalChain([selectedShift, 'optionalAccess', _31 => _31.ref, 'optionalAccess', _32 => _32.label])) {
    solvTxt = ` (${selectedShift.ref.label})`;
  }
  if (layout === LIST_LAYOUT.PLAIN || layout === LIST_LAYOUT.DLS_ACF) {
    return { head: "", tail: "" };
  }
  const ops = spectraOps[layout];
  if (!ops) {
    return { head: "", tail: "" };
  }
  return { head: `${ops.head}${solvTxt} = `, tail: ops.tail };
};
var isNmrLayout = (layoutSt) => [
  LIST_LAYOUT.H1,
  LIST_LAYOUT.C13,
  LIST_LAYOUT.F19,
  LIST_LAYOUT.P31,
  LIST_LAYOUT.N15,
  LIST_LAYOUT.Si29
].indexOf(layoutSt) >= 0;
var is29SiLayout = (layoutSt) => LIST_LAYOUT.Si29 === layoutSt;
var is15NLayout = (layoutSt) => LIST_LAYOUT.N15 === layoutSt;
var is31PLayout = (layoutSt) => LIST_LAYOUT.P31 === layoutSt;
var is19FLayout = (layoutSt) => LIST_LAYOUT.F19 === layoutSt;
var is13CLayout = (layoutSt) => LIST_LAYOUT.C13 === layoutSt;
var is1HLayout = (layoutSt) => LIST_LAYOUT.H1 === layoutSt;
var isMsLayout = (layoutSt) => LIST_LAYOUT.MS === layoutSt;
var isPlainLayout = (layoutSt) => LIST_LAYOUT.PLAIN === layoutSt;
var resetAllLayout = (feature) => {
  const layout = _optionalChain([feature, 'optionalAccess', _33 => _33.operation, 'optionalAccess', _34 => _34.layout]);
  return layout && layout !== LIST_LAYOUT.PLAIN ? layout : null;
};
var isIrLayout = (layoutSt) => [LIST_LAYOUT.IR, "INFRARED"].indexOf(layoutSt) >= 0;
var isRamanLayout = (layoutSt) => LIST_LAYOUT.RAMAN === layoutSt;
var isUvVisLayout = (layoutSt) => LIST_LAYOUT.UVVIS === layoutSt;
var isHplcUvVisLayout = (layoutSt) => LIST_LAYOUT.HPLC_UVVIS === layoutSt;
var isTGALayout = (layoutSt) => LIST_LAYOUT.TGA === layoutSt;
var isDSCLayout = (layoutSt) => LIST_LAYOUT.DSC === layoutSt;
var isXRDLayout = (layoutSt) => LIST_LAYOUT.XRD === layoutSt;
var isCyclicVoltaLayout = (layoutSt) => LIST_LAYOUT.CYCLIC_VOLTAMMETRY === layoutSt;
var isCDSLayout = (layoutSt) => LIST_LAYOUT.CDS === layoutSt;
var isSECLayout = (layoutSt) => LIST_LAYOUT.SEC === layoutSt;
var isGCLayout = (layoutSt) => LIST_LAYOUT.GC === layoutSt;
var isLCMsLayout = (layoutSt) => LIST_LAYOUT.LC_MS === layoutSt;
var isEmWaveLayout = (layoutSt) => [
  LIST_LAYOUT.IR,
  LIST_LAYOUT.RAMAN,
  LIST_LAYOUT.UVVIS,
  LIST_LAYOUT.HPLC_UVVIS
].indexOf(layoutSt) >= 0;
var hasMultiCurves = (layoutSt) => [
  LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
  LIST_LAYOUT.SEC,
  LIST_LAYOUT.GC,
  LIST_LAYOUT.AIF
].indexOf(layoutSt) >= 0;
var isAIFLayout = (layoutSt) => LIST_LAYOUT.AIF === layoutSt;
var isEmissionsLayout = (layoutSt) => LIST_LAYOUT.EMISSIONS === layoutSt;
var isDLSACFLayout = (layoutSt) => LIST_LAYOUT.DLS_ACF === layoutSt;
var isDLSIntensityLayout = (layoutSt) => LIST_LAYOUT.DLS_INTENSITY === layoutSt;
var isNonReversedXLayout = (layoutSt) => [
  LIST_LAYOUT.UVVIS,
  LIST_LAYOUT.HPLC_UVVIS,
  LIST_LAYOUT.TGA,
  LIST_LAYOUT.DSC,
  LIST_LAYOUT.XRD,
  LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
  LIST_LAYOUT.CDS,
  LIST_LAYOUT.DLS_ACF,
  LIST_LAYOUT.SEC,
  LIST_LAYOUT.GC,
  LIST_LAYOUT.EMISSIONS,
  LIST_LAYOUT.DLS_INTENSITY,
  LIST_LAYOUT.AIF,
  LIST_LAYOUT.PLAIN
].indexOf(layoutSt) >= 0;
var getNmrTyp = (layout) => {
  switch (layout) {
    case LIST_LAYOUT.H1:
      return "H";
    case LIST_LAYOUT.C13:
      return "C";
    case LIST_LAYOUT.F19:
      return "F";
    case LIST_LAYOUT.P31:
      return "P";
    case LIST_LAYOUT.N15:
      return "N";
    case LIST_LAYOUT.Si29:
      return "Si";
    default:
      return "";
  }
};
var formatPeaksByPrediction = (peaks, layout, isAscend, decimal, predictions = []) => {
  const pDict = {};
  peaks.forEach((p) => {
    pDict[p.x.toFixed(decimal)] = 0;
  });
  predictions.forEach((p) => {
    const key = p.real.toFixed(decimal);
    if (typeof pDict[key] === "number") {
      pDict[key] += 1;
    }
  });
  const typ = getNmrTyp(layout);
  const ascendFunc = (a, b) => parseFloat(a.k) - parseFloat(b.k);
  const descendFunc = (a, b) => parseFloat(b.k) - parseFloat(a.k);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const pArr = Object.keys(pDict).map((k) => {
    if (pDict[k] === 1) return { k, v: k };
    return { k, v: `${k} (${pDict[k]}${typ})` };
  }).sort(sortFunc);
  const body = pArr.map((p) => p.v).join(", ");
  return body;
};
var compareColors = (idx) => ["#ABB2B9", "#EDBB99", "#ABEBC6", "#D2B4DE", "#F9E79F"][idx % 5];
var mutiEntitiesColors = (idx) => ["#2980b9", "#e4b423", "#8e44ad", "#2c3e50", "#6D214F", "#182C61", "#BDC581"][idx % 7];
var strNumberFixedDecimal = (number, decimal = -1) => {
  if (decimal <= 0) {
    return `${number}`;
  }
  return number.toFixed(Math.max(decimal, (number.toString().split(".")[1] || []).length));
};
var strNumberFixedLength = (number, maxLength = -1) => {
  if (maxLength <= 0) {
    return `${number}`;
  }
  const splittedNum = number.toString().split(".") || [];
  if (splittedNum.length === 0) {
    return `${number}`;
  }
  const integerPart = splittedNum[0];
  if (number >= 0 && maxLength <= integerPart.length || number < 0 && maxLength <= integerPart.length - 1) {
    return `${Math.round(number)}`;
  }
  const lengthToFix = number >= 0 ? maxLength - integerPart.length : maxLength - integerPart.length + 1;
  return number.toFixed(lengthToFix);
};
var inlineNotation = (layout, data, sampleName = "") => {
  let formattedString = "";
  let quillData = [];
  const { scanRate, voltaData } = data;
  switch (layout) {
    case LIST_LAYOUT.CYCLIC_VOLTAMMETRY: {
      if (!voltaData) {
        break;
      }
      let refString = "";
      let nonRefString = "";
      let refOps = [];
      const nonRefOps = [];
      const { listPeaks, xyData } = voltaData;
      const { x } = xyData;
      listPeaks.forEach((item) => {
        const {
          isRef,
          e12,
          max: max7,
          min: min4
        } = item;
        const e12Str = e12 ? strNumberFixedLength(e12, 3) : "0";
        const scanRateStr = scanRate ? strNumberFixedLength(scanRate, 3) : "0";
        if (isRef) {
          const posNegString = x[0] > x[1] ? "neg." : "pos.";
          refString = `CV (<conc. of sample> mM in <solvent> vs. Ref (Fc+/Fc) = ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):`;
          refOps = [
            { insert: "CV (<conc. of sample> mM in <solvent> vs. Ref " },
            { insert: "(Fc" },
            { insert: "+", attributes: { script: "super" } },
            { insert: "/Fc) " },
            { insert: `= ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):` }
          ];
        } else {
          const delta = max7 && min4 ? strNumberFixedLength(Math.abs(max7.x - min4.x) * 1e3, 3) : "0";
          nonRefString += `
E1/2 = ([${sampleName}] , \u0394Ep) = ${e12Str} V (${delta} mV)`;
          const currentNoneOps = [
            { insert: "\nE" },
            { insert: "1/2", attributes: { script: "sub" } },
            { insert: ` = ([${sampleName}] , \u0394E` },
            { insert: "p", attributes: { script: "sub" } },
            { insert: `) = ${e12Str} V (${delta} mV)` }
          ];
          nonRefOps.push(...currentNoneOps);
        }
      });
      formattedString = refString + nonRefString;
      quillData = [...refOps, ...nonRefOps];
      break;
    }
    default:
      break;
  }
  return { quillData, formattedString };
};
var Format = {
  toPeakStr,
  extractUvvisLcmsPeaks,
  buildData,
  spectraDigit,
  spectraOps,
  peaksBody,
  peaksWrapper,
  rmRef,
  rmShiftFromPeaks,
  isNmrLayout,
  is13CLayout,
  is1HLayout,
  is19FLayout,
  is31PLayout,
  is15NLayout,
  is29SiLayout,
  isMsLayout,
  isPlainLayout,
  resetAllLayout,
  isIrLayout,
  isRamanLayout,
  isUvVisLayout,
  isHplcUvVisLayout,
  isTGALayout,
  isDSCLayout,
  isXRDLayout,
  isCyclicVoltaLayout,
  isCDSLayout,
  isSECLayout,
  isEmissionsLayout,
  isDLSIntensityLayout,
  isEmWaveLayout,
  isGCLayout,
  isLCMsLayout,
  fixDigit,
  clampDecimalPlaces,
  formatPeaksByPrediction,
  formatedMS,
  formatedEm,
  calcMpyCenter,
  compareColors,
  mutiEntitiesColors,
  hasMultiCurves,
  isAIFLayout,
  isDLSACFLayout,
  isNonReversedXLayout,
  strNumberFixedDecimal,
  formatedXRD,
  strNumberFixedLength,
  inlineNotation,
  formatedLCMS,
  formatHplcAucPanel,
  formatedHplcUvVis
};
var format_default = Format;

// src/reducers/reducer_layout.ts
var initialState5 = LIST_LAYOUT.C13;
var layoutReducer = (state = initialState5, action) => {
  switch (action.type) {
    case LAYOUT.UPDATE:
      return action.payload;
    case MANAGER.RESETALL:
      return format_default.resetAllLayout(action.payload) || state;
    default:
      return state;
  }
};
var reducer_layout_default = layoutReducer;

// src/reducers/reducer_invert_y.ts
var invertYReducer = (state = false, action) => {
  switch (action.type) {
    case INVERT_Y.TOGGLE:
      return !state;
    case INVERT_Y.SEED:
      return Boolean(action.payload);
    default:
      return state;
  }
};
var reducer_invert_y_default = invertYReducer;

// src/constants/list_shift.ts
var noReference = {
  name: "- - -",
  value: 0,
  label: false
};
var cActicAcidD4Sept = {
  name: "Acetic acid-d4 (sept)",
  value: 20,
  label: "Acetic acid-d4"
};
var cActicAcidD4S = {
  name: "Acetic acid-d4 (s)",
  value: 178.99,
  label: "Acetic acid-d4"
};
var cAcetoneD6Sep = {
  name: "Acetone-d6 (sep)",
  value: 29.84,
  label: "Acetone-d6",
  nsdb: "Acetone-D6 ((CD3)2CO)"
};
var cAcetoneD6Broad = {
  name: "Acetone-d6 (broad)",
  value: 206.26,
  label: "Acetone-d6",
  nsdb: "Acetone-D6 ((CD3)2CO)"
};
var cAcetonitrileD3Sep = {
  name: "Acetonitrile-d3 (sep)",
  value: 1.32,
  label: "Acetonitrile-d3",
  nsdb: "Acetonitrile-D3(CD3CN)"
};
var cAcetonitrileD3S = {
  name: "Acetonitrile-d3 (s)",
  value: 118.26,
  label: "Acetonitrile-d3",
  nsdb: "Acetonitrile-D3(CD3CN)"
};
var cBenzeneT = {
  name: "Benzene (t)",
  value: 128.06,
  label: "Benzene-d6",
  nsdb: "Benzene-D6 (C6D6)"
};
var cChloroformDT = {
  name: "Chloroform-d (t)",
  value: 77.16,
  label: "CDCl$3",
  nsdb: "Chloroform-D1 (CDCl3)"
};
var cCyclohexaneD12Quin = {
  name: "Cyclohexane-d12 (quin)",
  value: 26.43,
  label: "C$6D$1$2"
};
var cDichloromethaneD2Quin = {
  name: "Dichloromethane-d2 (quin)",
  value: 53.84,
  label: "CD$2Cl$2"
};
var cDmfD7Sep1 = {
  name: "DMF-d7 (sep)-1",
  value: 29.76,
  label: "DMF-d7"
};
var cDmfD7Sep2 = {
  name: "DMF-d7 (sep)-2",
  value: 34.89,
  label: "DMF-d7"
};
var cDmfD7T3 = {
  name: "DMF-d7 (t)-3",
  value: 163.15,
  label: "DMF-d7"
};
var cDioxaneD8Quin = {
  name: "Dioxane-d8 (quin)",
  value: 66.66,
  label: "Dioxane-d8"
};
var cDmsoD6 = {
  name: "DMSO-d6",
  value: 39.52,
  label: "DMSO-d6",
  nsdb: "Dimethylsulphoxide-D6 (DMSO-D6, C2D6SO)"
};
var cEthanolD6Sep = {
  name: "Ethanol-d6 (sep)",
  value: 17.3,
  label: "Ethanol-d6"
};
var cEthanolD6Quin = {
  name: "Ethanol-d6 (quin)",
  value: 56.96,
  label: "Ethanol-d6"
};
var cMethanolD4Sep = {
  name: "Methanol-d4 (sep)",
  value: 49,
  label: "Methanol-d4",
  nsdb: "Methanol-D4 (CD3OD)"
};
var cPyridineD5T1 = {
  name: "Pyridine-d5 (t)-1",
  value: 123.87,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var cPyridineD5T2 = {
  name: "Pyridine-d5 (t)-2",
  value: 135.91,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var cPyridineD5T3 = {
  name: "Pyridine-d5 (t)-3",
  value: 150.35,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var cThfD8Quin1 = {
  name: "THF-d8 (quin)-1",
  value: 25.37,
  label: "THF-d8 ",
  nsdb: "Tetrahydrofuran-D8 (THF-D8, C4D4O)"
};
var cThfD8Quin2 = {
  name: "THF-d8 (quin)-2",
  value: 67.57,
  label: "THF-d8 ",
  nsdb: "Tetrahydrofuran-D8 (THF-D8, C4D4O)"
};
var cTmsS = {
  name: "TMS (s)",
  value: 0,
  label: "TMS"
};
var cTolueneD8Sep1 = {
  name: "Toluene-d8 (sep)-1",
  value: 20.4,
  label: "Toluene-d8"
};
var cTolueneD8T2 = {
  name: "Toluene-d8 (t)-2",
  value: 125.49,
  label: "Toluene-d8"
};
var cTolueneD8T3 = {
  name: "Toluene-d8 (t)-3",
  value: 128.33,
  label: "Toluene-d8"
};
var cTolueneD8T4 = {
  name: "Toluene-d8 (t)-4",
  value: 129.24,
  label: "Toluene-d8"
};
var cTolueneD8T5 = {
  name: "Toluene-d8 (s)-5",
  value: 137.86,
  label: "Toluene-d8"
};
var cTfaDQ1 = {
  name: "TFA-d (q)-1",
  value: 116.6,
  label: "TFA-d"
};
var cTfaDQ2 = {
  name: "TFA-d (q)-2",
  value: 164.2,
  label: "TFA-d"
};
var cTrifluoroethanolD3Quin = {
  name: "Trifluoroethanol-d3 (quin)",
  value: 61.8,
  label: "Trifluoroethanol-d3"
};
var cTrifluoroethanolD3Broad = {
  name: "Trifluoroethanol-d3 (broad)",
  value: 126.28,
  label: "Trifluoroethanol-d3"
};
var cC6D5Cl1 = {
  name: "C6D5Cl (s)",
  value: 134.19,
  label: "C6D5Cl"
};
var cC6D5Cl2 = {
  name: "C6D5Cl (t)-1",
  value: 129.26,
  label: "C6D5Cl"
};
var cC6D5Cl3 = {
  name: "C6D5Cl (t)-2",
  value: 128.25,
  label: "C6D5Cl"
};
var cC6D5Cl4 = {
  name: "C6D5Cl (t)-3",
  value: 125.96,
  label: "C6D5Cl"
};
var LIST_SHIFT_13C = [
  noReference,
  cActicAcidD4Sept,
  cActicAcidD4S,
  cAcetoneD6Sep,
  cAcetoneD6Broad,
  cAcetonitrileD3Sep,
  cAcetonitrileD3S,
  cBenzeneT,
  cChloroformDT,
  cCyclohexaneD12Quin,
  cDichloromethaneD2Quin,
  cDmfD7Sep1,
  cDmfD7Sep2,
  cDmfD7T3,
  cDioxaneD8Quin,
  cDmsoD6,
  cEthanolD6Sep,
  cEthanolD6Quin,
  cMethanolD4Sep,
  cPyridineD5T1,
  cPyridineD5T2,
  cPyridineD5T3,
  cThfD8Quin1,
  cThfD8Quin2,
  cTmsS,
  cTolueneD8Sep1,
  cTolueneD8T2,
  cTolueneD8T3,
  cTolueneD8T4,
  cTolueneD8T5,
  cTfaDQ1,
  cTfaDQ2,
  cTrifluoroethanolD3Quin,
  cTrifluoroethanolD3Broad,
  cC6D5Cl1,
  cC6D5Cl2,
  cC6D5Cl3,
  cC6D5Cl4
];
var hActicAcidD4Quin = {
  name: "Acetic acid-d4 (quin)",
  value: 2.04,
  label: "Acetic acid-d4"
};
var hActicAcidD4S = {
  name: "Acetic acid-d4 (s)",
  value: 11.65,
  label: "Acetic acid-d4"
};
var hAcetoneD6Quin = {
  name: "Acetone-d6 (quin)",
  value: 2.05,
  label: "Acetone-d6",
  nsdb: "Acetone-D6 ((CD3)2CO)"
};
var hAcetonitrileD3Qquin = {
  name: "Acetonitrile-d3 (quin)",
  value: 1.94,
  label: "Acetonitrile-d3",
  nsdb: "Acetonitrile-D3(CD3CN)"
};
var hBenzeneS = {
  name: "Benzene (s)",
  value: 7.16,
  label: "Benzene-d6",
  nsdb: "Benzene-D6 (C6D6)"
};
var hChloroformDS = {
  name: "Chloroform-d (s)",
  value: 7.26,
  label: "CDCl$3",
  nsdb: "Chloroform-D1 (CDCl3)"
};
var hCyclohexaneD12S = {
  name: "Cyclohexane-d12 (s)",
  value: 1.38,
  label: "C$6D$1$2"
};
var hDeuteriumOxideS = {
  name: "D2O (s)",
  value: 4.79,
  label: "D$2O",
  nsdb: "Deuteriumoxide (D2O)"
};
var hDichloroethaneD4S = {
  name: "Dichloroethane-d4 (s)",
  value: 3.72,
  label: "Dichloroethane-d4"
};
var hDichloromethaneD2T = {
  name: "Dichloromethane-d2 (t)",
  value: 5.32,
  label: "CD2Cl2",
  nsdb: "Methylenchloride-D2 (CD2Cl2)"
};
var hDMFD7Quin1 = {
  name: "DMF-d7 (quin)-1",
  value: 2.75,
  label: "DMF-d7"
};
var hDMFD7Quin2 = {
  name: "DMF-d7 (quin)-2",
  value: 2.92,
  label: "DMF-d7"
};
var hDMFD7Broad3 = {
  name: "DMF-d7 (broad)-3",
  value: 8.03,
  label: "DMF-d7"
};
var hDioxaneD8Broad = {
  name: "Dioxane-d8 (broad)",
  value: 3.53,
  label: "Dioxane-d8"
};
var hDMSOD6Quin = {
  name: "DMSO-d6 (quin)",
  value: 2.5,
  label: "DMSO-d6",
  nsdb: "Dimethylsulphoxide-D6 (DMSO-D6, C2D6SO)"
};
var hEthanolD6Broad1 = {
  name: "Ethanol-d6 (broad)-1",
  value: 1.11,
  label: "Ethanol-d6"
};
var hEthanolD6S2 = {
  name: "Ethanol-d6 (s)-2",
  value: 3.56,
  label: "Ethanol-d6"
};
var hEthanolD6S3 = {
  name: "Ethanol-d6 (s)-3",
  value: 5.29,
  label: "Ethanol-d6"
};
var hMethanolD4Quin = {
  name: "Methanol-d4 (quin)",
  value: 3.31,
  label: "Methanol-d4",
  nsdb: "Methanol-D4 (CD3OD)"
};
var hMethanolD4S = {
  name: "Methanol-d4 (s)",
  value: 4.87,
  label: "Methanol-d4",
  nsdb: "Methanol-D4 (CD3OD)"
};
var hNitromethaneD3S = {
  name: "Nitromethane-d3 (s)",
  value: 4.33,
  label: "Nitromethane-d3"
};
var hPyridineD5Broad1 = {
  name: "Pyridine-d5 (broad)-1",
  value: 7.22,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var hPyridineD5Broad2 = {
  name: "Pyridine-d5 (broad)-2",
  value: 7.58,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var hPyridineD5Broad3 = {
  name: "Pyridine-d5 (broad)-3",
  value: 8.74,
  label: "Pyridine-d5",
  nsdb: "Pyridin-D5 (C5D5N)"
};
var hTHFD8S1 = {
  name: "THF-d8 (s)-1",
  value: 1.73,
  label: "THF-d8",
  nsdb: "Tetrahydrofuran-D8 (THF-D8, C4D4O)"
};
var hTHFD8S2 = {
  name: "THF-d8 (s)-2",
  value: 3.58,
  label: "THF-d8",
  nsdb: "Tetrahydrofuran-D8 (THF-D8, C4D4O)"
};
var hTMSS = {
  name: "TMS (s)",
  value: 0,
  label: "TMS"
};
var hTolueneD8Quin = {
  name: "Toluene-d8 (quin)-1",
  value: 2.09,
  label: "Toluene-d8"
};
var hTolueneD8Boad2 = {
  name: "Toluene-d8 (boad)-2",
  value: 6.98,
  label: "Toluene-d8"
};
var hTolueneD8S3 = {
  name: "Toluene-d8 (s)-3",
  value: 7,
  label: "Toluene-d8"
};
var hTolueneD8Broad4 = {
  name: "Toluene-d8 (broad)-4",
  value: 7.09,
  label: "Toluene-d8"
};
var hTFADS = {
  name: "TFA-d (s)",
  value: 11.5,
  label: "TFA-d"
};
var hTrifluoroethanolD31 = {
  name: "Trifluoroethanol-d3-1",
  value: 3.88,
  label: "Trifluoroethanol-d3"
};
var hTrifluoroethanolD32 = {
  name: "Trifluoroethanol-d3-2",
  value: 5.02,
  label: "Trifluoroethanol-d3"
};
var LIST_SHIFT_1H = [
  noReference,
  hActicAcidD4Quin,
  hActicAcidD4S,
  hAcetoneD6Quin,
  hAcetonitrileD3Qquin,
  hBenzeneS,
  hChloroformDS,
  hCyclohexaneD12S,
  hDeuteriumOxideS,
  hDichloroethaneD4S,
  hDichloromethaneD2T,
  hDMFD7Quin1,
  hDMFD7Quin2,
  hDMFD7Broad3,
  hDioxaneD8Broad,
  hDMSOD6Quin,
  hEthanolD6Broad1,
  hEthanolD6S2,
  hEthanolD6S3,
  hMethanolD4Quin,
  hMethanolD4S,
  hNitromethaneD3S,
  hPyridineD5Broad1,
  hPyridineD5Broad2,
  hPyridineD5Broad3,
  hTHFD8S1,
  hTHFD8S2,
  hTMSS,
  hTolueneD8Quin,
  hTolueneD8Boad2,
  hTolueneD8S3,
  hTolueneD8Broad4,
  hTFADS,
  hTrifluoroethanolD31,
  hTrifluoroethanolD32
];
var LIST_SHIFT_19F = [
  noReference,
  hActicAcidD4Quin,
  hActicAcidD4S,
  hAcetoneD6Quin,
  hAcetonitrileD3Qquin,
  hBenzeneS,
  hChloroformDS,
  hCyclohexaneD12S,
  hDeuteriumOxideS,
  hDichloroethaneD4S,
  hDichloromethaneD2T,
  hDMFD7Quin1,
  hDMFD7Quin2,
  hDMFD7Broad3,
  hDioxaneD8Broad,
  hDMSOD6Quin,
  hEthanolD6Broad1,
  hEthanolD6S2,
  hEthanolD6S3,
  hMethanolD4Quin,
  hMethanolD4S,
  hNitromethaneD3S,
  hPyridineD5Broad1,
  hPyridineD5Broad2,
  hPyridineD5Broad3,
  hTHFD8S1,
  hTHFD8S2,
  hTMSS,
  hTolueneD8Quin,
  hTolueneD8Boad2,
  hTolueneD8S3,
  hTolueneD8Broad4,
  hTFADS,
  hTrifluoroethanolD31,
  hTrifluoroethanolD32
];
var LIST_SHIFT_31P = [
  noReference,
  hActicAcidD4Quin,
  hActicAcidD4S,
  hAcetoneD6Quin,
  hAcetonitrileD3Qquin,
  hBenzeneS,
  hChloroformDS,
  hCyclohexaneD12S,
  hDeuteriumOxideS,
  hDichloroethaneD4S,
  hDichloromethaneD2T,
  hDMFD7Quin1,
  hDMFD7Quin2,
  hDMFD7Broad3,
  hDioxaneD8Broad,
  hDMSOD6Quin,
  hEthanolD6Broad1,
  hEthanolD6S2,
  hEthanolD6S3,
  hMethanolD4Quin,
  hMethanolD4S,
  hNitromethaneD3S,
  hPyridineD5Broad1,
  hPyridineD5Broad2,
  hPyridineD5Broad3,
  hTHFD8S1,
  hTHFD8S2,
  hTMSS,
  hTolueneD8Quin,
  hTolueneD8Boad2,
  hTolueneD8S3,
  hTolueneD8Broad4,
  hTFADS,
  hTrifluoroethanolD31,
  hTrifluoroethanolD32
];
var LIST_SHIFT_15N = [
  noReference,
  hActicAcidD4Quin,
  hActicAcidD4S,
  hAcetoneD6Quin,
  hAcetonitrileD3Qquin,
  hBenzeneS,
  hChloroformDS,
  hCyclohexaneD12S,
  hDeuteriumOxideS,
  hDichloroethaneD4S,
  hDichloromethaneD2T,
  hDMFD7Quin1,
  hDMFD7Quin2,
  hDMFD7Broad3,
  hDioxaneD8Broad,
  hDMSOD6Quin,
  hEthanolD6Broad1,
  hEthanolD6S2,
  hEthanolD6S3,
  hMethanolD4Quin,
  hMethanolD4S,
  hNitromethaneD3S,
  hPyridineD5Broad1,
  hPyridineD5Broad2,
  hPyridineD5Broad3,
  hTHFD8S1,
  hTHFD8S2,
  hTMSS,
  hTolueneD8Quin,
  hTolueneD8Boad2,
  hTolueneD8S3,
  hTolueneD8Broad4,
  hTFADS,
  hTrifluoroethanolD31,
  hTrifluoroethanolD32
];
var LIST_SHIFT_29Si = [
  noReference,
  hActicAcidD4Quin,
  hActicAcidD4S,
  hAcetoneD6Quin,
  hAcetonitrileD3Qquin,
  hBenzeneS,
  hChloroformDS,
  hCyclohexaneD12S,
  hDeuteriumOxideS,
  hDichloroethaneD4S,
  hDichloromethaneD2T,
  hDMFD7Quin1,
  hDMFD7Quin2,
  hDMFD7Broad3,
  hDioxaneD8Broad,
  hDMSOD6Quin,
  hEthanolD6Broad1,
  hEthanolD6S2,
  hEthanolD6S3,
  hMethanolD4Quin,
  hMethanolD4S,
  hNitromethaneD3S,
  hPyridineD5Broad1,
  hPyridineD5Broad2,
  hPyridineD5Broad3,
  hTHFD8S1,
  hTHFD8S2,
  hTMSS,
  hTolueneD8Quin,
  hTolueneD8Boad2,
  hTolueneD8S3,
  hTolueneD8Broad4,
  hTFADS,
  hTrifluoroethanolD31,
  hTrifluoroethanolD32
];
var getListShift = (layoutSt) => {
  switch (layoutSt) {
    case LIST_LAYOUT.H1:
      return LIST_SHIFT_1H;
    case LIST_LAYOUT.C13:
      return LIST_SHIFT_13C;
    case LIST_LAYOUT.F19:
      return LIST_SHIFT_19F;
    case LIST_LAYOUT.P31:
      return LIST_SHIFT_31P;
    case LIST_LAYOUT.N15:
      return LIST_SHIFT_15N;
    case LIST_LAYOUT.Si29:
      return LIST_SHIFT_29Si;
    default:
      return [];
  }
};

// src/helpers/shift.ts
var shiftNone = LIST_SHIFT_1H[0];
var defaultEmptyShift = {
  ref: shiftNone,
  peak: false,
  enable: true
};
var listEntryAtIndex = (list, index, fallback) => Array.isArray(list) && list[index] !== void 0 ? list[index] : fallback;
var shiftEntryAtIndex = (shiftSt, atIndex = 0) => listEntryAtIndex(_optionalChain([shiftSt, 'optionalAccess', _35 => _35.shifts]), atIndex, defaultEmptyShift);
var FromManualToOffset = (ref, peak) => {
  if (!peak || !ref || ref.name === shiftNone.name) return 0;
  const offset = peak.x - ref.value;
  return offset || 0;
};
var CalcResidualX = (origRef, origApex, nextApex) => {
  if (!nextApex) return 0;
  if (!origRef || typeof origRef === "string" || origRef.name === shiftNone.name) return 0;
  const origApexX = origApex && typeof origApex === "object" ? origApex.x : 0;
  const origShift = origApexX === 0 ? 0 : origRef.value;
  const resX = origShift - origApexX;
  return resX;
};
var VirtalPts = (pts, resX) => pts.map(
  (pt) => Object.assign(
    {
      x: pt.x + resX,
      y: pt.y
    }
  )
);
var RealPts = (pts, resX) => pts.map(
  (pt) => Object.assign(
    {
      x: pt.x - resX,
      y: pt.y
    }
  )
);
var shiftOffsetAtIndex = (shiftSt, atIndex = 0) => {
  const { ref, peak } = shiftEntryAtIndex(shiftSt, atIndex);
  return FromManualToOffset(ref, peak);
};

// src/reducers/reducer_shift.ts
var shiftNone2 = LIST_SHIFT_1H[0];
var normalizeShiftName = (input) => (input || "").toString().normalize("NFKD").replace(/[^a-z0-9]+/gi, "").toLowerCase();
var initialState6 = {
  selectedIdx: 0,
  shifts: [
    {
      ref: shiftNone2,
      peak: false,
      enable: true
    }
  ]
};
var resetRef = (payload) => {
  const { shift, layout } = payload;
  if (!shift || !shift.solventName || !shift.solventValue) return shiftNone2;
  const name = shift.solventName;
  const normalizedName = normalizeShiftName(name);
  let target = false;
  const listShift = getListShift(layout);
  listShift.forEach((l) => {
    if (normalizeShiftName(l.name) === normalizedName) {
      target = l;
    }
  });
  return target || shiftNone2;
};
var resetEnable = (payload) => {
  const { typ } = payload.operation;
  switch (typ) {
    case "NMR":
      return true;
    default:
      return false;
  }
};
var resetShift = (state, action) => {
  const { payload } = action;
  const { curvesInfo } = payload;
  const { isMultiCurve, curveIdx, numberOfCurve } = curvesInfo;
  const shifts = [...state.shifts];
  let selectedShift = shifts[curveIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  if (isMultiCurve) {
    for (let idx = 0; idx < numberOfCurve; idx += 1) {
      const checkShift = shifts[idx];
      if (!checkShift) {
        shifts[idx] = defaultEmptyShift;
      }
    }
  }
  const newShift = Object.assign(
    {},
    defaultEmptyShift,
    {
      ref: resetRef(payload),
      enable: resetEnable(payload)
    }
  );
  shifts[curveIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};
var updateShift = (state, action) => {
  const { selectedIdx, shifts } = state;
  let selectedShift = shifts[selectedIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      ref: false,
      enable: selectedShift.enable
    }
  );
  shifts[selectedIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx });
};
var setRef = (state, action) => {
  const { payload } = action;
  const { dataToSet, curveIdx } = payload;
  const { shifts } = state;
  let selectedShift = shifts[curveIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      ref: dataToSet,
      enable: true
    }
  );
  shifts[curveIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};
var setPeak = (state, action) => {
  const { payload } = action;
  const { dataToSet, curveIdx } = payload;
  const { shifts } = state;
  let selectedShift = shifts[curveIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  const resX = CalcResidualX(
    selectedShift.ref,
    selectedShift.peak,
    dataToSet
  );
  const trueApex = RealPts([dataToSet], resX)[0];
  const isSamePt = selectedShift.peak.x === trueApex.x;
  const truePeak = trueApex && trueApex.x && !isSamePt ? trueApex : false;
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: truePeak,
      enable: true
    }
  );
  shifts[curveIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};
var removePeak = (state, action) => {
  const { selectedIdx, shifts } = state;
  let selectedShift = shifts[selectedIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: false,
      enable: true
    }
  );
  shifts[selectedIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx });
};
var addNegative = (state, action) => {
  const { payload } = action;
  const { dataToAdd, curveIdx } = payload;
  const { shifts } = state;
  let selectedShift = shifts[curveIdx];
  if (selectedShift === false || selectedShift === void 0) {
    selectedShift = defaultEmptyShift;
  }
  const rmApex = selectedShift.peak.x === dataToAdd.x;
  if (!rmApex) {
    return state;
  }
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: false,
      enable: true
    }
  );
  shifts[curveIdx] = newShift;
  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};
var shiftReducer = (state = initialState6, action) => {
  switch (action.type) {
    case SHIFT.SET_REF:
      return setRef(state, action);
    case SHIFT.SET_PEAK: {
      return setPeak(state, action);
    }
    case SHIFT.RM_PEAK:
      return removePeak(state, action);
    case EDITPEAK.ADD_NEGATIVE: {
      return addNegative(state, action);
    }
    case LAYOUT.UPDATE:
      return updateShift(initialState6, action);
    case MANAGER.RESETSHIFT:
      return resetShift(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    default:
      return state;
  }
};
var reducer_shift_default = shiftReducer;

// src/reducers/reducer_scan.ts
var initialState7 = {
  target: false,
  count: 1,
  isAuto: true
};
var setTarget = (state, payload) => Object.assign(
  {},
  state,
  { target: payload }
);
var resetAll2 = (state, payload) => {
  const { scanCount, scanEditTarget } = payload;
  return Object.assign(
    {},
    state,
    {
      target: false,
      count: parseInt(scanCount, 10),
      isAuto: !scanEditTarget
    }
  );
};
var toggleIsAuto = (state) => Object.assign(
  {},
  state,
  {
    isAuto: !state.isAuto,
    target: false
  }
);
var scanReducer = (state = initialState7, action) => {
  switch (action.type) {
    case SCAN.SET_TARGET:
    case SCAN.RESET_TARGET:
      return setTarget(state, action.payload);
    case SCAN.TOGGLE_ISAUTO:
      return toggleIsAuto(state);
    case MANAGER.RESET_INIT_MS:
      return resetAll2(state, action.payload);
    default:
      return state;
  }
};
var reducer_scan_default = scanReducer;

// src/reducers/reducer_forecast.ts
var initialState8 = {
  predictions: {
    outline: {},
    output: { result: [] }
  },
  // Predictions a host tagged with the curve they belong to (`predictions.curveIdx`),
  // keyed by that index. Empty for hosts that do not tag them.
  predictionsByCurve: {}
};
var isTaggedCurve = (state, curveIdx) => Number.isInteger(curveIdx) && Object.prototype.hasOwnProperty.call(state.predictionsByCurve || {}, curveIdx);
var updateStatus = (state, action, updateResl) => {
  const { predictions, curveIdx } = action.payload;
  const tagged = isTaggedCurve(state, curveIdx);
  const target = tagged ? state.predictionsByCurve[curveIdx] : state.predictions;
  const { outline, output } = target;
  const nextPredictions = {
    outline,
    output: {
      result: [updateResl(output.result[0], predictions)]
    }
  };
  if (!tagged) return Object.assign({}, state, { predictions: nextPredictions });
  return Object.assign({}, state, {
    predictionsByCurve: Object.assign(
      {},
      state.predictionsByCurve,
      { [curveIdx]: nextPredictions }
    )
  });
};
var initStatus = (state, payload) => {
  const { predictions } = payload;
  const curveIdx = predictions && predictions.curveIdx;
  const predictionsByCurve = Number.isInteger(curveIdx) ? Object.assign({}, state.predictionsByCurve, { [curveIdx]: predictions }) : state.predictionsByCurve || {};
  return Object.assign({}, payload, { predictionsByCurve });
};
var updateIrResl = (stResl, plPred) => {
  const { sma, identity, value } = plPred;
  const { svgs } = stResl;
  const prevFgs = stResl.fgs;
  const nextVal = { [`status${identity}`]: value };
  const nextFgs = prevFgs.map((fg) => {
    if (fg.sma === sma) {
      return Object.assign({}, fg, nextVal);
    }
    return fg;
  });
  const nextResult = { type: "ir", fgs: nextFgs, svgs };
  return nextResult;
};
var updateIrStatus = (state, action) => updateStatus(state, action, updateIrResl);
var updateNmrResl = (stResl, plPred) => {
  const {
    idx,
    atom,
    identity,
    value
  } = plPred;
  const preResult = stResl;
  const nextShifts = preResult.shifts.map((s, index) => {
    if (s.atom === atom && index === idx) {
      return Object.assign({}, s, { [`status${identity}`]: value });
    }
    return s;
  });
  const nextResult = Object.assign(
    {},
    preResult,
    { shifts: nextShifts }
  );
  return nextResult;
};
var updateNmrStatus = (state, action) => updateStatus(state, action, updateNmrResl);
var forecastReducer = (state = initialState8, action) => {
  switch (action.type) {
    case FORECAST.INIT_STATUS:
      if (!action.payload) return state;
      return initStatus(state, action.payload);
    case FORECAST.SET_IR_STATUS:
      return updateIrStatus(state, action);
    case FORECAST.SET_NMR_STATUS:
      return updateNmrStatus(state, action);
    case FORECAST.CLEAR_STATUS:
    case MANAGER.RESETALL:
      return initialState8;
    default:
      return state;
  }
};
var reducer_forecast_default = forecastReducer;

// src/constants/list_ui.ts
var LIST_UI_VIEWER_TYPE = {
  SPECTRUM: "spectrum",
  ANALYSIS: "analysis"
};
var LIST_UI_SWEEP_TYPE = {
  ZOOMIN: "zoom in",
  ZOOMRESET: "zoom reset",
  INTEGRATION_ADD: "integration add",
  INTEGRATION_RM: "integration remove",
  INTEGRATION_REF: "integration reference",
  INTEGRATION_SET_REF: "integration set ref",
  INTEGRATION_SPLIT: "integration split",
  INTEGRATION_VISUAL_SPLIT: "integration visual split",
  MULTIPLICITY_SWEEP_ADD: "multiplicity sweep add",
  MULTIPLICITY_ONE_CLICK: "multiplicity one click",
  MULTIPLICITY_ONE_RM: "multiplicity one remove",
  MULTIPLICITY_PEAK_ADD: "multiplicity peak add",
  MULTIPLICITY_PEAK_RM: "multiplicity peak remove",
  MULTIPLICITY_ALL_CLEAR: "multiplicity all clear",
  PEAK_ADD: "peak add",
  PEAK_DELETE: "peak delete",
  ANCHOR_SHIFT: "anchor shift",
  CYCLIC_VOLTA_ADD_MAX_PEAK: "cyclic voltammetry add max peak",
  CYCLIC_VOLTA_RM_MAX_PEAK: "cyclic voltammetry remove max peak",
  CYCLIC_VOLTA_ADD_MIN_PEAK: "cyclic voltammetry add min peak",
  CYCLIC_VOLTA_RM_MIN_PEAK: "cyclic voltammetry remove min peak",
  CYCLIC_VOLTA_ADD_PECKER: "cyclic voltammetry add pecker",
  CYCLIC_VOLTA_RM_PECKER: "cyclic voltammetry remove pecker",
  CYCLIC_VOLTA_SET_REF: "cyclic voltammetry set ref",
  PEAK_GROUP_SELECT: "peak group select"
};
var LIST_NON_BRUSH_TYPES = [
  LIST_UI_SWEEP_TYPE.PEAK_ADD,
  LIST_UI_SWEEP_TYPE.PEAK_DELETE,
  LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT,
  LIST_UI_SWEEP_TYPE.INTEGRATION_RM,
  LIST_UI_SWEEP_TYPE.INTEGRATION_SET_REF,
  LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
  LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
  LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD,
  LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM,
  LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_CLICK,
  LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER,
  LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
  LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT
];

// src/reducers/reducer_ui.ts
var initialState9 = {
  viewer: LIST_UI_VIEWER_TYPE.SPECTRUM,
  sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN,
  sweepExtent: { xExtent: false, yExtent: false },
  jcampIdx: 0,
  subViewerAt: { x: null, y: null },
  zoom: {
    graphIndex: 0,
    sweepExtent: [
      { xExtent: false, yExtent: false },
      { xExtent: false, yExtent: false },
      { xExtent: false, yExtent: false }
    ],
    sweepTypes: [
      LIST_UI_SWEEP_TYPE.ZOOMIN,
      LIST_UI_SWEEP_TYPE.ZOOMRESET,
      LIST_UI_SWEEP_TYPE.ZOOMRESET
    ]
  }
};
var updateSweepType = (state, action) => {
  const { payload } = action;
  const { graphIndex, sweepType } = payload;
  if (!sweepType) {
    return Object.assign({}, state, {
      sweepType: action.payload,
      jcampIdx: action.jcampIdx,
      zoom: {
        ...state.zoom,
        sweepTypes: [
          LIST_UI_SWEEP_TYPE.ZOOMRESET,
          LIST_UI_SWEEP_TYPE.ZOOMRESET,
          LIST_UI_SWEEP_TYPE.ZOOMRESET
        ]
      }
    });
  }
  const { zoom } = state;
  let newSweepTypes = zoom.sweepTypes.slice();
  if (sweepType === LIST_UI_SWEEP_TYPE.ZOOMIN) {
    newSweepTypes = newSweepTypes.map((val, idx) => idx === graphIndex ? LIST_UI_SWEEP_TYPE.ZOOMIN : LIST_UI_SWEEP_TYPE.ZOOMRESET);
  } else {
    newSweepTypes = newSweepTypes.map(() => LIST_UI_SWEEP_TYPE.ZOOMRESET);
    if (graphIndex !== void 0) {
      newSweepTypes[graphIndex] = sweepType;
    }
  }
  const newZoom = Object.assign({}, zoom, {
    sweepTypes: newSweepTypes,
    graphIndex
  });
  return Object.assign({}, state, {
    zoom: newZoom,
    sweepType
  });
};
var updateZoom = (state, action) => {
  const { payload } = action;
  const {
    graphIndex,
    zoomValue,
    lcmsSyncX,
    keepGraphIndex
  } = payload;
  if (!zoomValue) {
    return Object.assign({}, state, {
      sweepExtent: payload
    });
  }
  const { zoom } = state;
  const sweepExtent = Array.isArray(zoom.sweepExtent) ? [...zoom.sweepExtent] : [];
  const selectedGraph = sweepExtent[graphIndex];
  const newSweepExtent = Object.assign({}, selectedGraph, zoomValue);
  sweepExtent[graphIndex] = newSweepExtent;
  if (lcmsSyncX != null && zoomValue && zoomValue.xExtent) {
    const otherIdx = lcmsSyncX;
    const otherGraph = sweepExtent[otherIdx] || {};
    sweepExtent[otherIdx] = Object.assign({}, otherGraph, {
      xExtent: zoomValue.xExtent,
      yExtent: false
    });
  }
  const newZoom = Object.assign({}, zoom, {
    sweepExtent,
    graphIndex: keepGraphIndex ? zoom.graphIndex : graphIndex
  });
  return Object.assign({}, state, {
    zoom: newZoom
  });
};
var resetZoom = (state, action) => {
  const { payload } = action;
  const { graphIndex } = payload || {};
  if (graphIndex === void 0) {
    return Object.assign({}, state, {
      sweepExtent: { xExtent: false, yExtent: false }
    });
  }
  const { zoom } = state;
  const sweepExtent = Array.isArray(zoom.sweepExtent) ? [...zoom.sweepExtent] : [];
  const indicesToReset = graphIndex === 0 || graphIndex === 1 ? [0, 1] : [graphIndex];
  indicesToReset.forEach((idx) => {
    const selectedGraph = sweepExtent[idx] || {};
    sweepExtent[idx] = Object.assign({}, selectedGraph, {
      xExtent: false,
      yExtent: false
    });
  });
  return Object.assign({}, state, {
    zoom: {
      sweepExtent,
      graphIndex,
      sweepTypes: [
        LIST_UI_SWEEP_TYPE.ZOOMRESET,
        LIST_UI_SWEEP_TYPE.ZOOMRESET,
        LIST_UI_SWEEP_TYPE.ZOOMRESET
      ]
    },
    sweepType: LIST_UI_SWEEP_TYPE.ZOOMRESET
  });
};
var uiReducer = (state = initialState9, action) => {
  switch (action.type) {
    case UI.VIEWER.SET_TYPE:
      return Object.assign({}, state, {
        viewer: action.payload
      });
    case UI.SWEEP.SET_TYPE:
      if (action.payload.sweepType === LIST_UI_SWEEP_TYPE.ZOOMRESET || action.payload === LIST_UI_SWEEP_TYPE.ZOOMRESET) {
        return resetZoom(state, action);
      }
      return updateSweepType(state, action);
    case UI.SWEEP.SELECT_ZOOMIN: {
      return updateZoom(state, action);
    }
    case UI.SUB_VIEWER.DISPLAY_VIEWER_AT:
      return Object.assign({}, state, {
        subViewerAt: action.payload
      });
    case MANAGER.RESETALL:
      return initialState9;
    default:
      return state;
  }
};
var reducer_ui_default = uiReducer;

// src/reducers/reducer_submit.ts
var initialState10 = {
  isAscend: false,
  isIntensity: true,
  decimal: 2,
  operation: { name: "empty" }
};
var updateOperation = (action) => ({ operation: action.payload || initialState10.operation });
var submitReducer = (state = initialState10, action) => {
  switch (action.type) {
    case SUBMIT.TOGGLE_IS_ASCEND:
      return Object.assign({}, state, { isAscend: !state.isAscend });
    case SUBMIT.TOGGLE_IS_INTENSITY:
      return Object.assign({}, state, { isIntensity: !state.isIntensity });
    case SUBMIT.UPDATE_OPERATION:
      return Object.assign({}, state, updateOperation(action));
    case SUBMIT.UPDATE_DECIMAL:
      return Object.assign({}, state, { decimal: action.payload.target.value });
    case LAYOUT.UPDATE: {
      const decimal = format_default.spectraDigit(action.payload);
      return Object.assign({}, state, { decimal });
    }
    case MANAGER.RESETALL: {
      const layout = format_default.resetAllLayout(action.payload);
      const decimal = layout ? format_default.spectraDigit(layout) : state.decimal;
      return Object.assign({}, state, { decimal, isIntensity: true, isAscend: false });
    }
    default:
      return state;
  }
};
var reducer_submit_default = submitReducer;

// src/reducers/reducer_integration.ts


// src/helpers/integration.ts
var getArea2 = (xL, xU, data) => {
  if (!Array.isArray(data) || data.length === 0) return NaN;
  let [iL, iU] = [data.length - 1, 0];
  for (let i = 0; i < data.length; i += 1) {
    const pt = data[i];
    if (xL <= pt.x && pt.x <= xU) {
      if (iL > i) {
        iL = i;
      }
      if (i > iU) {
        iU = i;
      }
    }
  }
  return Math.abs(data[iU].k - data[iL].k);
};
var getIntegrationPoints = (xL, xU, data) => {
  if (!Array.isArray(data)) return [];
  return data.filter((d) => d && Number.isFinite(d.x) && Number.isFinite(d.y) && d.x > xL && d.x < xU);
};
var getLinearBaseline = (points) => {
  if (!points || !points[0]) return () => 0;
  const point1 = points[0];
  const point2 = points[points.length - 1];
  const slope = calcSlope(point1.x, point1.y, point2.x, point2.y);
  return (point) => point1.y + slope * (point.x - point1.x);
};
var getAbsoluteAreaWithBaseline = (xL, xU, data, baselineY) => {
  const ps = getIntegrationPoints(xL, xU, data);
  if (ps.length < 2 || typeof baselineY !== "function") return 0;
  let area3 = 0;
  for (let i = 1; i < ps.length; i += 1) {
    const pt = ps[i];
    const baselineValue = baselineY(pt);
    if (Number.isFinite(baselineValue)) {
      area3 += Math.abs(pt.y - baselineValue);
    }
  }
  return area3;
};
var getAbsoluteArea = (xL, xU, data) => {
  const points = getIntegrationPoints(xL, xU, data);
  const baselineY = getLinearBaseline(points);
  return getAbsoluteAreaWithBaseline(xL, xU, data, baselineY);
};
var calcArea = (d, refArea, refFactor, ignoreRef = false) => {
  if (ignoreRef) {
    const { absoluteArea } = d;
    return !absoluteArea ? 0 : absoluteArea.toFixed(2);
  }
  return (d.area * refFactor / refArea).toFixed(2);
};
var splitAreaProportionally = (totalArea, leftRaw, rightRaw) => {
  const safeTotal = Number.isFinite(totalArea) ? totalArea : 0;
  if (safeTotal === 0) return { left: 0, right: 0 };
  const safeLeft = Number.isFinite(leftRaw) ? Math.max(leftRaw, 0) : 0;
  const safeRight = Number.isFinite(rightRaw) ? Math.max(rightRaw, 0) : 0;
  const rawSum = safeLeft + safeRight;
  if (rawSum <= 0) {
    const half = safeTotal / 2;
    return { left: half, right: half };
  }
  const ratio = safeTotal / rawSum;
  return { left: safeLeft * ratio, right: safeRight * ratio };
};
var visualSplitGroupCounter = 0;
var generateVisualSplitGroupId = () => {
  visualSplitGroupCounter += 1;
  const seed = typeof Date !== "undefined" && Date.now ? Date.now().toString(36) : Math.random().toString(36).slice(2);
  return `vsg-${seed}-${visualSplitGroupCounter}`;
};
var getVisualSplitGroups = (stack = []) => {
  if (!Array.isArray(stack) || stack.length === 0) return [];
  const groups = [];
  let current = null;
  stack.forEach((item) => {
    const groupId = item && item.visualSplitGroupId;
    if (groupId && current && current.groupId === groupId) {
      current.items.push(item);
      current.xL = Math.min(current.xL, item.xL);
      current.xU = Math.max(current.xU, item.xU);
    } else {
      current = {
        groupId: groupId || null,
        items: [item],
        xL: item.xL,
        xU: item.xU,
        isMerged: false
      };
      groups.push(current);
    }
  });
  groups.forEach((group) => {
    group.isMerged = !!group.groupId && group.items.length > 1;
  });
  return groups;
};
var getVisualSplitGroupBoundaries = (group) => {
  if (!group || !group.isMerged) return [];
  const sortedItems = [...group.items].sort((a, b) => a.xL - b.xL);
  const boundaries = [];
  for (let i = 0; i < sortedItems.length - 1; i += 1) {
    const current = sortedItems[i];
    const next = sortedItems[i + 1];
    const boundary = (current.xU + next.xL) / 2;
    if (Number.isFinite(boundary)) boundaries.push(boundary);
  }
  return boundaries;
};

// src/reducers/reducer_integration.ts
var initialState11 = {
  selectedIdx: 0,
  integrations: [
    {
      stack: [],
      refArea: 1,
      refFactor: 1,
      shift: 0,
      edited: false
    }
  ]
};
var defaultEmptyIntegration = {
  stack: [],
  refArea: 1,
  refFactor: 1,
  shift: 0,
  edited: false
};
var addToStack = (state, action) => {
  const { newData, curveIdx } = action.payload;
  const { integrations } = state;
  let selectedIntegration = integrations[curveIdx];
  if (!selectedIntegration) {
    selectedIntegration = defaultEmptyIntegration;
  }
  const { stack, refArea, shift } = selectedIntegration;
  const { xExtent, data } = newData;
  const { xL, xU } = xExtent;
  if (!Number.isFinite(xL) || !Number.isFinite(xU) || xU - xL === 0) {
    return state;
  }
  const area3 = getArea2(xL, xU, data);
  const defaultRefArea = stack.length === 0 ? area3 : refArea;
  const absoluteArea = getAbsoluteArea(xL, xU, data);
  const newStack = [
    ...stack,
    {
      xL: xL + shift,
      xU: xU + shift,
      area: area3,
      absoluteArea
    }
  ];
  const newIntegration = Object.assign(
    {},
    selectedIntegration,
    { stack: newStack, refArea: defaultRefArea }
  );
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var dropOrphanVisualSplitGroupIds = (stack) => {
  const groupCounts = stack.reduce((acc, item) => {
    const groupId = item && item.visualSplitGroupId;
    if (groupId) acc[groupId] = (acc[groupId] || 0) + 1;
    return acc;
  }, {});
  return stack.map((item) => {
    const groupId = item && item.visualSplitGroupId;
    if (!groupId || groupCounts[groupId] > 1) return item;
    const rest = { ...item };
    delete rest.visualSplitGroupId;
    return rest;
  });
};
var rmFromStack = (state, action) => {
  const { dataToRemove, curveIdx } = action.payload;
  const { xL, xU, xExtent } = dataToRemove;
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  const { stack } = selectedIntegration;
  let [txL, txU] = [0, 0];
  if (Number.isFinite(xL) && Number.isFinite(xU)) {
    [txL, txU] = [xL, xU];
  } else if (xExtent) {
    [txL, txU] = [xExtent.xL, xExtent.xU];
  } else {
    return state;
  }
  const filteredStack = stack.filter((k) => k.xL !== txL && k.xU !== txU);
  const newStack = dropOrphanVisualSplitGroupIds(filteredStack);
  const newIntegration = Object.assign({}, selectedIntegration, { stack: newStack });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var hasEnoughDataResolution = (xL, xU, data) => {
  const [lower, upper] = [xL, xU].sort((a, b) => a - b);
  const points = data.filter((pt) => pt && Number.isFinite(pt.x) && pt.x >= lower && pt.x <= upper);
  if (points.length < 2) return false;
  return points.some((pt) => pt.x !== points[0].x);
};
var computeProportionalSplitAreas = (xL, splitX, xU, data, original) => {
  const areaParts = splitAreaProportionally(
    original.area,
    getArea2(xL, splitX, data),
    getArea2(splitX, xU, data)
  );
  const absParts = splitAreaProportionally(
    original.absoluteArea,
    getAbsoluteArea(xL, splitX, data),
    getAbsoluteArea(splitX, xU, data)
  );
  return {
    leftArea: areaParts.left,
    rightArea: areaParts.right,
    leftAbs: absParts.left,
    rightAbs: absParts.right
  };
};
var buildSplitStackItem = (xL, xU, shift, area3, absoluteArea) => {
  const [lower, upper] = [xL, xU].sort((a, b) => a - b);
  return {
    xL: lower + shift,
    xU: upper + shift,
    area: area3,
    absoluteArea
  };
};
var getVisualSplitTolerance = (xL, xU) => Math.max(Math.abs(xU - xL) * 1e-6, Number.EPSILON);
var findTargetIntegrationIndex = (stack, target) => stack.findIndex((item) => item.xL === target.xL && item.xU === target.xU);
var buildVisualSplitItem = (xL, xU, shift, area3, absoluteArea, groupId = null) => {
  const [lower, upper] = [xL, xU].sort((a, b) => a - b);
  const item = {
    xL: lower + shift,
    xU: upper + shift,
    area: area3,
    absoluteArea
  };
  if (groupId) item.visualSplitGroupId = groupId;
  return item;
};
var isVisuallySplit = (stack, item) => {
  if (!item || !item.visualSplitGroupId) return false;
  return stack.some((other) => other !== item && other.visualSplitGroupId === item.visualSplitGroupId);
};
var buildRawSplitPart = (xL, xU, shift, data) => buildSplitStackItem(
  xL,
  xU,
  shift,
  getArea2(xL, xU, data),
  getAbsoluteArea(xL, xU, data)
);
var findVisualSplitNeighborhood = (stack, original, shift, xL, xU) => {
  const groupId = original && original.visualSplitGroupId;
  if (!groupId) return { hasLeft: false, hasRight: false };
  const tolerance = getVisualSplitTolerance(xL, xU);
  const isGroupSibling = (item) => item !== original && item.visualSplitGroupId === groupId;
  return {
    hasLeft: stack.some((item) => isGroupSibling(item) && Math.abs(item.xU - shift - xL) <= tolerance),
    hasRight: stack.some((item) => isGroupSibling(item) && Math.abs(item.xL - shift - xU) <= tolerance)
  };
};
var buildSplitParts = (original, xL, splitX, xU, shift, data, stack) => {
  if (!original.visualSplitGroupId) {
    return [
      buildRawSplitPart(xL, splitX, shift, data),
      buildRawSplitPart(splitX, xU, shift, data)
    ];
  }
  const { hasLeft, hasRight } = findVisualSplitNeighborhood(stack, original, shift, xL, xU);
  if (!hasLeft && !hasRight) {
    return [
      buildRawSplitPart(xL, splitX, shift, data),
      buildRawSplitPart(splitX, xU, shift, data)
    ];
  }
  const groupId = original.visualSplitGroupId;
  const {
    leftArea,
    rightArea,
    leftAbs,
    rightAbs
  } = computeProportionalSplitAreas(xL, splitX, xU, data, original);
  const leftStaysInGroup = hasLeft;
  const rightStaysInGroup = hasRight;
  const leftPart = leftStaysInGroup ? buildVisualSplitItem(xL, splitX, shift, leftArea, leftAbs, groupId) : buildSplitStackItem(xL, splitX, shift, leftArea, leftAbs);
  const rightPart = rightStaysInGroup ? buildVisualSplitItem(splitX, xU, shift, rightArea, rightAbs, groupId) : buildSplitStackItem(splitX, xU, shift, rightArea, rightAbs);
  return [leftPart, rightPart];
};
var splitStack = (state, action) => {
  const {
    curveIdx,
    target,
    splitX,
    data
  } = action.payload;
  if (!Number.isFinite(curveIdx) || !target || !Array.isArray(data)) {
    return state;
  }
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  if (!selectedIntegration) {
    return state;
  }
  const { stack, shift } = selectedIntegration;
  const targetIndex = findTargetIntegrationIndex(stack, target);
  if (targetIndex < 0 || !Number.isFinite(splitX)) {
    return state;
  }
  const original = stack[targetIndex];
  const [xL, xU] = [original.xL - shift, original.xU - shift].sort((a, b) => a - b);
  if (!Number.isFinite(xL) || !Number.isFinite(xU) || splitX <= xL || splitX >= xU) {
    return state;
  }
  if (!hasEnoughDataResolution(xL, splitX, data) || !hasEnoughDataResolution(splitX, xU, data)) {
    return state;
  }
  const splitParts = buildSplitParts(original, xL, splitX, xU, shift, data, stack);
  const [leftIntegration, rightIntegration] = splitParts;
  const newStack = dropOrphanVisualSplitGroupIds([
    ...stack.slice(0, targetIndex),
    leftIntegration,
    rightIntegration,
    ...stack.slice(targetIndex + 1)
  ]);
  const newIntegration = Object.assign({}, selectedIntegration, { stack: newStack });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var addVisualSplitLine = (state, action) => {
  const {
    curveIdx,
    target,
    splitX,
    data
  } = action.payload;
  if (!Number.isFinite(curveIdx) || !target || !Number.isFinite(splitX) || !Array.isArray(data)) {
    return state;
  }
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  if (!selectedIntegration) {
    return state;
  }
  const { stack, shift } = selectedIntegration;
  const targetIndex = findTargetIntegrationIndex(stack, target);
  if (targetIndex < 0) return state;
  const original = stack[targetIndex];
  if (original.visualSplitGroupId || isVisuallySplit(stack, original)) {
    return state;
  }
  const [xL, xU] = [original.xL - shift, original.xU - shift].sort((a, b) => a - b);
  const tolerance = getVisualSplitTolerance(xL, xU);
  if (splitX <= xL + tolerance || splitX >= xU - tolerance) {
    return state;
  }
  if (!hasEnoughDataResolution(xL, splitX, data) || !hasEnoughDataResolution(splitX, xU, data)) {
    return state;
  }
  const groupId = generateVisualSplitGroupId();
  const {
    leftArea,
    rightArea,
    leftAbs,
    rightAbs
  } = computeProportionalSplitAreas(xL, splitX, xU, data, original);
  const leftItem = buildVisualSplitItem(xL, splitX, shift, leftArea, leftAbs, groupId);
  const rightItem = buildVisualSplitItem(splitX, xU, shift, rightArea, rightAbs, groupId);
  if (leftItem.xL >= leftItem.xU || rightItem.xL >= rightItem.xU || leftItem.xU !== rightItem.xL) {
    return state;
  }
  const newStack = [
    ...stack.slice(0, targetIndex),
    leftItem,
    rightItem,
    ...stack.slice(targetIndex + 1)
  ];
  const newIntegration = Object.assign({}, selectedIntegration, { stack: newStack });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var removeVisualSplitLine = (state, action) => {
  const {
    curveIdx,
    splitX,
    data
  } = action.payload;
  if (!Number.isFinite(curveIdx) || !Number.isFinite(splitX) || !Array.isArray(data)) {
    return state;
  }
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  if (!selectedIntegration) {
    return state;
  }
  const { stack, shift } = selectedIntegration;
  if (!Array.isArray(stack) || stack.length < 2) return state;
  const tolerance = getVisualSplitTolerance(
    Math.min(...stack.map((s) => s.xL - shift)),
    Math.max(...stack.map((s) => s.xU - shift))
  );
  let mergeStartIdx = -1;
  for (let i = 0; i < stack.length - 1; i += 1) {
    const left = stack[i];
    const right = stack[i + 1];
    const gapTolerance = Math.max(tolerance, Math.abs(left.xU - right.xL));
    if (left.visualSplitGroupId && left.visualSplitGroupId === right.visualSplitGroupId && Math.abs(left.xU - shift - splitX) <= gapTolerance && Math.abs(right.xL - shift - splitX) <= gapTolerance) {
      mergeStartIdx = i;
      break;
    }
  }
  if (mergeStartIdx < 0) return state;
  const leftItem = stack[mergeStartIdx];
  const rightItem = stack[mergeStartIdx + 1];
  const groupId = leftItem.visualSplitGroupId;
  const mergedXL = Math.min(leftItem.xL, rightItem.xL) - shift;
  const mergedXU = Math.max(leftItem.xU, rightItem.xU) - shift;
  const remainingInGroup = stack.filter((item, idx) => idx !== mergeStartIdx && idx !== mergeStartIdx + 1 && item.visualSplitGroupId === groupId);
  const keepGroupId = remainingInGroup.length > 0;
  const mergedItem = buildVisualSplitItem(
    mergedXL,
    mergedXU,
    shift,
    (leftItem.area || 0) + (rightItem.area || 0),
    (leftItem.absoluteArea || 0) + (rightItem.absoluteArea || 0),
    keepGroupId ? groupId : null
  );
  const newStack = [
    ...stack.slice(0, mergeStartIdx),
    mergedItem,
    ...stack.slice(mergeStartIdx + 2)
  ];
  const newIntegration = Object.assign({}, selectedIntegration, { stack: newStack });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var setRef2 = (state, action) => {
  const { refData, curveIdx } = action.payload;
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  const { stack } = selectedIntegration;
  const { xL, xU } = refData;
  const ref = stack.filter((k) => k.xL === xL && k.xU === xU)[0];
  if (!ref) {
    return state;
  }
  const refArea = ref.area;
  const newIntegration = Object.assign({}, selectedIntegration, { refArea });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var setFkr = (state, action) => {
  const { payload } = action;
  const { curveIdx, factor } = payload;
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  const val = parseFloat(factor);
  const refFactor = val < 0.01 ? 0.01 : val;
  const newIntegration = Object.assign({}, selectedIntegration, { refFactor });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration });
};
var setShift = (state, action) => {
  const { integrations } = state;
  const { prevOffset, curveIdx } = action.payload;
  const targetIdx = Number.isFinite(curveIdx) ? curveIdx : state.selectedIdx;
  let selectedIntegration = integrations[targetIdx];
  if (selectedIntegration === false || selectedIntegration === void 0) {
    selectedIntegration = defaultEmptyIntegration;
  }
  const newIntegration = Object.assign({}, selectedIntegration, { shift: prevOffset });
  const newArrIntegration = [...integrations];
  newArrIntegration[targetIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: targetIdx });
};
var resetAll3 = (state, action) => {
  const newState = action.payload;
  return Object.assign({}, state, newState);
};
var clearAll = (state, action) => {
  const { payload } = action;
  const { curveIdx } = payload;
  const { integrations } = state;
  const newIntegration = Object.assign({}, defaultEmptyIntegration, { edited: true });
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration, selectedIdx: curveIdx });
};
var rmMultipletIntegrations = (state, action) => {
  const { curveIdx, xExtents } = action.payload || {};
  if (!Array.isArray(xExtents) || xExtents.length === 0) return state;
  const { integrations } = state;
  const selectedIntegration = integrations[curveIdx];
  if (!selectedIntegration || !Array.isArray(selectedIntegration.stack)) return state;
  const { stack } = selectedIntegration;
  const filteredStack = stack.filter((k) => xExtents.every((e) => k.xL !== e.xL && k.xU !== e.xU));
  if (filteredStack.length === stack.length) return state;
  const newIntegration = Object.assign(
    {},
    selectedIntegration,
    { stack: dropOrphanVisualSplitGroupIds(filteredStack), edited: true }
  );
  const newArrIntegration = [...integrations];
  newArrIntegration[curveIdx] = newIntegration;
  return Object.assign({}, state, { integrations: newArrIntegration });
};
var integrationReducer = (state = initialState11, action) => {
  switch (action.type) {
    case UI.SWEEP.SELECT_INTEGRATION:
      return addToStack(state, action);
    case INTEGRATION.RM_ONE:
      return rmFromStack(state, action);
    case INTEGRATION.SPLIT:
      return splitStack(state, action);
    case INTEGRATION.ADD_VISUAL_SPLIT:
      return addVisualSplitLine(state, action);
    case INTEGRATION.RM_VISUAL_SPLIT:
      return removeVisualSplitLine(state, action);
    case INTEGRATION.SET_REF:
      return setRef2(state, action);
    case INTEGRATION.SET_FKR:
      return setFkr(state, action);
    case INTEGRATION.RESET_ALL_RDC:
      return resetAll3(state, action);
    case INTEGRATION.CLEAR_ALL:
      return clearAll(state, action);
    case MULTIPLICITY.CLEAR_ALL:
      return rmMultipletIntegrations(state, action);
    case EDITPEAK.SHIFT:
      return setShift(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    case MANAGER.RESETALL:
      return state;
    default:
      return undoRedoActions.indexOf(action.type) >= 0 ? Object.assign({}, state) : state;
  }
};
var undoableIntegrationReducer = _reduxundo2.default.call(void 0, 
  integrationReducer,
  undoRedoConfig
);
var reducer_integration_default = undoableIntegrationReducer;

// src/reducers/reducer_multiplicity.ts

var initialState12 = {
  selectedIdx: 0,
  multiplicities: [
    {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false
    }
  ]
};
var defaultEmptyMultiplicity = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false
};
var setShift2 = (state, action) => {
  const { prevOffset, curveIdx } = action.payload;
  const targetIdx = Number.isFinite(curveIdx) ? curveIdx : state.selectedIdx;
  const { multiplicities } = state;
  let selectedMulti = multiplicities[targetIdx];
  if (selectedMulti === false || selectedMulti === void 0) {
    selectedMulti = defaultEmptyMultiplicity;
  }
  const newSelectedMulti = Object.assign({}, selectedMulti, { shift: prevOffset });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[targetIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: targetIdx });
};
var rmFromStack2 = (state, action) => {
  const { dataToRemove, curveIdx } = action.payload;
  const { multiplicities } = state;
  const selectedMulti = multiplicities[curveIdx];
  const { stack } = selectedMulti;
  const { xL, xU, xExtent } = dataToRemove;
  let [txL, txU] = [0, 0];
  if (xL && xU) {
    [txL, txU] = [xL, xU];
  } else if (xExtent) {
    [txL, txU] = [xExtent.xL, xExtent.xU];
  } else {
    return state;
  }
  const newStack = stack.filter((k) => {
    const [kxL, kxU] = [k.xExtent.xL, k.xExtent.xU];
    return kxL !== txL && kxU !== txU;
  });
  const newSmExtext = newStack[0] ? newStack[0].xExtent : false;
  const newSelectedMulti = Object.assign(
    {},
    selectedMulti,
    { stack: newStack, smExtext: newSmExtext }
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: curveIdx });
};
var updateMpyJ = (state, action) => {
  const { payload } = action;
  const { xExtent, value } = payload;
  if (!value && value !== "") return state;
  const { selectedIdx, multiplicities } = state;
  const selectedMulti = multiplicities[selectedIdx];
  const { stack } = selectedMulti;
  const regx = /[^0-9.,-]/g;
  const js = value.replace(regx, "").split(",").map((j) => parseFloat(j)).filter((j) => j);
  const newStack = stack.map((k) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      if (k.mpyType === "m") return Object.assign({}, k, { js: [] });
      return Object.assign({}, k, { js });
    }
    return k;
  });
  const newSelectedMulti = Object.assign(
    {},
    selectedMulti,
    { stack: newStack }
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[selectedIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities });
};
var clickMpyOne = (state, action) => {
  const { payload } = action;
  const { curveIdx, payloadData } = payload;
  const { multiplicities } = state;
  const selectedMulti = multiplicities[curveIdx];
  const newSelectedMulti = Object.assign({}, selectedMulti, { smExtext: payloadData });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: curveIdx });
};
var clearAll2 = (state, action) => {
  const { payload } = action;
  const { curveIdx } = payload;
  const { multiplicities } = state;
  const newSelectedMulti = Object.assign({}, defaultEmptyMultiplicity, { edited: true });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities });
};
var multiplicityReducer = (state = initialState12, action) => {
  switch (action.type) {
    case EDITPEAK.SHIFT:
      return setShift2(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    case INTEGRATION.RM_ONE:
      return rmFromStack2(state, action);
    case UI.SWEEP.SELECT_MULTIPLICITY_RDC:
    case MULTIPLICITY.PEAK_RM_BY_PANEL_RDC:
    case MULTIPLICITY.PEAK_RM_BY_UI_RDC:
    case MULTIPLICITY.PEAK_ADD_BY_UI_RDC:
    case MULTIPLICITY.RESET_ONE_RDC:
      return action.payload;
    case MULTIPLICITY.UPDATE_J:
      return updateMpyJ(state, action);
    case MULTIPLICITY.TYPE_SELECT_RDC:
      return action.payload;
    case MULTIPLICITY.ONE_CLICK:
    case MULTIPLICITY.ONE_CLICK_BY_UI:
      return clickMpyOne(state, action);
    case MULTIPLICITY.RESET_ALL_RDC:
      return action.payload;
    case MULTIPLICITY.CLEAR_ALL:
      return clearAll2(state, action);
    case MANAGER.RESETALL:
      return state;
    case MANAGER.RESET_MULTIPLICITY:
      return initialState12;
    default:
      return undoRedoActions.indexOf(action.type) >= 0 ? Object.assign({}, state) : state;
  }
};
var undoableMultiplicityReducer = _reduxundo2.default.call(void 0, 
  multiplicityReducer,
  undoRedoConfig
);
var reducer_multiplicity_default = undoableMultiplicityReducer;

// src/reducers/reducer_simulation.ts
var initialState13 = {
  nmrSimPeaks: []
};
var resetAll4 = (state, action) => {
  const newState = action.payload;
  return Object.assign({}, state, newState);
};
var simulatioinReducer = (state = initialState13, action) => {
  switch (action.type) {
    case SIMULATION.RESET_ALL_RDC:
      return resetAll4(state, action);
    default:
      return state;
  }
};
var reducer_simulation_default = simulatioinReducer;

// src/reducers/reducer_meta.ts
var initialState14 = {
  peaks: {
    intervalL: null,
    intervalR: null,
    observeFrequency: null,
    deltaX: null
  },
  dscMetaData: {
    meltingPoint: null,
    tg: null
  }
};
var updateMetaData = (state, action) => {
  const { dscMetaData } = action.payload;
  return Object.assign({}, state, { dscMetaData });
};
var metaReducer = (state = initialState14, action) => {
  switch (action.type) {
    case META.UPDATE_PEAKS_RDC:
      return Object.assign({}, state, action.payload);
    case META.UPDATE_META_DATA_RDC:
      return updateMetaData(state, action);
    default:
      return state;
  }
};
var reducer_meta_default = metaReducer;

// src/reducers/reducer_jcamp.ts
var initialState15 = {
  selectedIdx: 0,
  jcamps: [
    {
      others: [],
      addOthersCb: false
    }
  ]
};
var addOthers = (state, { others, addOthersCb }) => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];
  if (selectedJcamp.others.length > 5) return state;
  const decoOthers = others.map((o) => Object.assign({}, o, { show: true }));
  const newJcamp = Object.assign(
    {},
    selectedJcamp,
    { others: [...decoOthers].slice(0, 5), addOthersCb }
  );
  jcamps[selectedIdx] = newJcamp;
  return Object.assign({}, state, { jcamps });
};
var rmOthersOne = (state, payload) => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];
  const idx = payload;
  const { others } = selectedJcamp;
  const nextOther = others.filter((_, i) => i !== idx);
  const newJcamp = Object.assign({}, selectedJcamp, { others: nextOther });
  jcamps[selectedIdx] = newJcamp;
  return Object.assign({}, state, { jcamps });
};
var toggleShow = (state, payload) => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];
  const idx = payload;
  const { others } = selectedJcamp;
  const nextOthers = others.map((o, i) => {
    if (i !== idx) return o;
    const currentShow = o.show;
    return Object.assign({}, o, { show: !currentShow });
  });
  const newJcamp = Object.assign({}, selectedJcamp, { others: nextOthers });
  jcamps[selectedIdx] = newJcamp;
  return Object.assign({}, state, { jcamps });
};
var layoutReducer2 = (state = initialState15, action) => {
  switch (action.type) {
    case JCAMP.ADD_OTHERS:
      return addOthers(state, action.payload);
    case JCAMP.RM_OTHERS_ONE:
      return rmOthersOne(state, action.payload);
    case JCAMP.TOGGLE_SHOW:
      return toggleShow(state, action.payload);
    case JCAMP.CLEAR_ALL:
      return initialState15;
    case MANAGER.RESETALL:
      return initialState15;
    default:
      return state;
  }
};
var reducer_jcamp_default = layoutReducer2;

// src/constants/list_wavelength.ts
var CuKalpha = {
  name: "CuKalpha",
  value: 0.15406,
  label: "Cu K\u03B1",
  unit: "nm"
};
var Fe = {
  name: "Fe",
  value: 0.19373,
  label: "Fe",
  unit: "nm"
};
var Co = {
  name: "Co",
  value: 0.17902,
  label: "Co",
  unit: "nm"
};
var MoKalpha = {
  name: "MoKalpha",
  value: 0.07107,
  label: "Mo K\u03B1",
  unit: "nm"
};
var LIST_WAVE_LENGTH = [
  CuKalpha,
  Fe,
  Co,
  MoKalpha
];

// src/reducers/reducer_wavelength.ts
var initialState16 = LIST_WAVE_LENGTH[0];
var wavelengthReducer = (state = initialState16, action) => {
  switch (action.type) {
    case XRD.UPDATE_WAVE_LENGTH:
      return action.payload;
    default:
      return state;
  }
};
var reducer_wavelength_default = wavelengthReducer;

// src/helpers/chem.ts
var _jcampconverter = require('jcampconverter'); var _jcampconverter2 = _interopRequireDefault(_jcampconverter);
var _reselect = require('reselect');

// src/features/lc-ms/parsing/lcmsCategory.ts
var normalizeLcMsMode = (value) => {
  const mode = String(value || "").toUpperCase();
  if (!mode) return "NEUTRAL";
  if (mode.includes("NEGATIVE") || mode.includes("NEGATIV")) return "NEGATIVE";
  if (mode.includes("POSITIVE") || mode.includes("POSITIV")) return "POSITIVE";
  if (mode.includes("NEUTRAL")) return "NEUTRAL";
  return "NEUTRAL";
};
var inferLcMsKind = (spectrum, jcamp) => {
  const spectrumDataType = String(_optionalChain([spectrum, 'optionalAccess', _36 => _36.dataType]) || "").toUpperCase();
  const jcampDataType = String(_optionalChain([jcamp, 'optionalAccess', _37 => _37.dataType]) || "").toUpperCase();
  const type = String(_optionalChain([jcamp, 'optionalAccess', _38 => _38.info, 'optionalAccess', _39 => _39.TYPE]) || "").toUpperCase();
  const xUnit = String(
    _optionalChain([spectrum, 'optionalAccess', _40 => _40.xUnit]) || _optionalChain([jcamp, 'optionalAccess', _41 => _41.info, 'optionalAccess', _42 => _42.XUNITS]) || _optionalChain([jcamp, 'optionalAccess', _43 => _43.xUnit]) || ""
  ).toUpperCase();
  const yUnit = String(
    _optionalChain([spectrum, 'optionalAccess', _44 => _44.yUnit]) || _optionalChain([jcamp, 'optionalAccess', _45 => _45.info, 'optionalAccess', _46 => _46.YUNITS]) || _optionalChain([jcamp, 'optionalAccess', _47 => _47.yUnit]) || ""
  ).toUpperCase();
  if (spectrumDataType.includes("MASS TIC") || jcampDataType.includes("MASS TIC") || type.includes("CHROMATOGRAM")) {
    return "TIC";
  }
  if (spectrumDataType.includes("MASS SPECTRUM") || jcampDataType.includes("MASS SPECTRUM")) {
    return "MZ";
  }
  if (xUnit.includes("TIME") || xUnit.includes("MINUTE")) {
    if (yUnit.includes("INTENSITY") || yUnit.includes("COUNT")) return "TIC";
  }
  if (xUnit.includes("M/Z") || xUnit.includes("MZ")) return "MZ";
  return "SPECTRUM";
};
var inferLcMsCategory = (spectrum, jcamp) => {
  const existing = _optionalChain([spectrum, 'optionalAccess', _48 => _48.csCategory]);
  if (existing) return existing;
  const category = inferLcMsKind(spectrum, jcamp);
  const mode = normalizeLcMsMode(_optionalChain([jcamp, 'optionalAccess', _49 => _49.info, 'optionalAccess', _50 => _50.SCAN_MODE]) || _optionalChain([jcamp, 'optionalAccess', _51 => _51.info, 'optionalAccess', _52 => _52.SCANMODE]));
  if (category === "UVVIS") return "UVVIS PEAK TABLE";
  if (category === "TIC" || category === "MZ") return `${category} ${mode} SPECTRUM`;
  return `${category} SPECTRUM`;
};

// src/features/lc-ms/entities/extractEntityLCMS.ts
var collectCategories = (entity) => {
  const categories = [];
  if (Array.isArray(entity.features)) {
    entity.features.forEach((feature) => {
      if (_optionalChain([feature, 'optionalAccess', _53 => _53.csCategory])) {
        categories.push(...[].concat(feature.csCategory));
      }
    });
  }
  if (_optionalChain([entity, 'access', _54 => _54.feature, 'optionalAccess', _55 => _55.csCategory])) {
    categories.push(...[].concat(entity.feature.csCategory));
  }
  if (entity.csCategory) {
    categories.push(...[].concat(entity.csCategory));
  }
  return categories;
};
var getEntityValue = (entity, path, fallback = "") => {
  const parts = path.split(".");
  let current = entity;
  for (let i = 0; i < parts.length; i += 1) {
    if (!current) return fallback;
    current = current[parts[i]];
  }
  return _nullishCoalesce(current, () => ( fallback));
};
var normalizeUnit = (value) => String(value || "").toUpperCase().replace(/\s+/g, "");
var normalizeText = (value) => String(value || "").toUpperCase();
var parseNumeric = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const text = String(value || "").trim();
  if (!text) return null;
  const match = text.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
  if (!match) return null;
  const parsed = Number(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
};
var firstSpectrum = (entity) => _optionalChain([entity, 'optionalAccess', _56 => _56.spectra, 'optionalAccess', _57 => _57[0]]) || _optionalChain([entity, 'optionalAccess', _58 => _58.feature]) || _optionalChain([entity, 'optionalAccess', _59 => _59.features, 'optionalAccess', _60 => _60[0]]) || null;
var getFirstTicX = (entity) => {
  const spectrum = firstSpectrum(entity);
  const x0 = _optionalChain([spectrum, 'optionalAccess', _61 => _61.data, 'optionalAccess', _62 => _62[0], 'optionalAccess', _63 => _63.x, 'optionalAccess', _64 => _64[0]]);
  return parseNumeric(x0);
};
var getMzPage = (entity) => {
  const spectrum = firstSpectrum(entity);
  return parseNumeric(_nullishCoalesce(_nullishCoalesce(_optionalChain([spectrum, 'optionalAccess', _65 => _65.pageValue]), () => ( _optionalChain([spectrum, 'optionalAccess', _66 => _66.page]))), () => ( _optionalChain([spectrum, 'optionalAccess', _67 => _67.pageSymbol]))));
};
function getLcMsInfo(entity = {}) {
  if (entity.lcmsKind) {
    return {
      kind: entity.lcmsKind,
      polarity: entity.lcmsPolarity || "neutral"
    };
  }
  const categories = collectCategories(entity);
  const normalizedCategories = categories.map(String).map((category) => category.toUpperCase());
  const scanMode = normalizeText(
    entity.scanMode || entity.SCAN_MODE || entity.SCANMODE || getEntityValue(entity, "info.SCAN_MODE") || getEntityValue(entity, "info.SCANMODE") || getEntityValue(entity, "spectra.0.scanMode") || getEntityValue(entity, "spectra.0.SCAN_MODE") || getEntityValue(entity, "spectra.0.SCANMODE") || getEntityValue(entity, "feature.scanMode") || getEntityValue(entity, "feature.SCAN_MODE") || getEntityValue(entity, "feature.SCANMODE") || getEntityValue(entity, "features.0.scanMode") || getEntityValue(entity, "features.0.SCAN_MODE") || getEntityValue(entity, "features.0.SCANMODE")
  );
  const hasNeg = normalizedCategories.some(
    (category) => category.includes("NEGATIVE") || category.startsWith("NEGATIV")
  ) || scanMode.includes("NEGATIVE") || scanMode.includes("NEGATIV");
  const hasPos = normalizedCategories.some(
    (category) => category.includes("POSITIVE") || category.startsWith("POSITIV")
  ) || scanMode.includes("POSITIVE") || scanMode.includes("POSITIV");
  let polarity = "neutral";
  if (hasNeg) {
    polarity = "negative";
  } else if (hasPos) {
    polarity = "positive";
  }
  let kind = null;
  if (normalizedCategories.some((category) => category.includes("TIC"))) kind = "tic";
  if (!kind && normalizedCategories.some((category) => category.includes("MZ"))) kind = "mz";
  if (!kind && normalizedCategories.some((category) => category.includes("UVVIS"))) kind = "uvvis";
  const dataType = String(
    entity.dataType || entity.DATATYPE || getEntityValue(entity, "info.DATATYPE") || getEntityValue(entity, "spectra.0.dataType") || getEntityValue(entity, "spectra.0.DATATYPE") || getEntityValue(entity, "feature.dataType") || getEntityValue(entity, "feature.DATATYPE") || getEntityValue(entity, "features.0.dataType") || getEntityValue(entity, "features.0.DATATYPE")
  ).toUpperCase();
  const type = normalizeText(
    entity.type || entity.TYPE || getEntityValue(entity, "info.TYPE") || getEntityValue(entity, "spectra.0.type") || getEntityValue(entity, "spectra.0.TYPE") || getEntityValue(entity, "feature.type") || getEntityValue(entity, "feature.TYPE") || getEntityValue(entity, "features.0.type") || getEntityValue(entity, "features.0.TYPE")
  );
  if (!kind && dataType.includes("MASS TIC")) kind = "tic";
  if (!kind && dataType.includes("MASS SPECTRUM")) kind = "mz";
  if (!kind && (dataType.includes("UV") || dataType.includes("UV-VIS"))) kind = "uvvis";
  if (!kind && type.includes("CHROMATOGRAM")) kind = "tic";
  if (!kind && type.includes("SPECTRUM") && dataType.includes("MASS")) kind = "mz";
  const xUnit = normalizeUnit(
    entity.xUnit || getEntityValue(entity, "spectra.0.xUnit") || getEntityValue(entity, "feature.xUnit") || getEntityValue(entity, "features.0.xUnit")
  );
  const yUnit = normalizeUnit(
    entity.yUnit || getEntityValue(entity, "spectra.0.yUnit") || getEntityValue(entity, "feature.yUnit") || getEntityValue(entity, "features.0.yUnit")
  );
  if (!kind && xUnit.includes("M/Z")) kind = "mz";
  if (!kind && (xUnit.includes("TIME") || xUnit.includes("MINUTE")) && (yUnit.includes("INTENSITY") || yUnit.includes("COUNT"))) {
    kind = "tic";
  }
  if (entity.lcmsPolarity) {
    polarity = entity.lcmsPolarity;
  }
  return { kind: kind || "unknown", polarity };
}
var alignMzPolarityWithTic = (ticEntities, mzEntities) => {
  const ticByPolarity = {};
  ticEntities.forEach((tic) => {
    const info = getLcMsInfo(tic);
    const x = getFirstTicX(tic);
    if (info.polarity && x != null) {
      ticByPolarity[info.polarity] = x;
    }
  });
  const ticPolarityKeys = Object.keys(ticByPolarity);
  if (ticPolarityKeys.length < 2) return;
  for (let i = 0; i < mzEntities.length; i += 1) {
    const entity = mzEntities[i];
    const mzPage = getMzPage(entity);
    if (mzPage != null) {
      let nearestPolarity = null;
      let nearestDistance = Infinity;
      ticPolarityKeys.forEach((polarity) => {
        const ticX = ticByPolarity[polarity];
        const distance = Math.abs(mzPage - ticX);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestPolarity = polarity;
        }
      });
      if (nearestPolarity) {
        entity.lcmsPolarity = nearestPolarity;
      }
    }
  }
};
function splitAndReindexEntities(entities = []) {
  const tic = [];
  const mz = [];
  const uvvis = [];
  const unknown = [];
  const normalizedEntities = entities.map((entity) => ({ ...entity }));
  normalizedEntities.forEach((e) => {
    const info = getLcMsInfo(e);
    e.lcmsKind = info.kind;
    e.lcmsPolarity = info.polarity;
    if (info.kind === "tic") tic.push(e);
    else if (info.kind === "mz") mz.push(e);
    else if (info.kind === "uvvis") uvvis.push(e);
    else unknown.push(e);
  });
  alignMzPolarityWithTic(tic, mz);
  const polarityRank = { positive: 0, negative: 1, neutral: 2 };
  const byPolarity = (a, b) => {
    const aInfo = getLcMsInfo(a);
    const bInfo = getLcMsInfo(b);
    return (_nullishCoalesce(polarityRank[aInfo.polarity], () => ( 99))) - (_nullishCoalesce(polarityRank[bInfo.polarity], () => ( 99)));
  };
  tic.sort(byPolarity).forEach((e, i) => {
    e.curveIdx = i;
  });
  mz.sort(byPolarity).forEach((e, i) => {
    e.curveIdx = i;
  });
  return {
    ticEntities: tic,
    mzEntities: mz,
    uvvisEntities: uvvis,
    unknownEntities: unknown,
    dataEntities: [...mz, ...uvvis, ...unknown],
    allEntities: normalizedEntities
  };
}
var isLcMsGroup = (entities = []) => {
  if (!entities || !Array.isArray(entities) || entities.length === 0) {
    return false;
  }
  const counts = { tic: 0, mz: 0, uvvis: 0 };
  entities.forEach((e) => {
    const { kind } = getLcMsInfo(e);
    if (counts[kind] !== void 0) counts[kind] += 1;
  });
  return counts.uvvis > 0 && (counts.tic > 0 || counts.mz > 0);
};

// src/features/lc-ms/parsing/lcmsMsPage.ts
var parsePageValue = (raw) => {
  if (!raw) return null;
  const match = String(raw).match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
  return match ? parseFloat(match[0]) : null;
};
var normalizeLcmsRequestPolarity = (value) => {
  if (value == null || value === "") return null;
  const text = String(value).trim().toLowerCase();
  if (text === "positive" || text === "pos" || text === "+") return "positive";
  if (text === "negative" || text === "neg" || text === "-") return "negative";
  if (text === "neutral" || text === "neu" || text === "0") return "neutral";
  return text || null;
};
var stringifyLcmsPageValue = (value) => {
  if (value == null) return "";
  return String(value).trim();
};
var getLcmsPageCandidates = (entity = {}) => {
  const spectra = Array.isArray(_optionalChain([entity, 'optionalAccess', _68 => _68.spectra])) ? entity.spectra : [];
  if (spectra.length > 0) return spectra;
  const features = _optionalChain([entity, 'optionalAccess', _69 => _69.features]);
  if (Array.isArray(features)) return features;
  if (features && typeof features === "object") return Object.values(features);
  if (_optionalChain([entity, 'optionalAccess', _70 => _70.feature])) return [entity.feature];
  return [];
};
var getSpectrumDataPairs = (spectrum = {}) => {
  const data = _optionalChain([spectrum, 'optionalAccess', _71 => _71.data, 'optionalAccess', _72 => _72[0]]);
  const x = Array.isArray(_optionalChain([data, 'optionalAccess', _73 => _73.x])) ? data.x : [];
  const y = Array.isArray(_optionalChain([data, 'optionalAccess', _74 => _74.y])) ? data.y : [];
  const size = Math.min(x.length, y.length);
  return {
    x: x.slice(0, size),
    y: y.slice(0, size)
  };
};
var describeLcmsMsSource = (entity = {}, entityIndex = -1) => {
  const info = getLcMsInfo(entity);
  const title = _optionalChain([entity, 'optionalAccess', _75 => _75.title]) || _optionalChain([entity, 'optionalAccess', _76 => _76.info, 'optionalAccess', _77 => _77.TITLE]) || _optionalChain([entity, 'optionalAccess', _78 => _78.info, 'optionalAccess', _79 => _79.$TITLE]) || "untitled";
  const scanMode = _optionalChain([entity, 'optionalAccess', _80 => _80.scanMode]) || _optionalChain([entity, 'optionalAccess', _81 => _81.SCAN_MODE]) || _optionalChain([entity, 'optionalAccess', _82 => _82.info, 'optionalAccess', _83 => _83.SCAN_MODE]) || _optionalChain([entity, 'optionalAccess', _84 => _84.info, 'optionalAccess', _85 => _85.SCANMODE]) || "";
  return {
    index: entityIndex,
    kind: info.kind,
    polarity: info.polarity,
    title,
    scanMode,
    spectraCount: getLcmsPageCandidates(entity).length
  };
};
var selectLcmsMsPage = (entities = [], request = {}) => {
  const retentionTimeRaw = stringifyLcmsPageValue(_optionalChain([request, 'optionalAccess', _86 => _86.retentionTime]));
  const retentionTime = parsePageValue(retentionTimeRaw);
  const polarity = normalizeLcmsRequestPolarity(_optionalChain([request, 'optionalAccess', _87 => _87.polarity]));
  const tolerance = 1e-5;
  const split = splitAndReindexEntities(entities);
  const mzEntities = _optionalChain([split, 'optionalAccess', _88 => _88.mzEntities]) || [];
  if (mzEntities.length === 0) {
    return {
      retentionTimeRaw,
      retentionTime,
      polarity,
      entity: null,
      entityIndex: -1,
      spectrum: null,
      sourceFallback: false,
      pageFallback: false
    };
  }
  let candidateEntries = mzEntities.map((entity, index) => ({ entity, index }));
  let sourceFallback = false;
  if (candidateEntries.length === 1) {
    const onlyPolarity = getLcMsInfo(candidateEntries[0].entity).polarity;
    sourceFallback = polarity != null && polarity !== onlyPolarity;
  } else if (polarity != null) {
    const matchingEntries = candidateEntries.filter(
      ({ entity }) => getLcMsInfo(entity).polarity === polarity
    );
    if (matchingEntries.length > 0) {
      candidateEntries = matchingEntries;
    } else {
      sourceFallback = true;
    }
  }
  let best = null;
  for (let ci = 0; ci < candidateEntries.length; ci += 1) {
    const { entity, index } = candidateEntries[ci];
    const candidates = getLcmsPageCandidates(entity);
    for (let spectrumIndex = 0; spectrumIndex < candidates.length; spectrumIndex += 1) {
      const spectrum = candidates[spectrumIndex];
      const pageValue = parsePageValue(
        _nullishCoalesce(_nullishCoalesce(_optionalChain([spectrum, 'optionalAccess', _89 => _89.pageValue]), () => ( _optionalChain([spectrum, 'optionalAccess', _90 => _90.page]))), () => ( _optionalChain([spectrum, 'optionalAccess', _91 => _91.pageSymbol])))
      );
      const distance = typeof retentionTime === "number" && typeof pageValue === "number" && Number.isFinite(retentionTime) && Number.isFinite(pageValue) ? Math.abs(pageValue - retentionTime) : Number.POSITIVE_INFINITY;
      const hasExactMatch = Number.isFinite(distance) && distance <= tolerance;
      if (!best) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch
        };
      } else if (hasExactMatch && !best.hasExactMatch) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch
        };
      } else if (hasExactMatch === best.hasExactMatch && distance < best.distance) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch
        };
      }
    }
  }
  const hasFiniteRetentionTime = typeof retentionTime === "number" && Number.isFinite(retentionTime);
  if (!best) {
    const fallbackEntity = _optionalChain([candidateEntries, 'access', _92 => _92[0], 'optionalAccess', _93 => _93.entity]) || mzEntities[0];
    const fallbackEntityIndex = _nullishCoalesce(_optionalChain([candidateEntries, 'access', _94 => _94[0], 'optionalAccess', _95 => _95.index]), () => ( 0));
    const fallbackSpectrum = getLcmsPageCandidates(fallbackEntity)[0] || null;
    return {
      retentionTimeRaw,
      retentionTime,
      polarity,
      entity: fallbackEntity,
      entityIndex: fallbackEntityIndex,
      spectrum: fallbackSpectrum,
      sourceFallback,
      pageFallback: hasFiniteRetentionTime
    };
  }
  return {
    retentionTimeRaw,
    retentionTime,
    polarity,
    entity: best.entity,
    entityIndex: best.entityIndex,
    spectrum: best.spectrum,
    sourceFallback,
    pageFallback: hasFiniteRetentionTime && !best.hasExactMatch
  };
};
var buildLcmsMsPageJcamp = (entities = [], request = {}) => {
  const selection = selectLcmsMsPage(entities, request);
  const {
    retentionTimeRaw,
    retentionTime,
    polarity,
    entity,
    entityIndex,
    spectrum,
    sourceFallback,
    pageFallback
  } = selection;
  const pageHeader = retentionTimeRaw || stringifyLcmsPageValue(
    _nullishCoalesce(_nullishCoalesce(_optionalChain([spectrum, 'optionalAccess', _96 => _96.pageValue]), () => ( _optionalChain([spectrum, 'optionalAccess', _97 => _97.page]))), () => ( _optionalChain([spectrum, 'optionalAccess', _98 => _98.pageSymbol])))
  );
  if (!entity || !spectrum) {
    const emptyResult = {
      jcamp: "",
      selection: {
        retentionTime: retentionTimeRaw,
        polarity,
        msSourceChosen: null,
        pageChosen: null,
        hasPageHeader: false,
        fallbackApplied: sourceFallback || pageFallback
      }
    };
    return emptyResult;
  }
  const { x, y } = getSpectrumDataPairs(spectrum);
  const points = x.map((xValue, index) => `${xValue}, ${y[index]}`);
  const minX = x.length > 0 ? Math.min(...x) : null;
  const maxX = x.length > 0 ? Math.max(...x) : null;
  const minY = y.length > 0 ? Math.min(...y) : null;
  const maxY2 = y.length > 0 ? Math.max(...y) : null;
  const xUnit = _optionalChain([spectrum, 'optionalAccess', _99 => _99.xUnit]) || _optionalChain([entity, 'optionalAccess', _100 => _100.xUnit]) || _optionalChain([entity, 'optionalAccess', _101 => _101.info, 'optionalAccess', _102 => _102.XUNITS]) || "m/z";
  const yUnit = _optionalChain([spectrum, 'optionalAccess', _103 => _103.yUnit]) || _optionalChain([entity, 'optionalAccess', _104 => _104.yUnit]) || _optionalChain([entity, 'optionalAccess', _105 => _105.info, 'optionalAccess', _106 => _106.YUNITS]) || "Intensity";
  const scanMode = _optionalChain([spectrum, 'optionalAccess', _107 => _107.scanMode]) || _optionalChain([entity, 'optionalAccess', _108 => _108.scanMode]) || _optionalChain([entity, 'optionalAccess', _109 => _109.info, 'optionalAccess', _110 => _110.SCAN_MODE]) || _optionalChain([entity, 'optionalAccess', _111 => _111.info, 'optionalAccess', _112 => _112.SCANMODE]) || "";
  const title = _optionalChain([spectrum, 'optionalAccess', _113 => _113.title]) || _optionalChain([entity, 'optionalAccess', _114 => _114.title]) || _optionalChain([entity, 'optionalAccess', _115 => _115.info, 'optionalAccess', _116 => _116.TITLE]) || "Spectrum";
  const pageChosen = stringifyLcmsPageValue(
    _nullishCoalesce(_nullishCoalesce(_optionalChain([spectrum, 'optionalAccess', _117 => _117.pageValue]), () => ( _optionalChain([spectrum, 'optionalAccess', _118 => _118.page]))), () => ( _optionalChain([spectrum, 'optionalAccess', _119 => _119.pageSymbol])))
  );
  const lines = [
    `##TITLE=${title}`,
    "##JCAMP-DX=5.00",
    "##DATA TYPE=MASS SPECTRUM",
    "##DATA CLASS=XYPOINTS",
    "##ORIGIN=Chemspectra",
    "##OWNER=",
    `##XUNITS=${xUnit}`,
    `##YUNITS=${yUnit}`
  ];
  if (scanMode) lines.push(`##SCAN_MODE=${scanMode}`);
  if (pageHeader) lines.push(`##PAGE=${pageHeader}`);
  lines.push(`##NPOINTS=${points.length}`);
  if (minX != null) lines.push(`##FIRSTX=${x[0]}`);
  if (maxX != null) lines.push(`##LASTX=${x[x.length - 1]}`);
  if (minX != null) lines.push(`##MINX=${minX}`);
  if (maxX != null) lines.push(`##MAXX=${maxX}`);
  if (minY != null) lines.push(`##MINY=${minY}`);
  if (maxY2 != null) lines.push(`##MAXY=${maxY2}`);
  if (y.length > 0) lines.push(`##FIRSTY=${y[0]}`);
  lines.push("##XYDATA=(XY..XY)");
  lines.push(...points);
  lines.push("##END=");
  const jcamp = `${lines.join("\n")}
`;
  const selectionLog = {
    retentionTime: retentionTimeRaw,
    polarity,
    msSourceChosen: describeLcmsMsSource(entity, entityIndex),
    pageChosen: {
      requested: retentionTimeRaw,
      selected: pageChosen,
      numericRequested: typeof retentionTime === "number" && Number.isFinite(retentionTime) ? retentionTime : null
    },
    hasPageHeader: pageHeader ? jcamp.includes(`##PAGE=${pageHeader}`) : false,
    fallbackApplied: sourceFallback || pageFallback
  };
  return { jcamp, selection: selectionLog };
};

// src/features/lc-ms/parsing/lcmsJcampInfo.ts
var readLcmsMzPageFromJcampInfo = (info) => {
  if (!info || info.$CSLCMSMZPAGE == null || info.$CSLCMSMZPAGE === "") return null;
  const raw = info.$CSLCMSMZPAGE;
  const scalar = Array.isArray(raw) ? raw[0] : raw;
  if (scalar == null || scalar === "") return null;
  const parsed = typeof scalar === "number" && Number.isFinite(scalar) ? scalar : parsePageValue(String(scalar).trim());
  return parsed !== null && Number.isFinite(parsed) ? parsed : null;
};

// src/features/lc-ms/parsing/chemstation.ts
var parseChemstationPages = (source, jcamp) => {
  if (typeof source !== "string") return [];
  const parts = source.split(/##PAGE=/);
  if (parts.length <= 1) return [];
  const info = _optionalChain([jcamp, 'optionalAccess', _120 => _120.info]) || {};
  const baseSpectrum = Array.isArray(_optionalChain([jcamp, 'optionalAccess', _121 => _121.spectra])) ? jcamp.spectra[0] : null;
  const dataType = _optionalChain([baseSpectrum, 'optionalAccess', _122 => _122.dataType]) || _optionalChain([jcamp, 'optionalAccess', _123 => _123.dataType]) || "LC/MS";
  const xUnit = info.XUNITS || _optionalChain([baseSpectrum, 'optionalAccess', _124 => _124.xUnit]) || _optionalChain([jcamp, 'optionalAccess', _125 => _125.xUnit]) || "";
  const yUnit = info.YUNITS || _optionalChain([baseSpectrum, 'optionalAccess', _126 => _126.yUnit]) || _optionalChain([jcamp, 'optionalAccess', _127 => _127.yUnit]) || "";
  const spectra = [];
  for (let i = 1; i < parts.length; i += 1) {
    const block = parts[i];
    const lines = block.split(/\r?\n/);
    const pageLine = (lines[0] || "").trim();
    const pageValue = parsePageValue(pageLine);
    const dataStart = lines.findIndex(
      (line8) => line8.startsWith("##DATA TABLE") || line8.startsWith("##XYDATA")
    );
    if (dataStart >= 0) {
      const x = [];
      const y = [];
      for (let j = dataStart + 1; j < lines.length; j += 1) {
        const rawLine = lines[j].trim();
        if (rawLine) {
          if (rawLine.startsWith("##")) break;
          const partsLine = rawLine.split(/[,\s]+/).filter(Boolean);
          if (partsLine.length >= 2) {
            const xVal = Number(partsLine[0]);
            const yVal = Number(partsLine[1]);
            if (Number.isFinite(xVal) && Number.isFinite(yVal)) {
              x.push(xVal);
              y.push(yVal);
            }
          }
        }
      }
      if (x.length > 0) {
        const pageSymbol = pageLine || pageValue;
        spectra.push({
          dataType,
          xUnit,
          yUnit,
          pageValue,
          page: pageLine || pageValue,
          pageSymbol,
          data: [{ x, y }]
        });
      }
    }
  }
  return spectra;
};
var TIC_TOKEN = /\bTIC\b/;
var upperList = (value) => [].concat(value == null ? [] : value).map((entry) => String(entry).toUpperCase());
var upperTokens = (value) => upperList(value).reduce((acc, entry) => acc.concat(entry.split(/[,;]/)), []).map((token) => token.trim()).filter(Boolean);
var isChemstationLcms = (source, jcamp) => {
  if (typeof source !== "string") return false;
  const info = _optionalChain([jcamp, 'optionalAccess', _128 => _128.info]) || {};
  const spectra = Array.isArray(_optionalChain([jcamp, 'optionalAccess', _129 => _129.spectra])) ? jcamp.spectra : [];
  const dataTypes = upperList(_nullishCoalesce(_optionalChain([jcamp, 'optionalAccess', _130 => _130.dataType]), () => ( info.DATATYPE)));
  const spectrumDataTypes = spectra.map((s) => String(_optionalChain([s, 'optionalAccess', _131 => _131.dataType]) || "").toUpperCase());
  const type = String(info.TYPE || "").toUpperCase();
  if (dataTypes.some((d) => d.includes("LC/MS") || d.includes("MASS TIC"))) return true;
  if (spectrumDataTypes.some((d) => TIC_TOKEN.test(d))) return true;
  if (type.includes("MS CHROMATOGRAM")) return true;
  const hasMassSpectrumRootDataType = dataTypes.some((d) => d.includes("MASS SPECTRUM"));
  const scanMode = normalizeLcMsMode(_nullishCoalesce(info.SCAN_MODE, () => ( info.SCANMODE)));
  const software = String(info.SOFTWARE || "").toUpperCase();
  const hasPageAxis = upperTokens(info.VARTYPE).includes("PAGE") || /##NTUPLES_PAGE_HEADER\s*=/.test(source);
  if (hasPageAxis) {
    const categories = upperList(info.$CSCATEGORY);
    return hasMassSpectrumRootDataType || spectrumDataTypes.some((d) => d.includes("MASS SPECTRUM")) || spectrumDataTypes.some((d) => d.includes("HPLC UV-VIS") || d.includes("UVVIS")) || categories.some((c) => TIC_TOKEN.test(c) || c.includes("UVVIS")) || categories.some((c) => c.includes("POSITIVE") || c.includes("NEGATIVE") || c.includes("NEUTRAL")) || scanMode !== "NEUTRAL" || software.includes("OPENLAB");
  }
  return hasMassSpectrumRootDataType && (software.includes("OPENLAB") || scanMode !== "NEUTRAL");
};

// src/features/lc-ms/parsing/pageValue.ts
var parseFeaturePageValue = (feature) => {
  const candidates = [_optionalChain([feature, 'optionalAccess', _132 => _132.pageValue]), _optionalChain([feature, 'optionalAccess', _133 => _133.page]), _optionalChain([feature, 'optionalAccess', _134 => _134.pageSymbol])];
  for (let i = 0; i < candidates.length; i += 1) {
    const raw = candidates[i];
    if (raw != null) {
      if (typeof raw === "number") {
        if (Number.isFinite(raw)) return raw;
      } else {
        const text = String(raw).split("\n")[0].trim();
        const match = text.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
        if (match) {
          const value = Number(match[0]);
          if (Number.isFinite(value)) return value;
        }
      }
    }
  }
  return null;
};

// src/helpers/chem.ts
var canIntegrate = (layoutSt) => !(format_default.isNmrLayout(layoutSt) || format_default.isHplcUvVisLayout(layoutSt) || format_default.isLCMsLayout(layoutSt));
var getTopic = (_, props) => props.topic;
var getFeature = (_, props) => props.feature;
var getLayout = (state, _) => state.layout;
var GetCyclicVoltaShiftOffset = (volammetryData = null, curveIdx = 0) => {
  if (!volammetryData) return 0;
  const { spectraList } = volammetryData;
  const spectra = spectraList[curveIdx];
  if (!spectra) return 0;
  const { shift } = spectra;
  const { ref, val } = shift;
  if (!ref) return 0;
  const { e12 } = ref;
  return e12 - val;
};
var getShiftOffset = (state, _) => {
  const {
    curve,
    layout,
    cyclicvolta
  } = state;
  const { curveIdx } = curve;
  if (layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY && cyclicvolta) {
    return GetCyclicVoltaShiftOffset(cyclicvolta, curveIdx);
  }
  return shiftOffsetAtIndex(state.shift, curveIdx);
};
var calcXYK = (xs, ys, maxY2, offset) => {
  const sp = [];
  let k = 0;
  for (let i = 0; i < ys.length; i += 1) {
    const x = xs[i] - offset;
    const y = ys[i];
    const cy = y / maxY2;
    if (cy > 0) {
      k += cy;
    }
    sp.push({ x, y, k });
  }
  return sp;
};
var calcXY = (xs, ys, maxY2, offset) => {
  const sp = [];
  for (let i = 0; i < ys.length; i += 1) {
    const x = xs[i] - offset;
    const y = ys[i];
    sp.push({ x, y });
  }
  return sp;
};
var convertTopic = (topic, layout, feature, offset) => {
  if (!feature || !topic) return [];
  const { maxY: maxY2 } = feature || {};
  const xs = topic.x || [];
  const ys = topic.y || [];
  const isItgDisable = canIntegrate(layout);
  if (!isItgDisable) return calcXYK(xs, ys, maxY2, offset);
  return calcXY(xs, ys, maxY2, offset);
};
var Topic2Seed = _reselect.createSelector.call(void 0, 
  getTopic,
  getLayout,
  getFeature,
  getShiftOffset,
  convertTopic
);
var getOthers = (_, props) => props.comparisons;
var calcRescaleXY = (xs, ys, minY, maxY2, show) => {
  const sp = [];
  if (xs.length < 1) return sp;
  const [lowerY, upperY] = [Math.min(...ys), Math.max(...ys)];
  const faktor2 = (maxY2 - minY) / (upperY - lowerY);
  for (let i = 0; i < ys.length; i += 2) {
    const x = xs[i];
    const y = (ys[i] - lowerY) * faktor2 + minY;
    sp.push({ x, y });
  }
  return { data: sp, show };
};
var convertComparisons = (layout, comparisons, feature) => {
  const { minY, maxY: maxY2 } = feature;
  if (!comparisons || !(format_default.isIrLayout(layout) || format_default.isHplcUvVisLayout(layout) || format_default.isXRDLayout(layout))) return [];
  return comparisons.map((c) => {
    const { spectra, show } = c;
    const topic = spectra[0].data[0];
    const xs = topic.x;
    const ys = topic.y;
    return calcRescaleXY(xs, ys, minY, maxY2, show);
  });
};
var GetComparisons = _reselect.createSelector.call(void 0, 
  getLayout,
  getOthers,
  getFeature,
  convertComparisons
);
var convertFrequency = (layout, feature) => {
  if (!format_default.isNmrLayout(layout)) return false;
  const { observeFrequency } = feature;
  const freq = Array.isArray(observeFrequency) ? observeFrequency[0] : observeFrequency;
  return parseFloat(freq) || false;
};
var ToFrequency = _reselect.createSelector.call(void 0, 
  getLayout,
  getFeature,
  convertFrequency
);
var getThreshold = (state) => state.threshold ? state.threshold.list[state.curve.curveIdx].value * 1 : false;
var Convert2Peak = (feature, threshold, offset, upThreshold = false, lowThreshold = false) => {
  if (_optionalChain([feature, 'optionalAccess', _135 => _135.operation, 'optionalAccess', _136 => _136.layout]) === "LC/MS") {
    if (_optionalChain([feature, 'access', _137 => _137.peaks, 'optionalAccess', _138 => _138.length])) {
      return feature.peaks.map((p) => ({
        x: p.x - (offset || 0),
        y: p.y
      }));
    }
    const data2 = feature.data[0];
    if (!data2) return [];
    const { x, y } = data2;
    const peaks = [];
    const maxIntensity = Math.max(...y);
    const thresholdValue = threshold || 0;
    for (let i = 1; i < y.length - 1; i++) {
      const intensity = y[i] / maxIntensity * 100;
      if (intensity >= thresholdValue && y[i] > y[i - 1] && y[i] > y[i + 1]) {
        peaks.push({
          x: x[i],
          y: y[i]
        });
      }
    }
    return peaks;
  }
  const peak = [];
  if (!feature || !feature.data) return peak;
  const data = feature.data[0];
  const {
    maxY: maxY2,
    peakUp,
    thresRef,
    minY,
    upperThres,
    lowerThres,
    operation
  } = feature;
  const { layout } = operation;
  if ((format_default.isCyclicVoltaLayout(layout) || format_default.isCDSLayout(layout)) && (upperThres || lowerThres)) {
    let upperThresVal = upThreshold || upperThres;
    if (!upperThresVal) {
      upperThresVal = 1;
    }
    let lowerThresVal = lowThreshold || lowerThres;
    if (!lowerThresVal) {
      lowerThresVal = 1;
    }
    const yUpperThres = parseFloat(String(upperThresVal)) / 100 * maxY2;
    const yLowerThres = parseFloat(String(lowerThresVal)) / 100 * minY;
    const corrOffset2 = offset || 0;
    for (let i = 0; i < data.y.length; i += 1) {
      const y = data.y[i];
      const overUpperThres = y >= yUpperThres;
      const belowThres = y <= yLowerThres;
      if (overUpperThres || belowThres) {
        const x = data.x[i] - corrOffset2;
        peak.push({ x, y });
      }
    }
    return peak;
  }
  const thresVal = threshold || thresRef;
  const yThres = Number.parseFloat((thresVal * maxY2 / 100).toFixed(10));
  const corrOffset = offset || 0;
  for (let i = 0; i < data.y.length; i += 1) {
    const y = data.y[i];
    const overThres = peakUp && Math.abs(y) >= yThres || !peakUp && Math.abs(y) <= yThres;
    if (overThres) {
      const x = data.x[i] - corrOffset;
      peak.push({ x, y });
    }
  }
  return peak;
};
var Feature2Peak = _reselect.createSelector.call(void 0, 
  getFeature,
  getThreshold,
  getShiftOffset,
  Convert2Peak
);
var Convert2MaxMinPeak = (layout, feature, offset) => {
  const peaks = {
    max: [],
    min: [],
    pecker: [],
    refIndex: -1
  };
  if (!format_default.isCyclicVoltaLayout(layout) || !feature || !feature.data) return null;
  const {
    volammetryData
  } = feature;
  if (volammetryData && volammetryData.length > 0) {
    const maxArr = volammetryData.map((peakData) => {
      if (peakData.max.x === "") return null;
      return { x: Number(peakData.max.x), y: Number(peakData.max.y) };
    });
    const minArr = volammetryData.map((peakData) => {
      if (peakData.min.x === "") return null;
      return { x: Number(peakData.min.x), y: Number(peakData.min.y) };
    });
    const peckerArr = volammetryData.map((peakData) => {
      if (peakData.pecker.x === "") return null;
      return { x: Number(peakData.pecker.x), y: Number(peakData.pecker.y) };
    });
    const refIndex = volammetryData.findIndex((peakData) => peakData.isRef === true);
    peaks.max = maxArr;
    peaks.min = minArr;
    peaks.pecker = peckerArr;
    peaks.refIndex = refIndex;
    return peaks;
  }
  return peaks;
};
var Feature2MaxMinPeak = _reselect.createSelector.call(void 0, 
  getLayout,
  getFeature,
  getShiftOffset,
  Convert2MaxMinPeak
);
var convertThresEndPts = (feature, threshold) => {
  const {
    maxY: maxY2,
    maxX,
    minX,
    thresRef
  } = feature;
  const thresVal = threshold || thresRef || 0;
  if (!thresVal || !feature.data) return [];
  const yThres = thresVal * maxY2 / 100;
  const endPts = [{ x: minX - 200, y: yThres }, { x: maxX + 200, y: yThres }];
  return endPts;
};
var ToThresEndPts = _reselect.createSelector.call(void 0, 
  getFeature,
  getThreshold,
  convertThresEndPts
);
var getShiftPeak = (state) => {
  const { curve, shift } = state;
  const { curveIdx } = curve;
  const { shifts } = shift;
  const selectedShift = shifts[curveIdx];
  if (!selectedShift) {
    return false;
  }
  return selectedShift.peak;
};
var convertSfPeaks = (peak, offset) => {
  if (!peak || !peak.x) return [];
  return [{ x: peak.x - offset, y: peak.y }];
};
var ToShiftPeaks = _reselect.createSelector.call(void 0, 
  getShiftPeak,
  getShiftOffset,
  convertSfPeaks
);
var readLayout = (jcamp) => {
  if (_optionalChain([jcamp, 'access', _139 => _139.dataType, 'optionalAccess', _140 => _140.toUpperCase, 'optionalCall', _141 => _141()]) === "LC/MS") {
    return LIST_LAYOUT.LC_MS;
  }
  const { xType, spectra } = jcamp;
  if (xType && format_default.isNmrLayout(xType)) return xType;
  if (!spectra || !Array.isArray(spectra) || spectra.length === 0) {
    return LIST_LAYOUT.PLAIN;
  }
  const { dataType } = spectra[0] || {};
  if (dataType) {
    const upperDataType = dataType.toUpperCase();
    if (upperDataType.includes("SINGLE CRYSTAL X-RAY DIFFRACTION")) {
      return LIST_LAYOUT.PLAIN;
    }
    if (upperDataType.includes("INFRARED SPECTRUM")) {
      return LIST_LAYOUT.IR;
    }
    if (upperDataType.includes("RAMAN SPECTRUM")) {
      return LIST_LAYOUT.RAMAN;
    }
    if (upperDataType.includes("UV/VIS SPECTRUM")) {
      if (upperDataType.includes("HPLC")) {
        return LIST_LAYOUT.HPLC_UVVIS;
      }
      return LIST_LAYOUT.UVVIS;
    }
    if (upperDataType.includes("THERMOGRAVIMETRIC ANALYSIS")) {
      return LIST_LAYOUT.TGA;
    }
    if (upperDataType.includes("DIFFERENTIAL SCANNING CALORIMETRY")) {
      return LIST_LAYOUT.DSC;
    }
    if (upperDataType.includes("X-RAY DIFFRACTION")) {
      return LIST_LAYOUT.XRD;
    }
    if (upperDataType.includes("MASS SPECTRUM")) {
      return LIST_LAYOUT.MS;
    }
    if (upperDataType.includes("CYCLIC VOLTAMMETRY")) {
      return LIST_LAYOUT.CYCLIC_VOLTAMMETRY;
    }
    if (upperDataType.includes("CIRCULAR DICHROISM SPECTROSCOPY")) {
      return LIST_LAYOUT.CDS;
    }
    if (upperDataType.includes("SIZE EXCLUSION CHROMATOGRAPHY") || upperDataType.includes("GEL PERMEATION CHROMATOGRAPHY")) {
      return LIST_LAYOUT.SEC;
    }
    if (upperDataType.includes("GAS CHROMATOGRAPHY")) {
      return LIST_LAYOUT.GC;
    }
    if (upperDataType.includes("SORPTION-DESORPTION MEASUREMENT")) {
      return LIST_LAYOUT.AIF;
    }
    if (upperDataType.includes("EMISSIONS")) {
      return LIST_LAYOUT.EMISSIONS;
    }
    if (upperDataType.includes("DLS ACF")) {
      return LIST_LAYOUT.DLS_ACF;
    }
    if (upperDataType.includes("DLS INTENSITY")) {
      return LIST_LAYOUT.DLS_INTENSITY;
    }
    if (upperDataType.includes("LC/MS")) {
      return LIST_LAYOUT.LC_MS;
    }
  }
  return LIST_LAYOUT.PLAIN;
};
var extrSpectraShare = (spectra, layout) => spectra.map((s) => Object.assign({ layout }, s)).filter((r) => r != null);
var extrSpectraMs = (jcamp, layout) => {
  const csCategories = [].concat(_optionalChain([jcamp, 'optionalAccess', _142 => _142.info, 'optionalAccess', _143 => _143.$CSCATEGORY]) || []).map((c) => String(c).toUpperCase());
  const hasUvvisCategory = csCategories.some((c) => c.includes("UVVIS"));
  const hasUvvisDataType = _optionalChain([jcamp, 'optionalAccess', _144 => _144.spectra, 'optionalAccess', _145 => _145.some, 'call', _146 => _146((s) => {
    const dt = String(_optionalChain([s, 'optionalAccess', _147 => _147.dataType]) || "").toUpperCase();
    return dt.includes("UV-VIS") || dt.includes("UVVIS") || dt.includes("HPLC UV");
  })]);
  const jcampDataType = String(_optionalChain([jcamp, 'optionalAccess', _148 => _148.dataType]) || "").toUpperCase();
  const hasUvvisJcampDataType = jcampDataType.includes("UV-VIS") || jcampDataType.includes("UVVIS") || jcampDataType.includes("HPLC UV");
  const isUvvisData = hasUvvisCategory || hasUvvisDataType || hasUvvisJcampDataType;
  const hasTicCategory = csCategories.some((c) => c.includes("TIC"));
  const hasTicDataType = _optionalChain([jcamp, 'optionalAccess', _149 => _149.spectra, 'optionalAccess', _150 => _150.some, 'call', _151 => _151((s) => {
    const dt = String(_optionalChain([s, 'optionalAccess', _152 => _152.dataType]) || "").toUpperCase();
    return dt.includes("MASS TIC") || dt.includes("TIC");
  })]);
  const hasTicJcampDataType = jcampDataType.includes("MASS TIC") || jcampDataType.includes("TIC");
  const isTicData = hasTicCategory || hasTicDataType || hasTicJcampDataType;
  const getCategory = (idx) => csCategories[idx] || "";
  const finalSpectra = [];
  const parseIntegralsString = (raw) => {
    if (raw == null) return [];
    let text = raw;
    if (Array.isArray(text)) text = text.join(" ");
    text = String(text).trim();
    const groups = String(text).match(/\(([^)]+)\)/g) || [];
    const out = [];
    groups.forEach((g) => {
      const nums = g.replace(/[()]/g, "").split(/[,\s;]+/).map((s) => Number(s)).filter(Number.isFinite);
      if (nums.length >= 3) {
        const [xL, xU, area3, absMaybe] = nums;
        out.push({
          xL,
          xU,
          area: area3,
          absoluteArea: Number.isFinite(absMaybe) ? absMaybe : Math.abs(area3),
          xExtent: { xL, xU }
        });
      }
    });
    return out;
  };
  const pickIntegralsForPair = (raw, idx) => {
    if (raw == null) return "";
    if (Array.isArray(raw)) return _nullishCoalesce(raw[idx], () => ( ""));
    if (typeof raw === "string") return idx === 0 ? raw : "";
    return "";
  };
  const resolveJcampXUnit = (jcampInfo) => {
    const { UNITS, SYMBOL } = jcampInfo || {};
    if (!UNITS || !SYMBOL) return "";
    const unitsString = Array.isArray(UNITS) ? UNITS[0] : UNITS;
    const symbolString = Array.isArray(SYMBOL) ? SYMBOL[0] : SYMBOL;
    const units2 = String(unitsString).split(",").map((u) => u.trim());
    const symbols = String(symbolString).split(",").map((s) => s.trim().toUpperCase());
    const xIdx = symbols.indexOf("X");
    if (xIdx === -1) return "";
    const offset = units2.length === symbols.length + 1 ? 1 : 0;
    return units2[xIdx + offset] || "";
  };
  const jcampUnitsField = resolveJcampXUnit(_optionalChain([jcamp, 'optionalAccess', _153 => _153.info])).toUpperCase();
  const jcampUnitsIndicatesMinutes = jcampUnitsField.includes("MINUTE");
  const jcampUnitsIndicatesSeconds = jcampUnitsField.includes("SECOND");
  const getMaxAbsX = (data) => {
    const xs = _optionalChain([data, 'optionalAccess', _154 => _154[0], 'optionalAccess', _155 => _155.x]);
    if (!Array.isArray(xs) || xs.length === 0) return 0;
    return xs.reduce((max7, value) => {
      const abs = Math.abs(Number(value));
      return Number.isFinite(abs) && abs > max7 ? abs : max7;
    }, 0);
  };
  const resolveSecToMinScale = (spectrum) => {
    const xUnitUpper = String(_optionalChain([spectrum, 'optionalAccess', _156 => _156.xUnit]) || "").toUpperCase();
    const isExplicitMinutes = xUnitUpper.includes("MINUTE") || jcampUnitsIndicatesMinutes;
    const isExplicitSeconds = xUnitUpper.includes("SECOND") || jcampUnitsIndicatesSeconds;
    const isTimeAxis = xUnitUpper.includes("TIME") || xUnitUpper.includes("SECOND");
    const dataLooksLikeSeconds = getMaxAbsX(_optionalChain([spectrum, 'optionalAccess', _157 => _157.data])) > 60;
    const needsSecToMin = isTimeAxis && !isExplicitMinutes && (isExplicitSeconds || dataLooksLikeSeconds);
    return needsSecToMin ? 1 / 60 : 1;
  };
  const resolvePageMinuteScale = (pageValue) => {
    if (typeof pageValue !== "number" || !Number.isFinite(pageValue)) return 1;
    if (jcampUnitsIndicatesMinutes) return 1;
    if (jcampUnitsIndicatesSeconds || Math.abs(pageValue) > 60) return 1 / 60;
    return 1;
  };
  const scaleSpectrumDataX = (data, scale) => (data || []).map((block) => Array.isArray(_optionalChain([block, 'optionalAccess', _158 => _158.x])) ? Object.assign({}, block, { x: block.x.map((value) => value * scale) }) : block);
  if (isUvvisData) {
    const spectraList = jcamp.spectra || [];
    const uvvisSpectra = [];
    const peakTablesByPage = /* @__PURE__ */ new Map();
    const hasPeakData = (table) => {
      const data = _optionalChain([table, 'optionalAccess', _159 => _159.data, 'optionalAccess', _160 => _160[0]]);
      if (!data) return false;
      if (Array.isArray(data)) return data.length >= 2;
      if (_optionalChain([data, 'optionalAccess', _161 => _161.x]) && _optionalChain([data, 'optionalAccess', _162 => _162.y])) return data.x.length > 0 && data.y.length > 0;
      return false;
    };
    const buildPeaks = (source) => {
      if (!source) return [];
      if (Array.isArray(source)) {
        const peaks = [];
        for (let i = 0; i < source.length - 1; i += 2) {
          const x = Number(source[i]);
          const y = Number(source[i + 1]);
          if (Number.isFinite(x) && Number.isFinite(y)) peaks.push({ x, y });
        }
        return peaks;
      }
      if (_optionalChain([source, 'optionalAccess', _163 => _163.x]) && _optionalChain([source, 'optionalAccess', _164 => _164.y])) {
        const len = Math.min(source.x.length, source.y.length);
        const peaks = new Array(len);
        for (let j = 0; j < len; j++) peaks[j] = { x: source.x[j], y: source.y[j] };
        return peaks;
      }
      return [];
    };
    spectraList.forEach((s, idx) => {
      if (!s) return;
      const sDataType = String(s.dataType || "").toUpperCase();
      const isUvvisSpectrum = s.dataType === "LC/MS" && getCategory(idx).includes("UVVIS") || sDataType.includes("UV-VIS") || sDataType.includes("UVVIS") || sDataType.includes("HPLC UV");
      if (isUvvisSpectrum) {
        uvvisSpectra.push({ spectrum: s, idx });
      }
      if (_optionalChain([s, 'access', _165 => _165.dataType, 'optionalAccess', _166 => _166.includes, 'call', _167 => _167("PEAKTABLE")])) {
        const pageKey = _nullishCoalesce(s.pageValue, () => ( s.page));
        if (pageKey == null) return;
        const entry = peakTablesByPage.get(pageKey) || {};
        const cat = getCategory(idx);
        if (cat.includes("AUTO_PEAK")) entry.auto = s;
        else if (cat.includes("EDIT_PEAK")) entry.edit = s;
        else entry.other = s;
        peakTablesByPage.set(pageKey, entry);
      }
    });
    const container = _nullishCoalesce(_optionalChain([jcamp, 'optionalAccess', _168 => _168.info, 'optionalAccess', _169 => _169.$OBSERVEDINTEGRALS]), () => ( null));
    uvvisSpectra.forEach(({ spectrum }, pairIdx) => {
      const minuteScale = resolveSecToMinScale(spectrum);
      const needsSecToMin = minuteScale !== 1;
      const scaleX = (value) => value * minuteScale;
      const pageKey = _nullishCoalesce(spectrum.pageValue, () => ( spectrum.page));
      const peakTable = peakTablesByPage.get(pageKey);
      let selectedPeakTable = null;
      if (hasPeakData(_optionalChain([peakTable, 'optionalAccess', _170 => _170.edit]))) {
        selectedPeakTable = peakTable.edit || null;
      } else if (hasPeakData(_optionalChain([peakTable, 'optionalAccess', _171 => _171.auto]))) {
        selectedPeakTable = peakTable.auto || null;
      } else if (hasPeakData(_optionalChain([peakTable, 'optionalAccess', _172 => _172.other]))) {
        selectedPeakTable = peakTable.other || null;
      } else {
        selectedPeakTable = _optionalChain([peakTable, 'optionalAccess', _173 => _173.edit]) || _optionalChain([peakTable, 'optionalAccess', _174 => _174.auto]) || _optionalChain([peakTable, 'optionalAccess', _175 => _175.other]) || null;
      }
      const normalizedData = needsSecToMin ? scaleSpectrumDataX(spectrum.data, minuteScale) : spectrum.data;
      const mainSpectrum = {
        ...spectrum,
        data: normalizedData,
        peaks: [],
        integrations: [],
        csCategory: "UVVIS PEAK TABLE"
      };
      const peakSource = _optionalChain([selectedPeakTable, 'optionalAccess', _176 => _176.data, 'optionalAccess', _177 => _177[0]]) || _optionalChain([spectrum, 'optionalAccess', _178 => _178.data, 'optionalAccess', _179 => _179[0]]);
      const peaks = buildPeaks(peakSource).map((p) => ({ ...p, x: scaleX(p.x) }));
      if (peaks.length) mainSpectrum.peaks = peaks;
      const rawText = pickIntegralsForPair(container, pairIdx);
      const integrals = parseIntegralsString(rawText).map((integ) => ({
        ...integ,
        xL: scaleX(integ.xL),
        xU: scaleX(integ.xU),
        xExtent: { xL: scaleX(integ.xL), xU: scaleX(integ.xU) }
      }));
      if (integrals.length) mainSpectrum.integrations = integrals;
      finalSpectra.push(mainSpectrum);
    });
  } else if (isTicData) {
    (jcamp.spectra || []).forEach((s) => {
      const hasPoints = _optionalChain([s, 'optionalAccess', _180 => _180.data, 'optionalAccess', _181 => _181[0], 'optionalAccess', _182 => _182.x, 'optionalAccess', _183 => _183.length]) > 0;
      if (hasPoints) {
        const minuteScale = resolveSecToMinScale(s);
        const data = minuteScale === 1 ? s.data : scaleSpectrumDataX(s.data, minuteScale);
        finalSpectra.push({ ...s, data, csCategory: inferLcMsCategory(s, jcamp) });
      }
    });
  } else {
    const isLcmsGroupLayout = layout === LIST_LAYOUT.LC_MS;
    (jcamp.spectra || []).forEach((s) => {
      const hasPoints = _optionalChain([s, 'optionalAccess', _184 => _184.data, 'optionalAccess', _185 => _185[0], 'optionalAccess', _186 => _186.x, 'optionalAccess', _187 => _187.length]) > 0;
      if (hasPoints) {
        let spectrum = s;
        if (isLcmsGroupLayout) {
          const pageScale = resolvePageMinuteScale(_optionalChain([s, 'optionalAccess', _188 => _188.pageValue]));
          if (pageScale !== 1) {
            spectrum = { ...s, pageValue: s.pageValue * pageScale };
          }
        }
        finalSpectra.push({ ...spectrum, csCategory: inferLcMsCategory(s, jcamp) });
      }
    });
  }
  let spectra = extrSpectraShare(finalSpectra, layout) || [];
  const info = _optionalChain([jcamp, 'optionalAccess', _189 => _189.info]) || {};
  if (info.UNITS && info.SYMBOL) {
    const unitsString = Array.isArray(info.UNITS) ? info.UNITS[0] : info.UNITS;
    const symbolString = Array.isArray(info.SYMBOL) ? info.SYMBOL[0] : info.SYMBOL;
    const units2 = String(unitsString).split(",");
    const symbols = String(symbolString).split(",");
    let xUnit = null;
    let yUnit = null;
    symbols.forEach((sym, idx) => {
      const curr = String(sym).replace(" ", "").toLowerCase();
      if (curr === "x") xUnit = _optionalChain([units2, 'access', _190 => _190[idx], 'optionalAccess', _191 => _191.trim, 'optionalCall', _192 => _192()]) || null;
      if (curr === "y") yUnit = _optionalChain([units2, 'access', _193 => _193[idx], 'optionalAccess', _194 => _194.trim, 'optionalCall', _195 => _195()]) || null;
    });
    spectra = spectra.map((sp) => {
      const spectrum = sp;
      if (xUnit) spectrum.xUnit = xUnit;
      if (yUnit) spectrum.yUnit = yUnit;
      return spectrum;
    });
  }
  return spectra;
};
var extrSpectraNi = (jcamp, layout) => {
  const categorys = jcamp.info.$CSCATEGORY || ["SPECTRUM"];
  const targetIdx = categorys.indexOf("SPECTRUM");
  const spectrum = extrSpectraShare(jcamp.spectra, layout)[targetIdx];
  return [spectrum];
};
var calcThresRef = (s, peakUp) => {
  if (!s || !s.data || !Array.isArray(s.data) || !s.data[0] || !s.data[0].y) {
    return null;
  }
  const ys = s.data[0].y;
  if (!ys || !Array.isArray(ys) || ys.length === 0) return null;
  const ref = peakUp ? Math.min(...ys.map((a) => Math.abs(a))) : Math.max(...ys);
  if (!s.maxY || s.maxY === 0) return null;
  return peakUp ? Math.floor(ref * 100 * 100 / s.maxY) / 100 : Math.ceil(ref * 100 * 100 / s.maxY) / 100;
};
var calcUpperThres = (s) => {
  if (!s || !s.data || !Array.isArray(s.data) || !s.data[0] || !s.data[0].y) {
    return null;
  }
  const ys = s.data[0].y;
  if (!ys || !Array.isArray(ys) || ys.length === 0) return null;
  const ref = Math.max(...ys);
  if (!s.maxY || s.maxY === 0) return null;
  return Math.floor(ref * 100 * 100 / s.maxY) / 100;
};
var calcLowerThres = (s) => {
  if (!s || !s.data || !Array.isArray(s.data) || !s.data[0] || !s.data[0].y) {
    return null;
  }
  const ys = s.data[0].y;
  if (!ys || !Array.isArray(ys) || ys.length === 0) return null;
  const ref = Math.min(...ys);
  if (!s.minY || s.minY === 0) return null;
  return Math.ceil(ref * 100 * 100 / s.minY) / 100;
};
var extractShift = (s, jcamp) => {
  const shift = {
    selectX: false,
    solventName: false,
    solventValue: false
  };
  if (!s) return shift;
  if (s.sampleDescription) {
    const desc = s.sampleDescription;
    const info = desc.split(/;|=/);
    return {
      selectX: parseFloat(info[1]),
      solventName: info[3],
      solventValue: parseFloat(info[5])
    };
  }
  return {
    selectX: parseFloat(jcamp.info.$CSSOLVENTX) || false,
    solventName: jcamp.info.$CSSOLVENTNAME || false,
    solventValue: parseFloat(jcamp.info.$CSSOLVENTVALUE) || false
  };
};
var extractVoltammetryData = (jcamp) => {
  const { info } = jcamp;
  if (!info.$CSCYCLICVOLTAMMETRYDATA) return null;
  const regx = /[^0-9.,E,e,-]/g;
  const rawData = info.$CSCYCLICVOLTAMMETRYDATA.split("\n");
  const peakStack = rawData.map((line8) => {
    const splittedLine = line8.replace(regx, "").split(",");
    const isRef = splittedLine.length > 8 && splittedLine[8] === "1";
    return {
      max: { x: splittedLine[0], y: splittedLine[1] },
      min: { x: splittedLine[2], y: splittedLine[3] },
      ratio: splittedLine[4],
      delta: splittedLine[5],
      pecker: { x: splittedLine[6], y: splittedLine[7] },
      isRef
    };
  });
  return peakStack;
};
var isTrueRecord = (value) => [].concat(_nullishCoalesce(value, () => ( []))).some((v) => String(v).trim().toLowerCase() === "true");
var buildPeakFeature = (jcamp, layout, peakUp, s, thresRef, upperThres = false, lowerThres = false) => {
  const { xType, info } = jcamp;
  const subTyp = xType ? ` - ${xType}` : "";
  const baseFeature = {
    typ: s.dataType + subTyp,
    peakUp,
    thresRef,
    scanCount: +info.$CSSCANCOUNT,
    scanAutoTarget: +info.$CSSCANAUTOTARGET,
    scanEditTarget: +info.$CSSCANEDITTARGET,
    shift: extractShift(s, jcamp),
    operation: {
      layout,
      nucleus: xType || ""
    },
    observeFrequency: info[".OBSERVEFREQUENCY"],
    solventName: info[".SOLVENTNAME"],
    upperThres,
    lowerThres,
    volammetryData: extractVoltammetryData(jcamp),
    scanRate: +info.$CSSCANRATE || 0.1,
    weAreaValue: info.$CSWEAREAVALUE || "",
    weAreaUnit: info.$CSWEAREAUNIT || "",
    currentMode: info.$CSCURRENTMODE || "",
    csCategory: info.$CSCATEGORY || s.csCategory,
    // What a client asked chem-spectra-app to do with the y signal; written only when
    // asked. $CSTRANSMITTANCE: absorbance was converted to %T -- a file that was %T to
    // begin with has no record. $CSINVERTY: draw y inverted; the stored data is left
    // untouched from chem-spectra-app#304 (#298 mirrored it instead).
    convertedToTransmittance: isTrueRecord(info.$CSTRANSMITTANCE),
    invertedY: isTrueRecord(info.$CSINVERTY)
  };
  if (layout === "LC/MS") {
    if (s.peaks) baseFeature.peaks = s.peaks;
    if (s.integrations) baseFeature.integrations = s.integrations;
  }
  return Object.assign({}, baseFeature, s);
};
var maxArray = (arr) => {
  let len = arr.length;
  let max7 = -Infinity;
  while (len--) {
    max7 = arr[len] > max7 ? arr[len] : max7;
  }
  return max7;
};
var calcIntgRefArea = (spectra, stack) => {
  if (stack.length === 0) return 1;
  const data = spectra[0].data[0];
  const xs = data.x;
  const ys = data.y;
  const maxY2 = maxArray(ys);
  const xyk = calcXYK(xs, ys, maxY2, 0);
  const { xL, xU, area: area3 } = stack[0];
  const rawArea = getArea2(xL, xU, xyk);
  const raw2realRatio = rawArea / area3;
  return { raw2realRatio };
};
var parseObservedIntegralGroups = (rawValue) => {
  if (!rawValue) return {};
  const tokenRegx = /[^A-Za-z0-9._-]/g;
  const groupsByIdx = {};
  rawValue.split("\n").forEach((line8) => {
    const cells = line8.split(",").map((c) => c.replace(tokenRegx, ""));
    if (cells.length < 2) return;
    const idx = parseInt(cells[0], 10);
    const groupId = cells[1];
    if (!Number.isInteger(idx) || idx < 0 || !groupId) return;
    groupsByIdx[idx] = groupId;
  });
  return groupsByIdx;
};
var buildIntegFeature = (jcamp, spectra) => {
  const {
    $OBSERVEDINTEGRALS,
    $OBSERVEDMULTIPLETS,
    $OBSERVEDINTEGRALSGROUPS
  } = jcamp.info;
  const regx = /[^0-9.,-]/g;
  let stack = [];
  if ($OBSERVEDINTEGRALS) {
    const its = $OBSERVEDINTEGRALS.split("\n").slice(1);
    const groupsByIdx = parseObservedIntegralGroups($OBSERVEDINTEGRALSGROUPS);
    const itStack = its.map((t, idx) => {
      const ts = t.replace(regx, "").split(",");
      const item = {
        xL: parseFloat(ts[0]),
        xU: parseFloat(ts[1]),
        area: parseFloat(ts[2]),
        absoluteArea: parseFloat(ts[3])
      };
      const groupId = groupsByIdx[idx];
      return groupId ? Object.assign({}, item, { visualSplitGroupId: groupId }) : item;
    });
    stack = [...stack, ...itStack];
  }
  if ($OBSERVEDMULTIPLETS) {
    const mps = $OBSERVEDMULTIPLETS.split("\n");
    const mpStack = mps.map((m) => {
      const ms = m.replace(regx, "").split(",");
      return {
        xL: parseFloat(ms[1]),
        xU: parseFloat(ms[2]),
        area: parseFloat(ms[4])
      };
    });
    stack = [...stack, ...mpStack];
  }
  const { raw2realRatio } = calcIntgRefArea(spectra, stack);
  const mStack = stack.map((st) => Object.assign({}, st, { area: st.area * raw2realRatio }));
  return {
    refArea: raw2realRatio,
    refFactor: 1,
    shift: 0,
    stack: mStack,
    originStack: stack
  };
};
var buildSimFeature = (jcamp) => {
  const { $CSSIMULATIONPEAKS } = jcamp.info;
  const nmrSimPeaks = ($CSSIMULATIONPEAKS ? $CSSIMULATIONPEAKS.split("\n") : []).map((x) => parseFloat(x)).filter((x) => Number.isFinite(x));
  return {
    nmrSimPeaks
  };
};
var buildMpyFeature = (jcamp) => {
  const { $OBSERVEDMULTIPLETS, $OBSERVEDMULTIPLETSPEAKS } = jcamp.info;
  const regx = /[^A-Za-z0-9.,-]/g;
  const regxNum = /[^0-9.]/g;
  let stack = [];
  if (!$OBSERVEDMULTIPLETSPEAKS) return { stack: [] };
  const allPeaks = $OBSERVEDMULTIPLETSPEAKS.split("\n").map(
    (p) => p.replace(regx, "").split(",")
  );
  if ($OBSERVEDMULTIPLETS) {
    const mp = $OBSERVEDMULTIPLETS.split("\n");
    const mpStack = mp.map((m) => {
      const ms = m.replace(regx, "").split(",");
      const idx = ms[0];
      let ys = [];
      const peaks = allPeaks.map((p) => {
        if (p[0] === idx) {
          ys = [...ys, parseFloat(p[2])];
          return { x: parseFloat(p[1]), y: parseFloat(p[2]) };
        }
        return null;
      }).filter((r) => r != null);
      const rawJs = m.split(",");
      const js = rawJs[rawJs.length - 1].split(" ").map((j) => parseFloat(j.replace(regxNum, ""))).filter(Boolean);
      return {
        js,
        mpyType: ms[6],
        xExtent: {
          xL: parseFloat(ms[1]),
          xU: parseFloat(ms[2])
        },
        yExtent: {
          yL: Math.min(...ys),
          yU: Math.max(...ys)
        },
        peaks
      };
    });
    stack = [...stack, ...mpStack];
  }
  return {
    stack,
    shift: 0,
    smExtext: false
  };
};
var isPeakTable = (s) => s.dataType && (s.dataType.includes("PEAKTABLE") || s.dataType.includes("PEAK ASSIGNMENTS"));
var extrFeaturesNi = (jcamp, layout, peakUp, spectra) => {
  const nfs = {};
  const category = jcamp.info.$CSCATEGORY;
  if (category) {
    const idxEditPeak = category.indexOf("EDIT_PEAK");
    if (idxEditPeak >= 0) {
      const sEP = jcamp.spectra[idxEditPeak];
      const thresRef = calcThresRef(sEP, peakUp);
      nfs.editPeak = buildPeakFeature(jcamp, layout, peakUp, sEP, thresRef);
    }
    const idxAutoPeak = category.indexOf("AUTO_PEAK");
    if (idxAutoPeak >= 0) {
      const sAP = jcamp.spectra[idxAutoPeak];
      const thresRef = calcThresRef(sAP, peakUp);
      nfs.autoPeak = buildPeakFeature(jcamp, layout, peakUp, sAP, thresRef);
    }
    nfs.integration = buildIntegFeature(jcamp, spectra);
    nfs.multiplicity = buildMpyFeature(jcamp);
    nfs.simulation = buildSimFeature(jcamp);
    return nfs;
  }
  const features = jcamp.spectra.map((s) => {
    const thresRef = calcThresRef(s, peakUp);
    return isPeakTable(s) ? buildPeakFeature(jcamp, layout, peakUp, s, thresRef) : null;
  }).filter((r) => r != null);
  const integration = buildIntegFeature(jcamp, spectra);
  const multiplicity = buildMpyFeature(jcamp);
  const simulation = buildSimFeature(jcamp);
  return {
    editPeak: features[0],
    autoPeak: features[1],
    integration,
    multiplicity,
    simulation
  };
};
var getBoundary = (s) => {
  const { x, y } = s.data[0];
  if (!_optionalChain([x, 'optionalAccess', _196 => _196.length]) || !_optionalChain([y, 'optionalAccess', _197 => _197.length])) {
    return {
      maxX: 0,
      minX: 0,
      maxY: 0,
      minY: 0
    };
  }
  const maxX = Math.max(...x);
  const minX = Math.min(...x);
  const maxY2 = Math.max(...y);
  const minY = Math.min(...y);
  return {
    maxX,
    minX,
    maxY: maxY2,
    minY
  };
};
var extrFeaturesXrd = (jcamp, layout, peakUp) => {
  const base = jcamp.spectra[0];
  const features = jcamp.spectra.map((s) => {
    const upperThres = format_default.isXRDLayout(layout) ? 100 : calcUpperThres(s);
    const lowerThres = format_default.isXRDLayout(layout) ? 100 : calcLowerThres(s);
    const cpo = buildPeakFeature(jcamp, layout, peakUp, s, 100, upperThres, lowerThres);
    const bnd = getBoundary(s);
    return Object.assign({}, base, cpo, bnd);
  }).filter((r) => r != null);
  const category = jcamp.info.$CSCATEGORY;
  if (category) {
    const idxEditPeak = category.indexOf("EDIT_PEAK");
    if (idxEditPeak >= 0) {
      const sEP = jcamp.spectra[idxEditPeak];
      const thresRef = calcThresRef(sEP, peakUp);
      features.editPeak = buildPeakFeature(jcamp, layout, peakUp, sEP, thresRef);
    }
    const idxAutoPeak = category.indexOf("AUTO_PEAK");
    if (idxAutoPeak >= 0) {
      const sAP = jcamp.spectra[idxAutoPeak];
      const thresRef = calcThresRef(sAP, peakUp);
      features.autoPeak = buildPeakFeature(jcamp, layout, peakUp, sAP, thresRef);
    }
  }
  return features;
};
var extrFeaturesCylicVolta = (jcamp, layout, peakUp) => {
  const base = jcamp.spectra[0];
  const features = jcamp.spectra.map((s) => {
    const upperThres = format_default.isXRDLayout(layout) ? 100 : calcUpperThres(s);
    const lowerThres = format_default.isXRDLayout(layout) ? 100 : calcLowerThres(s);
    const cpo = buildPeakFeature(jcamp, layout, peakUp, s, 100, upperThres, lowerThres);
    const bnd = getBoundary(s);
    let detector = "";
    let secData = null;
    if (format_default.isSECLayout(layout)) {
      const { info } = jcamp;
      detector = info.$DETECTOR ? info.$DETECTOR : "";
      const {
        D,
        MN,
        MP,
        MW
      } = info;
      secData = {
        d: D,
        mn: MN,
        mp: MP,
        mw: MW
      };
    }
    return Object.assign({}, base, cpo, bnd, { detector, secData });
  }).filter((r) => r != null);
  return features;
};
var extrFeaturesMs = (jcamp, layout, peakUp, spectra) => {
  const thresRef = jcamp.info && jcamp.info.$CSTHRESHOLD * 100 || 5;
  const features = spectra.map((s) => {
    if (!s.data || !s.data[0] || !s.data[0].x || !s.data[0].y) {
      return null;
    }
    const cpo = buildPeakFeature(jcamp, layout, peakUp, s, +thresRef.toFixed(4));
    const bnd = getBoundary(s);
    return Object.assign({}, cpo, bnd);
  }).filter((r) => r != null);
  return features;
};
var extractTemperature = (jcamp) => {
  if ("$CSAUTOMETADATA" in jcamp.info) {
    const match = jcamp.info.$CSAUTOMETADATA.match(/TEMPERATURE=([\d.]+)/);
    if (match !== null) {
      const temperature = match[1];
      return temperature;
    }
  }
  return "xxx";
};
var normalizeXyData = (raw) => {
  if (!raw) return null;
  if (Array.isArray(raw)) {
    if (raw.length === 0) return null;
    const first = raw[0];
    if (first && typeof first === "object" && !Array.isArray(first)) {
      const x = Array.isArray(first.x) ? first.x : [];
      const y = Array.isArray(first.y) ? first.y : [];
      if (x.length || y.length) return { x, y };
    }
    if (Array.isArray(first)) {
      if (raw.length === 2 && Array.isArray(raw[0]) && Array.isArray(raw[1])) {
        return { x: raw[0], y: raw[1] };
      }
      const x = [];
      const y = [];
      raw.forEach((pair) => {
        if (!Array.isArray(pair) || pair.length < 2) return;
        const xVal = Number(pair[0]);
        const yVal = Number(pair[1]);
        if (Number.isFinite(xVal) && Number.isFinite(yVal)) {
          x.push(xVal);
          y.push(yVal);
        }
      });
      if (x.length || y.length) return { x, y };
    }
  } else if (typeof raw === "object") {
    const rawObj = raw;
    const x = Array.isArray(rawObj.x) ? rawObj.x : [];
    const y = Array.isArray(rawObj.y) ? rawObj.y : [];
    if (x.length || y.length) return { x, y };
  }
  return null;
};
var ensureSpectrumData = (spectrum, source) => {
  if (!spectrum) return spectrum;
  const result = { ...spectrum };
  let normalized = normalizeXyData(result.data);
  if (!normalized && source) {
    normalized = normalizeXyData({ x: source.x, y: source.y }) || normalizeXyData(source.data);
  }
  if (normalized) {
    result.data = [{ x: normalized.x || [], y: normalized.y || [] }];
  }
  return result;
};
var ExtractJcamp = (source) => {
  const jcamp = _jcampconverter2.default.convert(
    source,
    {
      xy: true,
      keepRecordsRegExp: /(\$CSTHRESHOLD|\$CSSCANAUTOTARGET|\$CSSCANEDITTARGET|\$CSSCANCOUNT|\$CSSOLVENTNAME|\$CSSOLVENTVALUE|\$CSSOLVENTX|\$CSCATEGORY|\$CSITAREA|\$CSITFACTOR|\$OBSERVEDINTEGRALS|\$OBSERVEDINTEGRALSGROUPS|\$OBSERVEDMULTIPLETS|\$OBSERVEDMULTIPLETSPEAKS|\.SOLVENTNAME|\.OBSERVEFREQUENCY|\$CSSIMULATIONPEAKS|\$CSUPPERTHRESHOLD|\$CSLOWERTHRESHOLD|\$CSCYCLICVOLTAMMETRYDATA|UNITS|SYMBOL|\$CSAUTOMETADATA|\$DETECTOR|MN|MW|D|MP|MELTINGPOINT|TG|\$CSSCANRATE|\$CSSPECTRUMDIRECTION|\$CSTRANSMITTANCE|\$CSINVERTY|\$CSWEAREAVALUE|\$CSWEAREAUNIT|\$CSCURRENTMODE|\$CSLCMSMZPAGE|SCAN_MODE|SCANMODE|VAR_TYPE|VARTYPE|TYPE|SOFTWARE|DATATYPE)/
      // eslint-disable-line
    }
  );
  const isChemstation = isChemstationLcms(source, jcamp);
  const parsedPages = parseChemstationPages(source, jcamp);
  const spectraCount = Array.isArray(jcamp.spectra) ? jcamp.spectra.length : 0;
  if (parsedPages.length > 1 && spectraCount < parsedPages.length) {
    jcamp.spectra = parsedPages;
  }
  const hasNtuples = jcamp.ntuples && Array.isArray(jcamp.ntuples) && jcamp.ntuples.length > 0;
  const hasSpectra = jcamp.spectra && Array.isArray(jcamp.spectra) && jcamp.spectra.length > 0;
  const hasNtupleData = hasNtuples && jcamp.ntuples.some((ntuple) => !!normalizeXyData(_optionalChain([ntuple, 'optionalAccess', _198 => _198.data])) || !!normalizeXyData({ x: _optionalChain([ntuple, 'optionalAccess', _199 => _199.x]), y: _optionalChain([ntuple, 'optionalAccess', _200 => _200.y]) }));
  const hasSpectraData = hasSpectra && jcamp.spectra.some((spectrum) => !!normalizeXyData(_optionalChain([spectrum, 'optionalAccess', _201 => _201.data])) || !!normalizeXyData({ x: _optionalChain([spectrum, 'optionalAccess', _202 => _202.x]), y: _optionalChain([spectrum, 'optionalAccess', _203 => _203.y]) }));
  if (hasNtuples && hasNtupleData) {
    if (hasSpectra && jcamp.spectra.length === 1 && jcamp.ntuples.length > 1) {
      const singleSpectrum = jcamp.spectra[0];
      jcamp.spectra = jcamp.ntuples.map((ntuple) => {
        const spectrum = {
          ...singleSpectrum,
          ...ntuple,
          dataType: singleSpectrum.dataType || jcamp.dataType || ntuple.dataType,
          xUnit: ntuple.xUnit || singleSpectrum.xUnit || _optionalChain([jcamp, 'access', _204 => _204.info, 'optionalAccess', _205 => _205.XUNITS]),
          yUnit: ntuple.yUnit || singleSpectrum.yUnit || _optionalChain([jcamp, 'access', _206 => _206.info, 'optionalAccess', _207 => _207.YUNITS]),
          pageValue: ntuple.pageValue || ntuple.page,
          page: ntuple.page || ntuple.pageValue,
          pageSymbol: ntuple.pageSymbol || ntuple.pageValue || ntuple.page
        };
        ensureSpectrumData(spectrum, ntuple);
        return spectrum;
      });
    } else if (!hasSpectra || !hasSpectraData || jcamp.spectra.length < jcamp.ntuples.length) {
      jcamp.spectra = jcamp.ntuples.map((ntuple) => {
        const spectrum = {
          ...ntuple,
          dataType: jcamp.dataType || ntuple.dataType,
          xUnit: ntuple.xUnit || _optionalChain([jcamp, 'access', _208 => _208.info, 'optionalAccess', _209 => _209.XUNITS]),
          yUnit: ntuple.yUnit || _optionalChain([jcamp, 'access', _210 => _210.info, 'optionalAccess', _211 => _211.YUNITS]),
          pageValue: ntuple.pageValue || ntuple.page,
          page: ntuple.page || ntuple.pageValue,
          pageSymbol: ntuple.pageSymbol || ntuple.pageValue || ntuple.page
        };
        ensureSpectrumData(spectrum, ntuple);
        return spectrum;
      });
    }
  }
  let layout = readLayout(jcamp);
  if (isChemstation) {
    layout = LIST_LAYOUT.LC_MS;
  }
  const peakUp = !format_default.isIrLayout(layout);
  const spectra = format_default.isMsLayout(layout) || format_default.isLCMsLayout(layout) ? extrSpectraMs(jcamp, layout) : extrSpectraNi(jcamp, layout);
  let features = {};
  if (format_default.isMsLayout(layout) || format_default.isLCMsLayout(layout)) {
    features = extrFeaturesMs(jcamp, layout, peakUp, spectra);
  } else if (format_default.isXRDLayout(layout)) {
    features = extrFeaturesXrd(jcamp, layout, peakUp);
    const temperature = extractTemperature(jcamp);
    return {
      spectra,
      features,
      layout,
      temperature
    };
  } else if (format_default.isCyclicVoltaLayout(layout) || format_default.isSECLayout(layout) || format_default.isAIFLayout(layout) || format_default.isCDSLayout(layout) || format_default.isGCLayout(layout)) {
    features = extrFeaturesCylicVolta(jcamp, layout, peakUp);
  } else {
    features = extrFeaturesNi(jcamp, layout, peakUp, spectra);
    if (format_default.isDSCLayout(layout)) {
      const { info } = jcamp;
      const {
        MELTINGPOINT,
        TG
      } = info;
      const dscMetaData = {
        meltingPoint: MELTINGPOINT,
        tg: TG
      };
      features = Object.assign({}, features, { dscMetaData });
    }
  }
  const lcmsMzPageFromInfo = format_default.isLCMsLayout(layout) ? readLcmsMzPageFromJcampInfo(jcamp.info) : null;
  if (lcmsMzPageFromInfo != null) {
    return {
      spectra,
      features,
      layout,
      lcms_mz_page: lcmsMzPageFromInfo
    };
  }
  return { spectra, features, layout };
};
var Convert2Scan = (feature, scanSt) => {
  const { scanAutoTarget, scanEditTarget } = feature;
  const { target, isAuto } = scanSt;
  const hasEdit = !!scanEditTarget;
  const defaultIdx = isAuto || !hasEdit ? scanAutoTarget : scanEditTarget;
  return target || defaultIdx;
};
var Convert2Thres = (feature, thresSt) => {
  const value = thresSt.value || feature.thresRef;
  return value;
};
var Convert2DValue = (doubleTheta, lambda = 0.15406, isRadian = true) => {
  let theta = doubleTheta / 2;
  if (isRadian) {
    theta = theta / 180 * Math.PI;
  }
  const sinTheta = Math.sin(theta);
  const dValue = lambda / (2 * sinTheta);
  return dValue;
};
var GetCyclicVoltaRatio = (y_max_peak, y_min_peak, y_pecker) => {
  const firstExpr = Math.abs(y_min_peak) / Math.abs(y_max_peak);
  const secondExpr = 0.485 * Math.abs(y_pecker) / Math.abs(y_max_peak);
  const ratio = firstExpr + secondExpr + 0.086;
  return ratio;
};
var GetCyclicVoltaPeakSeparate = (x_max_peak, x_min_peak) => {
  const delta = Math.abs(x_max_peak - x_min_peak);
  return delta;
};
var GetCyclicVoltaPreviousShift = (cyclicVolta, curveIdx) => {
  if (!cyclicVolta) {
    return 0;
  }
  const { spectraList } = cyclicVolta;
  if (spectraList.length <= curveIdx) {
    return 0;
  }
  const { shift, hasRefPeak } = spectraList[curveIdx];
  const { prevValue } = shift;
  return hasRefPeak ? prevValue : -prevValue;
};

// src/reducers/reducer_voltammetry.ts
var initialState17 = {
  spectraList: [],
  areaValue: 1,
  areaUnit: "cm\xB2",
  useCurrentDensity: false
};
var initSpectra = {
  list: [],
  origin: [],
  selectedIdx: -1,
  isWorkMaxPeak: true,
  jcampIdx: -1,
  shift: {
    ref: null,
    val: 0,
    prevValue: 0
  },
  hasRefPeak: false,
  history: []
};
var addPairPeak = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload !== void 0) {
    let spectra = spectraList[payload];
    if (!spectra) {
      spectra = initSpectra;
      spectraList.push(spectra);
    }
    const { list, selectedIdx } = spectra;
    let index = selectedIdx;
    index += 1;
    const newList = list.map((item) => {
      return { ...item };
    });
    newList.push({
      min: null,
      max: null,
      isRef: false,
      e12: null,
      createdAt: Date.now()
    });
    spectraList[payload] = Object.assign({}, spectra, { list: newList, selectedIdx: index, origin: [...newList] });
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var removePairPeak = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload !== void 0) {
    const { index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      const { list, origin } = spectra;
      list.splice(index, 1);
      origin.splice(index, 1);
      spectraList[jcampIdx] = Object.assign({}, spectra, { list, selectedIdx: index, origin });
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};
var getE12 = (data) => {
  if (data.max && data.min) {
    const { max: max7, min: min4 } = data;
    const delta = GetCyclicVoltaPeakSeparate(max7.x, min4.x);
    return Math.min(max7.x, min4.x) + 0.5 * delta;
  }
  return null;
};
var addPeak = (state, action, isMax = true) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { peak, index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    const { list } = spectra;
    const newList = list.map((item) => {
      return { ...item };
    });
    let pairPeak = newList[index];
    if (isMax) {
      pairPeak = Object.assign({}, pairPeak, { max: peak });
    } else {
      pairPeak = Object.assign({}, pairPeak, { min: peak });
    }
    pairPeak.e12 = getE12(pairPeak);
    pairPeak.updatedAt = Date.now();
    newList[index] = pairPeak;
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        origin: [...newList]
      }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var removePeak2 = (state, action, isMax = true) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    const { list } = spectra;
    const newList = list;
    const pairPeak = newList[index];
    if (isMax) {
      pairPeak.max = null;
    } else {
      pairPeak.min = null;
    }
    pairPeak.e12 = getE12(pairPeak);
    pairPeak.updatedAt = Date.now();
    newList[index] = pairPeak;
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        origin: [...newList]
      }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var selectPairPeak = (state, action) => {
  const { payload } = action;
  if (payload !== void 0) {
    const { spectraList } = state;
    const { index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      spectraList[jcampIdx] = Object.assign({}, spectra, { selectedIdx: index });
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};
var setWorkWithMaxPeak = (state, action) => {
  const { payload } = action;
  if (payload !== void 0) {
    const { spectraList } = state;
    const { isMax, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      spectraList[jcampIdx] = Object.assign({}, spectra, { isWorkMaxPeak: isMax });
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};
var addPecker = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { peak, index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    const { list } = spectra;
    const newList = list;
    const pairPeak = newList[index];
    pairPeak.pecker = peak;
    pairPeak.updatedAt = Date.now();
    newList[index] = pairPeak;
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        origin: [...newList]
      }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var removePecker = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    const { list } = spectra;
    const newList = list;
    const pairPeak = newList[index];
    pairPeak.pecker = null;
    pairPeak.updatedAt = Date.now();
    newList[index] = pairPeak;
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        origin: [...newList]
      }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var setRef3 = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    const {
      list,
      shift,
      hasRefPeak,
      history
    } = spectra;
    const newShift = Object.assign({}, shift);
    const refPeaks = list.filter((pairPeak) => pairPeak.isRef === true);
    let offset = 0;
    if (hasRefPeak) {
      const currRefPeaks = refPeaks[0];
      newShift.ref = currRefPeaks;
      const { val } = shift;
      const { e12 } = currRefPeaks;
      offset = e12 - val;
      const newList = spectra.list.map((pairPeak) => {
        const {
          max: max7,
          min: min4,
          pecker,
          isRef
        } = pairPeak;
        let newMax = null;
        let newMin = null;
        let newPecker = null;
        if (max7) {
          newMax = hasRefPeak ? { x: max7.x - offset, y: max7.y } : { x: max7.x + parseFloat(String(offset)), y: max7.y };
        }
        if (min4) {
          newMin = hasRefPeak ? { x: min4.x - offset, y: min4.y } : { x: min4.x + parseFloat(String(offset)), y: min4.y };
        }
        if (pecker) {
          newPecker = hasRefPeak ? { x: pecker.x - offset, y: pecker.y } : { x: pecker.x + parseFloat(String(offset)), y: pecker.y };
        }
        const newPairPeak = Object.assign({}, pairPeak, { max: newMax, min: newMin, pecker: newPecker });
        newPairPeak.e12 = getE12(newPairPeak);
        newPairPeak.updatedAt = Date.now();
        if (isRef) {
          newShift.ref = newPairPeak;
          newShift.prevValue += offset;
        }
        return newPairPeak;
      });
      history.push(...[newList]);
      spectra.list = newList;
    } else {
      newShift.ref = null;
      const { val } = newShift;
      offset = val;
      const newList = spectra.origin.map((pairPeak) => {
        const {
          max: max7,
          min: min4,
          pecker
        } = pairPeak;
        let newMax = null;
        let newMin = null;
        let newPecker = null;
        if (max7) {
          newMax = { x: max7.x + parseFloat(String(val)), y: max7.y };
        }
        if (min4) {
          newMin = { x: min4.x + parseFloat(String(val)), y: min4.y };
        }
        if (pecker) {
          newPecker = { x: pecker.x + parseFloat(String(val)), y: pecker.y };
        }
        const newPairPeak = Object.assign({}, pairPeak, { max: newMax, min: newMin, pecker: newPecker, isRef: false });
        newPairPeak.e12 = getE12(newPairPeak);
        newPairPeak.updatedAt = Date.now();
        return newPairPeak;
      });
      history.push(...[newList]);
      spectra.list = newList;
      newShift.prevValue = parseFloat(String(offset));
    }
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      { shift: newShift, jcampIdx }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var selectRefPeaks = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { index, jcampIdx, checked } = payload;
    const spectra = spectraList[jcampIdx];
    const { list, shift, history } = spectra;
    const newShift = shift;
    const newList = list;
    newList.forEach((pairPeak, idx) => {
      const newPairPeak = pairPeak;
      newPairPeak.isRef = false;
      newPairPeak.updatedAt = Date.now();
      if (idx === index) {
        newPairPeak.isRef = checked;
        newList[index] = newPairPeak;
      }
    });
    const refPeaks = newList.filter((pairPeak) => pairPeak.isRef === true);
    const hasRefPeak = refPeaks.length > 0;
    history.push(...[newList]);
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        hasRefPeak,
        shift: newShift
      }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var selectRefFactor = (state, action) => {
  const { payload } = action;
  const { spectraList } = state;
  if (payload) {
    const { factor, curveIdx } = payload;
    const spectra = spectraList[curveIdx];
    const { shift } = spectra;
    const newShift = Object.assign({}, shift);
    newShift.val = factor;
    spectraList[curveIdx] = Object.assign(
      {},
      spectra,
      { shift: newShift, jcampIdx: curveIdx }
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};
var cyclicVoltaReducer = (state = initialState17, action) => {
  switch (action.type) {
    case CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS:
      return addPairPeak(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_PAIR_PEAKS:
      return removePairPeak(state, action);
    case CYCLIC_VOLTA_METRY.ADD_MAX_PEAK:
      return addPeak(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK:
      return removePeak2(state, action);
    case CYCLIC_VOLTA_METRY.ADD_MIN_PEAK:
      return addPeak(state, action, false);
    case CYCLIC_VOLTA_METRY.REMOVE_MIN_PEAK:
      return removePeak2(state, action, false);
    case CYCLIC_VOLTA_METRY.WORK_WITH_MAX_PEAK:
      return setWorkWithMaxPeak(state, action);
    case CYCLIC_VOLTA_METRY.SELECT_PAIR_PEAK:
      return selectPairPeak(state, action);
    case CYCLIC_VOLTA_METRY.ADD_PECKER:
      return addPecker(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_PECKER:
      return removePecker(state, action);
    case CYCLIC_VOLTA_METRY.SET_REF:
      return setRef3(state, action);
    case CYCLIC_VOLTA_METRY.SELECT_REF_PEAK:
      return selectRefPeaks(state, action);
    case CYCLIC_VOLTA_METRY.SET_FACTOR:
      return selectRefFactor(state, action);
    case CYCLIC_VOLTA_METRY.RESETALL:
      return Object.assign({}, state, { spectraList: [] });
    case CYCLIC_VOLTA_METRY.SET_AREA_VALUE: {
      const { value } = action.payload;
      if (value === "") {
        return Object.assign({}, state, { areaValue: "" });
      }
      const areaValue = Number.isFinite(value) ? value : state.areaValue;
      return Object.assign({}, state, { areaValue });
    }
    case CYCLIC_VOLTA_METRY.SET_AREA_UNIT: {
      const { unit } = action.payload;
      return Object.assign({}, state, { areaUnit: unit });
    }
    case CYCLIC_VOLTA_METRY.TOGGLE_DENSITY: {
      return Object.assign({}, state, { useCurrentDensity: !state.useCurrentDensity });
    }
    default:
      return state;
  }
};
var reducer_voltammetry_default = cyclicVoltaReducer;

// src/helpers/extractParams.ts
var getScanIdx = (entity, scanState) => {
  const { target, isAuto } = scanState || {};
  const { features = {}, spectra = [] } = entity || {};
  const defaultFeature = features.editPeak || features.autoPeak || features[0] || {};
  const hasEdit = !!_optionalChain([defaultFeature, 'optionalAccess', _212 => _212.scanEditTarget]);
  const defaultIdx = isAuto || !hasEdit ? _optionalChain([defaultFeature, 'optionalAccess', _213 => _213.scanAutoTarget]) : _optionalChain([defaultFeature, 'optionalAccess', _214 => _214.scanEditTarget]);
  const defaultCount = +spectra.length;
  let idx = +(target || defaultIdx || 0);
  if (idx > defaultCount) idx = defaultCount;
  return Math.max(idx - 1, 0);
};
var extractSharedParams = (entity, thresholdState, scanIdx = 0) => {
  const { spectra = [], features = {}, layout } = entity || {};
  const emptyFeature = { operation: { layout } };
  const autoPeak = features.autoPeak || features[scanIdx] || features[0] || emptyFeature;
  const editPeak = features.editPeak || features[scanIdx] || features[0] || emptyFeature;
  const hasEdit = !!_optionalChain([editPeak, 'optionalAccess', _215 => _215.data, 'optionalAccess', _216 => _216[0], 'optionalAccess', _217 => _217.x, 'optionalAccess', _218 => _218.length]);
  const feature = hasEdit && _optionalChain([thresholdState, 'optionalAccess', _219 => _219.isEdit]) ? editPeak : autoPeak;
  const { integration, multiplicity } = features;
  return {
    spectra,
    feature,
    hasEdit,
    integration,
    multiplicity
  };
};
var extractLcmsParams = (entity) => {
  const { features, layout } = entity;
  let topicX = [];
  let topicY = [];
  const entityInfo = getLcMsInfo(entity);
  let featuresArray = [];
  if (Array.isArray(features)) {
    featuresArray = features;
  } else if (features && typeof features === "object") {
    featuresArray = Object.values(features);
  }
  if (entityInfo.kind === "tic") {
    const ticFeature = featuresArray.find((spectrum) => _optionalChain([spectrum, 'optionalAccess', _220 => _220.data, 'optionalAccess', _221 => _221[0], 'optionalAccess', _222 => _222.x, 'optionalAccess', _223 => _223.length]) > 0);
    if (_optionalChain([ticFeature, 'optionalAccess', _224 => _224.data, 'optionalAccess', _225 => _225[0]])) {
      const { x, y } = ticFeature.data[0];
      topicX = x;
      topicY = y;
    }
  } else {
    featuresArray.forEach((spectrum) => {
      if (!_optionalChain([spectrum, 'optionalAccess', _226 => _226.data, 'optionalAccess', _227 => _227[0]])) return;
      const { y } = spectrum.data[0];
      const { pageValue } = spectrum;
      topicX.push(pageValue);
      topicY.push(Math.max(...y));
    });
  }
  return {
    topic: { x: topicX, y: topicY },
    feature: {
      maxY: topicY.length ? Math.max(...topicY) : 0,
      operation: { layout },
      data: [{ x: topicX, y: topicY }],
      isPeaktable: false
    }
  };
};
var extractMsParams = (entity, thresholdState, scanState, forceLcms = false) => {
  const { layout } = entity;
  if (format_default.isMsLayout(layout) && !forceLcms) {
    const scanIdx = getScanIdx(entity, scanState);
    const { spectra: spectra2, feature: feature2, hasEdit } = extractSharedParams(entity, thresholdState, scanIdx);
    const topic2 = _optionalChain([spectra2, 'optionalAccess', _228 => _228[scanIdx], 'optionalAccess', _229 => _229.data, 'optionalAccess', _230 => _230[0]]) || { x: [], y: [] };
    return { topic: topic2, feature: feature2, hasEdit };
  }
  const { spectra, features } = entity;
  const { topic, feature } = extractLcmsParams(entity);
  return {
    entity,
    spectra,
    features,
    topic,
    feature
  };
};
var extractNonMsParams = (entity, thresholdState) => {
  const scanIdx = 0;
  const {
    spectra,
    feature,
    hasEdit,
    integration,
    multiplicity
  } = extractSharedParams(entity, thresholdState, scanIdx);
  const topic = _optionalChain([spectra, 'optionalAccess', _231 => _231[0], 'optionalAccess', _232 => _232.data, 'optionalAccess', _233 => _233[0]]) || { x: [], y: [] };
  return {
    topic,
    feature,
    hasEdit,
    integration,
    multiplicity
  };
};
var extractParams = (entity, thresholdState, scanState, options2 = {}) => {
  const { forceLcms = false } = options2;
  const shouldUseLcmsPath = forceLcms || format_default.isLCMsLayout(entity.layout);
  return format_default.isMsLayout(entity.layout) || shouldUseLcmsPath ? extractMsParams(entity, thresholdState, scanState, shouldUseLcmsPath) : extractNonMsParams(entity, thresholdState);
};

// src/reducers/reducer_curve.ts
var initialState18 = {
  listCurves: [],
  curveIdx: 0,
  isShowAllCurve: false,
  isNormalized: false
};
var resolveCurveIdx = (entitiesLength, state, explicitIdx) => {
  if (typeof explicitIdx === "number" && Number.isFinite(explicitIdx)) {
    const maxIdx = Math.max(0, entitiesLength - 1);
    return Math.min(Math.max(0, explicitIdx), maxIdx);
  }
  if (state.curveIdx >= 0 && state.curveIdx < entitiesLength) {
    return state.curveIdx;
  }
  return 0;
};
var setAllCurves = (state, action) => {
  const { payload } = action;
  const explicitIdx = _optionalChain([action, 'access', _234 => _234.meta, 'optionalAccess', _235 => _235.curveIdx]);
  if (!Array.isArray(payload)) return { ...state, curveIdx: 0, listCurves: [] };
  const isLcmsGroup = isLcMsGroup(payload);
  const entities = payload.map((entity, idx) => {
    const lcmsInfo = getLcMsInfo(entity);
    const layout = isLcmsGroup && lcmsInfo.kind !== "unknown" ? LIST_LAYOUT.LC_MS : entity.layout;
    const extracted = extractParams(entity, { isEdit: true }, null, {
      forceLcms: isLcmsGroup && lcmsInfo.kind !== "unknown"
    });
    const {
      topic,
      feature,
      hasEdit,
      integration,
      multiplicity,
      features,
      entity: entityFromExtract,
      spectra
    } = extracted;
    let finalFeatures = features;
    if (!finalFeatures || Array.isArray(finalFeatures) && finalFeatures.length === 0) {
      finalFeatures = _optionalChain([entityFromExtract, 'optionalAccess', _236 => _236.features]) || entity.features || [];
    }
    const maxminPeak = Convert2MaxMinPeak(layout, feature, 0);
    const color = format_default.mutiEntitiesColors(idx);
    const finalEntity = entityFromExtract || entity;
    const simulation = finalEntity.features && finalEntity.features.simulation;
    return {
      layout,
      lcmsKind: lcmsInfo.kind,
      lcmsPolarity: lcmsInfo.polarity,
      topic,
      feature,
      hasEdit,
      integration,
      multiplicity,
      simulation,
      maxminPeak,
      color,
      curveIdx: idx,
      features: finalFeatures,
      entity: finalEntity,
      spectra: spectra || entity.spectra
    };
  });
  const curveIdx = resolveCurveIdx(entities.length, state, explicitIdx);
  return {
    ...state,
    curveIdx,
    listCurves: entities
  };
};
var curveReducer = (state = initialState18, action) => {
  switch (action.type) {
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { curveIdx: action.payload });
    case CURVE.SET_ALL_CURVES:
      return setAllCurves(state, action);
    case CURVE.SET_SHOULD_SHOW_ALL_CURVES:
      return Object.assign({}, state, { isShowAllCurve: action.payload });
    case CURVE.SET_NORMALIZED:
      return Object.assign({}, state, { isNormalized: !!action.payload });
    default:
      return state;
  }
};
var reducer_curve_default = curveReducer;

// src/reducers/reducer_axes.ts
var initialState19 = {
  axes: [
    { xUnit: "", yUnit: "" }
  ]
};
var updateAxis = (state, payload, isYAxis = false) => {
  const { value, curveIndex } = payload;
  const { axes } = state;
  let selectedAxes = axes[curveIndex];
  if (!selectedAxes) {
    selectedAxes = { xUnit: "", yUnit: "" };
  }
  let newAxes = null;
  if (isYAxis) {
    newAxes = Object.assign({}, selectedAxes, { yUnit: value });
  } else {
    newAxes = Object.assign({}, selectedAxes, { xUnit: value });
  }
  axes[curveIndex] = newAxes;
  return Object.assign({}, state, { axes });
};
var axesReducer = (state = initialState19, action) => {
  switch (action.type) {
    case AXES.UPDATE_X_AXIS:
      return updateAxis(state, action.payload);
    case AXES.UPDATE_Y_AXIS:
      return updateAxis(state, action.payload, true);
    default:
      return state;
  }
};
var reducer_axes_default = axesReducer;

// src/reducers/reducer_detector.ts
var initialState20 = {
  curves: [
    {
      curveIdx: 0,
      selectedDetector: ""
    }
  ]
};
var findCurveIndex = (curves, targetCurveIdx) => curves.findIndex((curve) => curve.curveIdx === targetCurveIdx);
var updateOrAppendCurve = (curves, targetCurveIdx, newCurve) => {
  const existingCurveIndex = findCurveIndex(curves, targetCurveIdx);
  if (existingCurveIndex !== -1) {
    return curves.map((curve, index) => index === existingCurveIndex ? { ...curve, ...newCurve } : curve);
  }
  return [...curves, newCurve];
};
var detectorReducer = (state = initialState20, action) => {
  switch (action.type) {
    case SEC.UPDATE_DETECTOR:
      const { curveIdx, selectedDetector } = action.payload;
      const updatedCurves = updateOrAppendCurve(state.curves, curveIdx, { curveIdx, selectedDetector });
      return {
        ...state,
        curves: updatedCurves
      };
    case MANAGER.RESET_DETECTOR:
      return initialState20;
    default:
      return state;
  }
};
var reducer_detector_default = detectorReducer;

// src/reducers/reducer_hplc_ms/utils.ts
var normalizeSpectrumId = (value) => {
  if (value == null) return null;
  const numericValue = Number(value);
  if (Number.isFinite(numericValue)) return numericValue;
  return String(value);
};
var readFiniteNumber = (v) => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
var normalizeHintPolarity = (v) => {
  if (v == null || v === "") return null;
  if (v === 0 || v === "0") return "positive";
  if (v === 1 || v === "1") return "negative";
  if (v === 2 || v === "2") return "neutral";
  const s = String(v).toLowerCase();
  if (s === "positive" || s === "pos") return "positive";
  if (s === "negative" || s === "neg") return "negative";
  if (s === "neutral" || s === "neu") return "neutral";
  return null;
};
var pickFirstAvailablePolarity = (available, candidates) => {
  for (let i = 0; i < candidates.length; i += 1) {
    const p = candidates[i];
    if (p && available[p]) return p;
  }
  return null;
};
var pickFirstRtOnAxis = (candidates, xs) => {
  if (!Array.isArray(xs) || xs.length === 0) return null;
  for (let i = 0; i < candidates.length; i += 1) {
    const r = candidates[i];
    if (typeof r === "number" && Number.isFinite(r) && xs.some((x) => Math.abs(x - r) < 1e-5)) {
      return r;
    }
  }
  return null;
};
var snapRtToAxis = (rt, xs) => {
  if (typeof rt !== "number" || !Number.isFinite(rt) || !Array.isArray(xs) || xs.length === 0) {
    return null;
  }
  const exact = xs.find((x) => Math.abs(x - rt) < 1e-5);
  if (exact !== void 0) return exact;
  let best = xs[0];
  let bestD = Math.abs(xs[0] - rt);
  for (let i = 1; i < xs.length; i += 1) {
    const d = Math.abs(xs[i] - rt);
    if (d < bestD) {
      bestD = d;
      best = xs[i];
    }
  }
  return best;
};
var normalizeLcmsIntegrationsExport = (value) => ["percent", "area", "both"].includes(value) ? value : "percent";

// src/reducers/reducer_hplc_ms/persistence.ts
var LC_WL_STORAGE_PREFIX = "rsEditor.lcmsUvvisWl:";
var LC_WL_GLOBAL_STORAGE_KEY = "rsEditor.lcmsUvvisWl:last";
var persistLcmsUvvisWavelength = (datasetKey, wavelength) => {
  if (wavelength == null) return;
  try {
    const normalized = String(normalizeSpectrumId(wavelength));
    sessionStorage.setItem(LC_WL_GLOBAL_STORAGE_KEY, normalized);
    if (datasetKey != null) {
      sessionStorage.setItem(
        `${LC_WL_STORAGE_PREFIX}${datasetKey}`,
        normalized
      );
    }
  } catch (e2) {
  }
};
var readPersistedLcmsUvvisWavelength = (datasetKey) => {
  if (datasetKey == null) return null;
  try {
    const raw = sessionStorage.getItem(`${LC_WL_STORAGE_PREFIX}${datasetKey}`);
    if (raw == null || raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : raw;
  } catch (e3) {
    return null;
  }
};
var readPersistedLastLcmsUvvisWavelength = () => {
  try {
    const raw = sessionStorage.getItem(LC_WL_GLOBAL_STORAGE_KEY);
    if (raw == null || raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : raw;
  } catch (e4) {
    return null;
  }
};
var LC_TIC_STORAGE_PREFIX = "rsEditor.lcmsTic:";
var persistLcmsTicHints = (datasetKey, partial) => {
  if (datasetKey == null) return;
  try {
    const key = `${LC_TIC_STORAGE_PREFIX}${datasetKey}`;
    let cur = {};
    const raw = sessionStorage.getItem(key);
    if (raw) {
      cur = JSON.parse(raw) || {};
    }
    sessionStorage.setItem(key, JSON.stringify({ ...cur, ...partial }));
  } catch (e5) {
  }
};
var readPersistedLcmsTicHints = (datasetKey) => {
  if (datasetKey == null) return {};
  try {
    const raw = sessionStorage.getItem(`${LC_TIC_STORAGE_PREFIX}${datasetKey}`);
    return raw ? JSON.parse(raw) : {};
  } catch (e6) {
    return {};
  }
};

// src/reducers/reducer_hplc_ms/uvvis.ts
var MAX_UVVIS_UNDO = 50;
var emptyUvvisHistory = () => ({ past: [], future: [] });
var captureUvvisEditSnapshot = (state) => {
  const { uvvis } = state;
  const { spectraList = [], selectedWaveLength, wavelengthIdx } = uvvis;
  return {
    selectedWaveLength,
    wavelengthIdx,
    spectraList: spectraList.map((sp) => ({
      peaks: (sp.peaks || []).map((p) => ({ ...p })),
      integrations: JSON.parse(JSON.stringify(sp.integrations || []))
    }))
  };
};
var restoreUvvisEditSnapshot = (state, snap) => {
  const { uvvis } = state;
  const newSpectraList = uvvis.spectraList.map((sp, i) => {
    const p = snap.spectraList[i];
    if (!p) return sp;
    return {
      ...sp,
      peaks: (p.peaks || []).map((x) => ({ ...x })),
      integrations: JSON.parse(JSON.stringify(p.integrations || []))
    };
  });
  const wlIdx = Number.isInteger(snap.wavelengthIdx) ? snap.wavelengthIdx : 0;
  const safeIdx = wlIdx >= 0 && wlIdx < newSpectraList.length ? wlIdx : 0;
  const currentSpectrum = newSpectraList[safeIdx] || null;
  return {
    ...state,
    uvvis: {
      ...uvvis,
      selectedWaveLength: snap.selectedWaveLength,
      wavelengthIdx: safeIdx,
      spectraList: newSpectraList,
      currentSpectrum
    }
  };
};
var recordUvvisEditBefore = (state) => {
  const hist = state.uvvisEditHistory || emptyUvvisHistory();
  const snap = captureUvvisEditSnapshot(state);
  const past = [...hist.past, snap].slice(-MAX_UVVIS_UNDO);
  return {
    ...state,
    uvvisEditHistory: {
      past,
      future: []
    }
  };
};
var uvvisUndo = (state) => {
  const hist = state.uvvisEditHistory || emptyUvvisHistory();
  if (!hist.past.length) return state;
  const past = [...hist.past];
  const prior = past.pop();
  const currentSnap = captureUvvisEditSnapshot(state);
  const future = [currentSnap, ...hist.future];
  const restored = restoreUvvisEditSnapshot(state, prior);
  return {
    ...restored,
    uvvisEditHistory: { past, future }
  };
};
var uvvisRedo = (state) => {
  const hist = state.uvvisEditHistory || emptyUvvisHistory();
  if (!hist.future.length) return state;
  const [next, ...restFuture] = hist.future;
  const past = [...hist.past, captureUvvisEditSnapshot(state)].slice(-MAX_UVVIS_UNDO);
  const restored = restoreUvvisEditSnapshot(state, next);
  return {
    ...restored,
    uvvisEditHistory: { past, future: restFuture }
  };
};
var updateHplcMsPeaks = (state, action) => {
  const { spectrumId, peaks } = action.payload || {};
  const { uvvis } = state;
  const { spectraList = [], listWaveLength = [] } = uvvis;
  const normalizedSpectrumId = normalizeSpectrumId(spectrumId);
  const spectrumIndex = (listWaveLength || []).map((waveLength) => normalizeSpectrumId(waveLength)).indexOf(normalizedSpectrumId);
  if (spectrumIndex === -1) return state;
  const st = _optionalChain([action, 'access', _237 => _237.meta, 'optionalAccess', _238 => _238.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
  const newSpectraList = [...spectraList];
  const updatedSpectrum = {
    ...newSpectraList[spectrumIndex],
    peaks
  };
  newSpectraList[spectrumIndex] = updatedSpectrum;
  const newCurrentSpectrum = normalizeSpectrumId(uvvis.selectedWaveLength) === normalizedSpectrumId ? updatedSpectrum : uvvis.currentSpectrum;
  return {
    ...st,
    uvvis: {
      ...uvvis,
      spectraList: newSpectraList,
      currentSpectrum: newCurrentSpectrum
    }
  };
};
var updateWavelength = (state, action) => {
  const { payload } = action;
  if (_optionalChain([payload, 'optionalAccess', _239 => _239.target])) {
    const { value } = payload.target;
    const { uvvis } = state;
    const { listWaveLength = [], spectraList = [] } = uvvis;
    const normalizedValue = normalizeSpectrumId(value);
    const normalizedWaveLengths = (listWaveLength || []).map(
      (waveLength) => normalizeSpectrumId(waveLength)
    );
    const wavelengthIdx = normalizedWaveLengths.indexOf(normalizedValue);
    const currentSpectrum = spectraList.find(
      (spectrum, index) => normalizedWaveLengths[index] === normalizedValue
    );
    const next = {
      ...state,
      uvvis: {
        ...uvvis,
        selectedWaveLength: normalizedValue,
        wavelengthIdx,
        spectraList,
        currentSpectrum
      }
    };
    persistLcmsUvvisWavelength(state.lcmsDatasetKey, normalizedValue);
    return next;
  }
  return state;
};
var updateHplcMsIntegrations = (state, action) => {
  const {
    spectrumId,
    integration,
    remove,
    shift = 0
  } = action.payload || {};
  const { uvvis } = state;
  const { spectraList = [], listWaveLength = [] } = uvvis;
  const normalizedSpectrumId = normalizeSpectrumId(spectrumId);
  const curveIdx = (listWaveLength || []).map((waveLength) => normalizeSpectrumId(waveLength)).indexOf(normalizedSpectrumId);
  if (curveIdx === -1) {
    return state;
  }
  const selectedSpectrum = spectraList[curveIdx];
  if (!selectedSpectrum) {
    return state;
  }
  const getRange = (intg) => {
    const xL2 = _nullishCoalesce(_optionalChain([intg, 'optionalAccess', _240 => _240.xExtent, 'optionalAccess', _241 => _241.xL]), () => ( _optionalChain([intg, 'optionalAccess', _242 => _242.xL])));
    const xU2 = _nullishCoalesce(_optionalChain([intg, 'optionalAccess', _243 => _243.xExtent, 'optionalAccess', _244 => _244.xU]), () => ( _optionalChain([intg, 'optionalAccess', _245 => _245.xU])));
    return { xL: xL2, xU: xU2 };
  };
  if (remove) {
    const { xL: rmXL, xU: rmXU } = getRange(integration);
    if (rmXL == null || rmXU == null) return state;
    const stRm = _optionalChain([action, 'access', _246 => _246.meta, 'optionalAccess', _247 => _247.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
    const uvRm = stRm.uvvis;
    const spListRm = uvRm.spectraList;
    const specRm = spListRm[curveIdx];
    const intRm = specRm.integrations || [];
    const newIntegrations2 = intRm.filter((intg) => {
      const { xL: xL2, xU: xU2 } = getRange(intg);
      if (xL2 == null || xU2 == null) return true;
      return !(Math.abs(xL2 - rmXL) < 1e-6 && Math.abs(xU2 - rmXU) < 1e-6);
    });
    const newSpectrum2 = {
      ...specRm,
      integrations: newIntegrations2
    };
    const newSpectraList2 = [...spListRm];
    newSpectraList2[curveIdx] = newSpectrum2;
    return {
      ...stRm,
      uvvis: {
        ...uvRm,
        spectraList: newSpectraList2,
        currentSpectrum: normalizeSpectrumId(uvRm.selectedWaveLength) === normalizedSpectrumId ? newSpectrum2 : uvRm.currentSpectrum
      }
    };
  }
  if (!integration) {
    return state;
  }
  const { xExtent, data } = integration;
  if (!xExtent || !data || xExtent.xL == null || xExtent.xU == null || xExtent.xU === xExtent.xL) {
    return state;
  }
  const stAdd = _optionalChain([action, 'access', _248 => _248.meta, 'optionalAccess', _249 => _249.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
  const uvAdd = stAdd.uvvis;
  const spListAdd = uvAdd.spectraList;
  const specAdd = spListAdd[curveIdx];
  const integrationsAdd = specAdd.integrations || [];
  const { xL, xU } = xExtent;
  const area3 = getArea2(xL, xU, data);
  const absoluteArea = getAbsoluteArea(xL, xU, data);
  const isFirst = integrationsAdd.length === 0;
  const newIntegration = {
    xL: xL + shift,
    xU: xU + shift,
    area: area3,
    absoluteArea,
    refArea: isFirst ? area3 : _nullishCoalesce(_optionalChain([integrationsAdd, 'access', _250 => _250[0], 'optionalAccess', _251 => _251.refArea]), () => ( area3)),
    xExtent,
    data
  };
  const newIntegrations = [...integrationsAdd, newIntegration];
  const newSpectrum = {
    ...specAdd,
    integrations: newIntegrations
  };
  const newSpectraList = [...spListAdd];
  newSpectraList[curveIdx] = newSpectrum;
  return {
    ...stAdd,
    uvvis: {
      ...uvAdd,
      spectraList: newSpectraList,
      currentSpectrum: normalizeSpectrumId(uvAdd.selectedWaveLength) === normalizedSpectrumId ? newSpectrum : uvAdd.currentSpectrum
    }
  };
};
var removeHplcMsPeak = (state, action) => {
  const { spectrumId, peak } = action.payload || {};
  const { uvvis } = state;
  const { spectraList = [], listWaveLength = [] } = uvvis;
  const normalizedSpectrumId = normalizeSpectrumId(spectrumId);
  const index = (listWaveLength || []).map((waveLength) => normalizeSpectrumId(waveLength)).indexOf(normalizedSpectrumId);
  if (index === -1) return state;
  const spectrum = spectraList[index];
  if (!spectrum || !Array.isArray(spectrum.peaks) || !peak) return state;
  const stPk = _optionalChain([action, 'access', _252 => _252.meta, 'optionalAccess', _253 => _253.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
  const uvPk = stPk.uvvis;
  const spListPk = uvPk.spectraList;
  const spectrumPk = spListPk[index];
  const filteredPeaks = spectrumPk.peaks.filter(
    (p) => !(Math.abs(p.x - peak.x) < 1e-6 && Math.abs(p.y - peak.y) < 1e-6)
  );
  const updatedSpectrum = {
    ...spectrumPk,
    peaks: filteredPeaks
  };
  const updatedSpectraList = [...spListPk];
  updatedSpectraList[index] = updatedSpectrum;
  return {
    ...stPk,
    uvvis: {
      ...uvPk,
      spectraList: updatedSpectraList,
      currentSpectrum: normalizeSpectrumId(uvPk.selectedWaveLength) === normalizedSpectrumId ? updatedSpectrum : uvPk.currentSpectrum
    }
  };
};
var clearIntegrationAllHplcMs = (state, action = {}) => {
  const { uvvis } = state;
  if (!uvvis || !Array.isArray(uvvis.spectraList)) {
    return state;
  }
  const stCl = _optionalChain([action, 'access', _254 => _254.meta, 'optionalAccess', _255 => _255.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
  const uvCl = stCl.uvvis;
  const newSpectraList = uvCl.spectraList.map((spectrum) => ({
    ...spectrum,
    integrations: []
  }));
  const newUvvis = {
    ...uvCl,
    spectraList: newSpectraList,
    currentSpectrum: newSpectraList[uvCl.wavelengthIdx] || null
  };
  return {
    ...stCl,
    uvvis: newUvvis
  };
};
var clearAllPeaksHplcMs = (state, action = {}) => {
  const { uvvis } = state;
  if (!uvvis || !Array.isArray(uvvis.spectraList)) {
    return state;
  }
  const stPkAll = _optionalChain([action, 'access', _256 => _256.meta, 'optionalAccess', _257 => _257.skipUvvisHistory]) ? state : recordUvvisEditBefore(state);
  const uvPkAll = stPkAll.uvvis;
  const newSpectraList = uvPkAll.spectraList.map((spectrum) => ({
    ...spectrum,
    peaks: []
  }));
  return {
    ...stPkAll,
    uvvis: {
      ...uvPkAll,
      spectraList: newSpectraList,
      currentSpectrum: newSpectraList[uvPkAll.wavelengthIdx] || null
    }
  };
};

// src/reducers/reducer_hplc_ms/hydrate.ts
var updateLcmsData = (state, action) => {
  const { payload, meta: actionMeta } = action;
  if (!payload || payload.length === 0) return state;
  const meta = actionMeta && typeof actionMeta === "object" ? actionMeta : {};
  const normalizeFeatures = (curve) => {
    if (Array.isArray(_optionalChain([curve, 'optionalAccess', _258 => _258.features]))) return curve.features;
    if (Array.isArray(_optionalChain([curve, 'optionalAccess', _259 => _259.spectra]))) return curve.spectra;
    if (_optionalChain([curve, 'optionalAccess', _260 => _260.feature])) return [curve.feature];
    if (_optionalChain([curve, 'optionalAccess', _261 => _261.entity, 'optionalAccess', _262 => _262.features])) {
      if (Array.isArray(curve.entity.features)) return curve.entity.features;
      if (typeof curve.entity.features === "object") {
        return Object.values(curve.entity.features).filter((f) => _optionalChain([f, 'optionalAccess', _263 => _263.data, 'optionalAccess', _264 => _264[0]]));
      }
    }
    if (_optionalChain([curve, 'optionalAccess', _265 => _265.features]) && typeof curve.features === "object") {
      return Object.values(curve.features).filter((f) => _optionalChain([f, 'optionalAccess', _266 => _266.data, 'optionalAccess', _267 => _267[0]]));
    }
    return [];
  };
  let ticPosData = { x: [], y: [] };
  let ticNegData = { x: [], y: [] };
  let ticNeutralData = { x: [], y: [] };
  let uvvisCurve = null;
  const mzPosFeatures = [];
  const mzNegFeatures = [];
  const mzNeutralFeatures = [];
  payload.forEach((curve) => {
    const { kind, polarity } = getLcMsInfo(curve);
    const featuresArr = normalizeFeatures(curve);
    if (kind === "tic") {
      const [feature] = featuresArr;
      const featureData = _optionalChain([feature, 'optionalAccess', _268 => _268.data, 'optionalAccess', _269 => _269[0]]);
      if (!featureData || !featureData.x || featureData.x.length === 0) {
        return;
      }
      if (polarity === "negative") {
        ticNegData = featureData;
      } else if (polarity === "positive") {
        ticPosData = featureData;
      } else {
        ticNeutralData = featureData;
      }
    } else if (kind === "uvvis") {
      uvvisCurve = {
        ...curve,
        features: featuresArr
      };
    } else if (kind === "mz") {
      if (featuresArr.length === 0) return;
      if (polarity === "negative") {
        mzNegFeatures.push(...featuresArr);
      } else if (polarity === "positive") {
        mzPosFeatures.push(...featuresArr);
      } else {
        mzNeutralFeatures.push(...featuresArr);
      }
    }
  });
  if (!uvvisCurve || !uvvisCurve.features) return state;
  const { features } = uvvisCurve;
  const getPageValue = (fe) => {
    let raw = fe.pageSymbol || fe.page || fe.pageValue;
    if (typeof raw === "string") {
      raw = raw.split("\n")[0].trim();
      const match = raw.match(/[=:]\s*([0-9.+-]+)/);
      if (match) {
        const [, value2] = match;
        raw = value2;
      } else {
        raw = raw.replace(/[^0-9.+-]/g, "");
      }
    }
    const value = parseFloat(raw);
    return Number.isFinite(value) ? value : 0;
  };
  const filteredFeatures = features.filter((fe) => fe.data && fe.data[0] && fe.data[0].x && fe.data[0].x.length > 0 && fe.data[0].y && fe.data[0].y.length > 0);
  const listWaveLength = filteredFeatures.map((fe) => getPageValue(fe));
  const prevUvvis = state.uvvis || {};
  const nextDatasetKey = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(meta.idDt, () => ( meta.datasetId)), () => ( state.lcmsDatasetKey)), () => ( null));
  const sameDatasetScope = nextDatasetKey === state.lcmsDatasetKey || nextDatasetKey == null && state.lcmsDatasetKey == null;
  const prevSpectraById = (() => {
    const map = /* @__PURE__ */ new Map();
    if (!sameDatasetScope) return map;
    const prevList = prevUvvis.spectraList || [];
    const prevWls = prevUvvis.listWaveLength || [];
    for (let i = 0; i < prevList.length; i += 1) {
      const sp = prevList[i];
      if (!sp) continue;
      const wl = prevWls[i];
      const id = normalizeSpectrumId(_nullishCoalesce(wl, () => ( sp.pageValue)));
      map.set(id, sp);
    }
    return map;
  })();
  const spectraList = filteredFeatures.map((fe) => {
    const pageValue = getPageValue(fe);
    const id = normalizeSpectrumId(pageValue);
    const fromServer = {
      data: fe.data[0],
      integrations: fe.integrations || [],
      peaks: fe.peaks || [],
      pageValue
    };
    const prevSp = prevSpectraById.get(id);
    if (!prevSp) {
      return fromServer;
    }
    return {
      ...fromServer,
      data: fe.data[0],
      integrations: JSON.parse(JSON.stringify(prevSp.integrations || [])),
      peaks: (prevSp.peaks || []).map((p) => ({ ...p }))
    };
  });
  const normalizedNew = listWaveLength.map((w) => normalizeSpectrumId(w));
  const metaWlHint = readFiniteNumber(_nullishCoalesce(meta.lcmsUvvisWavelength, () => ( meta.lcms_uvvis_wavelength)));
  const curveWlHint = (() => {
    const c = uvvisCurve;
    const v = _nullishCoalesce(readFiniteNumber(_nullishCoalesce(_optionalChain([c, 'optionalAccess', _270 => _270.lcms_uvvis_wavelength]), () => ( _optionalChain([c, 'optionalAccess', _271 => _271.lcmsUvvisWavelength])))), () => ( readFiniteNumber(_nullishCoalesce(_optionalChain([c, 'optionalAccess', _272 => _272.entity, 'optionalAccess', _273 => _273.lcms_uvvis_wavelength]), () => ( _optionalChain([c, 'optionalAccess', _274 => _274.entity, 'optionalAccess', _275 => _275.lcmsUvvisWavelength]))))));
    return v;
  })();
  let wavelengthIdx = 0;
  let resolvedFromPrev = false;
  if (prevUvvis.selectedWaveLength != null) {
    const idx = normalizedNew.indexOf(normalizeSpectrumId(prevUvvis.selectedWaveLength));
    if (idx >= 0) {
      wavelengthIdx = idx;
      resolvedFromPrev = true;
    }
  }
  if (!resolvedFromPrev) {
    const persistedWl = readPersistedLcmsUvvisWavelength(nextDatasetKey);
    const persistedLastWl = readPersistedLastLcmsUvvisWavelength();
    const hinted = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(metaWlHint, () => ( curveWlHint)), () => ( persistedWl)), () => ( persistedLastWl)), () => ( null));
    if (hinted != null) {
      const idx = normalizedNew.indexOf(normalizeSpectrumId(hinted));
      if (idx >= 0) {
        wavelengthIdx = idx;
      }
    }
  }
  const selectedWaveLength = listWaveLength[wavelengthIdx];
  const currentSpectrum = spectraList[wavelengthIdx];
  persistLcmsUvvisWavelength(nextDatasetKey, selectedWaveLength);
  const newUvvis = {
    ...state.uvvis,
    listWaveLength,
    selectedWaveLength,
    wavelengthIdx,
    spectraList,
    currentSpectrum
  };
  const toMsPayload = (fts) => {
    const peaks = [];
    const pageValues = [];
    fts.forEach((feature) => {
      const data = _optionalChain([feature, 'optionalAccess', _276 => _276.data, 'optionalAccess', _277 => _277[0]]) || {};
      const xValues = Array.isArray(data.x) ? data.x : [];
      const yValues = Array.isArray(data.y) ? data.y : [];
      const length = Math.min(xValues.length, yValues.length);
      peaks.push(
        xValues.slice(0, length).map((x, i) => ({
          x,
          y: yValues[i] || 0
        }))
      );
      pageValues.push(parseFeaturePageValue(feature));
    });
    return { peaks, pageValues };
  };
  const available = {
    positive: _optionalChain([ticPosData, 'optionalAccess', _278 => _278.x, 'optionalAccess', _279 => _279.length]) > 0,
    negative: _optionalChain([ticNegData, 'optionalAccess', _280 => _280.x, 'optionalAccess', _281 => _281.length]) > 0,
    neutral: _optionalChain([ticNeutralData, 'optionalAccess', _282 => _282.x, 'optionalAccess', _283 => _283.length]) > 0
  };
  const preferredOrder = ["positive", "negative", "neutral"];
  const fallbackPolarity = preferredOrder.find((pol) => available[pol]) || "positive";
  const readMetaPolarity = () => normalizeHintPolarity(
    _nullishCoalesce(_nullishCoalesce(meta.lcmsPolarity, () => ( meta.lcms_polarity)), () => ( meta.ticPolarity))
  );
  const metaPol = readMetaPolarity();
  const persistedTicHints = readPersistedLcmsTicHints(nextDatasetKey);
  const polarityCandidates = sameDatasetScope ? [
    normalizeHintPolarity(_optionalChain([state, 'access', _284 => _284.tic, 'optionalAccess', _285 => _285.polarity])),
    normalizeHintPolarity(_optionalChain([persistedTicHints, 'optionalAccess', _286 => _286.polarity])),
    metaPol
  ] : [
    metaPol,
    normalizeHintPolarity(_optionalChain([persistedTicHints, 'optionalAccess', _287 => _287.polarity])),
    normalizeHintPolarity(_optionalChain([state, 'access', _288 => _288.tic, 'optionalAccess', _289 => _289.polarity]))
  ];
  const selectedPolarity = pickFirstAvailablePolarity(
    available,
    polarityCandidates
  ) || fallbackPolarity;
  const ticXsFor = (pol) => {
    if (pol === "negative") return _optionalChain([ticNegData, 'optionalAccess', _290 => _290.x]);
    if (pol === "neutral") return _optionalChain([ticNeutralData, 'optionalAccess', _291 => _291.x]);
    return _optionalChain([ticPosData, 'optionalAccess', _292 => _292.x]);
  };
  const nextRtXs = ticXsFor(selectedPolarity) || [];
  const rtHintFromMzCurve = (pol) => {
    const c = payload.find((curve) => {
      const inf = getLcMsInfo(curve);
      return inf.kind === "mz" && inf.polarity === pol;
    });
    if (!c) return null;
    return readFiniteNumber(
      _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(c.lcms_mz_page, () => ( c.lcmsMzPage)), () => ( _optionalChain([c, 'access', _293 => _293.entity, 'optionalAccess', _294 => _294.lcms_mz_page]))), () => ( _optionalChain([c, 'access', _295 => _295.entity, 'optionalAccess', _296 => _296.lcmsMzPage])))
    );
  };
  const rtFromMzFeature = (pol) => {
    const findIn = (list) => {
      if (!Array.isArray(list)) return null;
      for (let i = 0; i < list.length; i += 1) {
        const v = parseFeaturePageValue(list[i]);
        if (Number.isFinite(v)) return v;
      }
      return null;
    };
    if (pol === "negative") return findIn(mzNegFeatures);
    if (pol === "neutral") return findIn(mzNeutralFeatures);
    return findIn(mzPosFeatures);
  };
  const metaRt = readFiniteNumber(_nullishCoalesce(meta.lcms_mz_page, () => ( meta.lcmsMzPage)));
  const curveRt = rtHintFromMzCurve(selectedPolarity);
  const uvvisCurveAny = uvvisCurve;
  const uvvisRtHint = readFiniteNumber(
    _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([uvvisCurveAny, 'optionalAccess', _297 => _297.lcms_mz_page]), () => ( _optionalChain([uvvisCurveAny, 'optionalAccess', _298 => _298.lcmsMzPage]))), () => ( _optionalChain([uvvisCurveAny, 'optionalAccess', _299 => _299.entity, 'optionalAccess', _300 => _300.lcms_mz_page]))), () => ( _optionalChain([uvvisCurveAny, 'optionalAccess', _301 => _301.entity, 'optionalAccess', _302 => _302.lcmsMzPage])))
  );
  const mzFeatureRt = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(rtFromMzFeature(selectedPolarity), () => ( rtFromMzFeature("positive"))), () => ( rtFromMzFeature("negative"))), () => ( rtFromMzFeature("neutral")));
  const fromHints = _nullishCoalesce(_nullishCoalesce(pickFirstRtOnAxis(
    [metaRt, uvvisRtHint, curveRt],
    nextRtXs
  ), () => ( nextRtXs[0])), () => ( null));
  const persistedMzPage = readFiniteNumber(_optionalChain([persistedTicHints, 'optionalAccess', _303 => _303.mzPage]));
  const prevPageFromState = sameDatasetScope ? readFiniteNumber(_optionalChain([state, 'access', _304 => _304.tic, 'optionalAccess', _305 => _305.currentPageValue])) : null;
  let nextCurrentPageValue = fromHints;
  const snappedState = snapRtToAxis(prevPageFromState, nextRtXs);
  const snappedPersisted = snapRtToAxis(persistedMzPage, nextRtXs);
  if (snappedState != null) {
    nextCurrentPageValue = snappedState;
  } else if (snappedPersisted != null) {
    nextCurrentPageValue = snappedPersisted;
  }
  if (mzFeatureRt != null && Number.isFinite(mzFeatureRt)) {
    nextCurrentPageValue = mzFeatureRt;
  }
  const sameDataset = nextDatasetKey != null && state.lcmsDatasetKey != null && nextDatasetKey === state.lcmsDatasetKey;
  return {
    ...state,
    lcmsDatasetKey: nextDatasetKey,
    uvvis: newUvvis,
    uvvisEditHistory: sameDataset ? state.uvvisEditHistory || emptyUvvisHistory() : emptyUvvisHistory(),
    ms: {
      positive: toMsPayload(mzPosFeatures),
      negative: toMsPayload(mzNegFeatures),
      neutral: toMsPayload(mzNeutralFeatures)
    },
    tic: {
      ...state.tic,
      currentPageValue: nextCurrentPageValue,
      polarity: selectedPolarity,
      available,
      positive: { data: ticPosData },
      negative: { data: ticNegData },
      neutral: { data: ticNeutralData }
    }
  };
};

// src/reducers/reducer_hplc_ms/tic.ts
var updateTic = (state, action) => {
  const { polarity } = action.payload;
  persistLcmsTicHints(state.lcmsDatasetKey, { polarity });
  return {
    ...state,
    tic: {
      ...state.tic,
      polarity
    }
  };
};
var updateCurrentPageValue = (state, action) => {
  const { currentPageValue } = action.payload || {};
  persistLcmsTicHints(state.lcmsDatasetKey, { mzPage: currentPageValue });
  return {
    ...state,
    tic: {
      ...state.tic,
      currentPageValue
    }
  };
};
var updateThresholdValue = (state, action) => {
  const { payload } = action;
  if (payload) {
    const { value } = payload;
    return {
      ...state,
      threshold: {
        isEdit: true,
        value,
        originalValue: _nullishCoalesce(state.threshold.originalValue, () => ( value))
      }
    };
  }
  return state;
};
var resetThresholdValue = (state) => ({
  ...state,
  threshold: {
    isEdit: true,
    value: state.threshold.originalValue,
    originalValue: state.threshold.originalValue
  }
});

// src/reducers/reducer_hplc_ms/index.ts
var initialState21 = {
  uvvis: {
    listWaveLength: null,
    selectedWaveLength: null,
    wavelengthIdx: 0,
    spectraList: [],
    currentSpectrum: null
  },
  ms: {
    positive: { peaks: [], pageValues: [] },
    negative: { peaks: [], pageValues: [] },
    neutral: { peaks: [], pageValues: [] }
  },
  uvvisEditHistory: {
    past: [],
    future: []
  },
  tic: {
    currentPageValue: null,
    polarity: "positive",
    available: {
      positive: false,
      negative: false,
      neutral: false
    },
    positive: {
      data: { x: [], y: [] }
    },
    negative: {
      data: { x: [], y: [] }
    },
    neutral: {
      data: { x: [], y: [] }
    }
  },
  threshold: {
    isEdit: false,
    value: 5,
    originalValue: 5
  },
  lcmsIntegrationsExport: "percent",
  lcmsDatasetKey: null,
  layout: "LC/MS"
};
var clearState = (state) => ({
  ...initialState21,
  lcmsIntegrationsExport: _nullishCoalesce(_optionalChain([state, 'optionalAccess', _306 => _306.lcmsIntegrationsExport]), () => ( initialState21.lcmsIntegrationsExport))
});
var hplcMsReducer = (state = initialState21, action) => {
  switch (action.type) {
    case HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT: {
      const next = normalizeLcmsIntegrationsExport(
        _optionalChain([action, 'access', _307 => _307.payload, 'optionalAccess', _308 => _308.lcmsIntegrationsExport])
      );
      return { ...state, lcmsIntegrationsExport: next };
    }
    case CURVE.SET_ALL_CURVES:
      return updateLcmsData(state, action);
    case HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH:
      return updateWavelength(state, action);
    case HPLC_MS.SELECT_TIC_CURVE:
      return updateTic(state, action);
    case HPLC_MS.UPDATE_CURRENT_PAGE_VALUE:
      return updateCurrentPageValue(state, action);
    case HPLC_MS.UVVIS_UNDO:
      return uvvisUndo(state);
    case HPLC_MS.UVVIS_REDO:
      return uvvisRedo(state);
    case HPLC_MS.UPDATE_HPLCMS_INTEGRATIONS:
      return updateHplcMsIntegrations(state, action);
    case HPLC_MS.UPDATE_HPLCMS_PEAKS:
      return updateHplcMsPeaks(state, action);
    case HPLC_MS.REMOVE_HPLCMS_PEAK:
      return removeHplcMsPeak(state, action);
    case HPLC_MS.CLEAR_INTEGRATION_ALL_HPLCMS:
      return clearIntegrationAllHplcMs(state, action);
    case THRESHOLD.UPDATE_VALUE:
      return updateThresholdValue(state, action);
    case THRESHOLD.RESET_VALUE:
      return resetThresholdValue(state);
    case HPLC_MS.CLEAR_ALL_PEAKS_HPLCMS:
      return clearAllPeaksHplcMs(state, action);
    case HPLC_MS.CLEAR_STATE:
      return clearState(state);
    default:
      return state;
  }
};
var reducer_hplc_ms_default = hplcMsReducer;

// src/reducers/index.ts
var rootReducer = _redux.combineReducers.call(void 0, {
  threshold: reducer_threshold_default,
  editPeak: reducer_edit_peak_default,
  status: reducer_status_default,
  manager: reducer_manager_default,
  layout: reducer_layout_default,
  yInverted: reducer_invert_y_default,
  shift: reducer_shift_default,
  scan: reducer_scan_default,
  forecast: reducer_forecast_default,
  ui: reducer_ui_default,
  submit: reducer_submit_default,
  integration: reducer_integration_default,
  multiplicity: reducer_multiplicity_default,
  simulation: reducer_simulation_default,
  meta: reducer_meta_default,
  jcamp: reducer_jcamp_default,
  wavelength: reducer_wavelength_default,
  cyclicvolta: reducer_voltammetry_default,
  curve: reducer_curve_default,
  axesUnits: reducer_axes_default,
  detector: reducer_detector_default,
  hplcMs: reducer_hplc_ms_default
});
var reducers_default = rootReducer;

// src/sagas/index.ts
var _effects = require('redux-saga/effects');

// src/sagas/saga_edit_peak.ts

var getShift = (state) => state.shift;
var getEditPeak = (state) => state.editPeak.present;
function* addVirtualFactor(action) {
  const originShift = yield _effects.select.call(void 0, getShift);
  const origEPeak = yield _effects.select.call(void 0, getEditPeak);
  const { payload } = action;
  const { curveIdx } = payload;
  const { peaks } = origEPeak;
  let currentOriginPeaks = peaks[curveIdx];
  if (currentOriginPeaks === false || currentOriginPeaks === void 0) {
    currentOriginPeaks = {
      prevOffset: 0,
      pos: [],
      neg: []
    };
  }
  let currentOriginShift = originShift.shifts[curveIdx];
  if (currentOriginShift === false || currentOriginShift === void 0) {
    const shiftNone3 = LIST_SHIFT_1H[0];
    currentOriginShift = {
      ref: shiftNone3,
      peak: false,
      enable: true
    };
  }
  const origRef = currentOriginShift.ref;
  const origApex = currentOriginShift.peak;
  const { prevOffset, pos, neg } = currentOriginPeaks;
  const absOffset = FromManualToOffset(origRef, origApex);
  const relOffset = prevOffset - absOffset;
  const nextPos = VirtalPts(pos, relOffset);
  const nextNeg = VirtalPts(neg, relOffset);
  yield _effects.put.call(void 0, {
    type: EDITPEAK.SHIFT,
    payload: Object.assign({}, payload, {
      // eslint-disable-line
      prevOffset: absOffset,
      pos: nextPos,
      neg: nextNeg
    })
  });
}
var editPeakSagas = [
  _effects.takeEvery.call(void 0, SHIFT.SET_REF, addVirtualFactor),
  _effects.takeEvery.call(void 0, SHIFT.SET_PEAK, addVirtualFactor)
];
var saga_edit_peak_default = editPeakSagas;

// src/sagas/saga_manager.ts

var getLayout2 = (state) => state.layout;
var getCurveSt = (state) => state.curve;
var getIntegrationSt = (state) => state.integration.present;
var defaultEmptyIntegration2 = {
  stack: [],
  refArea: 1,
  refFactor: 1,
  shift: 0,
  edited: false
};
function* resetShift2(action) {
  const curveSt = yield _effects.select.call(void 0, getCurveSt);
  const layout = yield _effects.select.call(void 0, getLayout2);
  const { payload } = action;
  const { curveIdx, listCurves } = curveSt;
  const numberOfCurve = Array.isArray(listCurves) ? listCurves.length : 0;
  yield _effects.put.call(void 0, {
    type: MANAGER.RESETSHIFT,
    payload: Object.assign(
      // eslint-disable-line
      {},
      payload,
      {
        layout,
        curvesInfo: {
          isMultiCurve: numberOfCurve > 0,
          curveIdx,
          numberOfCurve
        }
      }
    )
  });
}
function* resetInitNmr(action) {
  const curveSt = yield _effects.select.call(void 0, getCurveSt);
  const integationSt = yield _effects.select.call(void 0, getIntegrationSt);
  const { curveIdx } = curveSt;
  const { integration, simulation } = action.payload;
  const newArrIntegration = new Array(curveIdx + 1).fill(defaultEmptyIntegration2);
  newArrIntegration[curveIdx] = integration || defaultEmptyIntegration2;
  const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: curveIdx });
  yield _effects.put.call(void 0, {
    type: INTEGRATION.RESET_ALL_RDC,
    payload
  });
  if (simulation) {
    yield _effects.put.call(void 0, {
      type: SIMULATION.RESET_ALL_RDC,
      payload: simulation
    });
  }
}
function* resetInitCommonWithIntergation(action) {
  const curveSt = yield _effects.select.call(void 0, getCurveSt);
  const integationSt = yield _effects.select.call(void 0, getIntegrationSt);
  const { curveIdx } = curveSt;
  const { integration } = action.payload;
  const newArrIntegration = new Array(curveIdx + 1).fill(defaultEmptyIntegration2);
  newArrIntegration[curveIdx] = integration || defaultEmptyIntegration2;
  const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: curveIdx });
  yield _effects.put.call(void 0, {
    type: INTEGRATION.RESET_ALL_RDC,
    payload
  });
}
var managerSagas = [
  _effects.takeEvery.call(void 0, MANAGER.RESETALL, resetShift2),
  _effects.takeEvery.call(void 0, MANAGER.RESET_INIT_NMR, resetInitNmr),
  _effects.takeEvery.call(void 0, MANAGER.RESET_INIT_COMMON_WITH_INTERGATION, resetInitCommonWithIntergation)
];
var saga_manager_default = managerSagas;

// src/sagas/saga_ui.ts


// src/constants/list_graph.ts
var LIST_ROOT_SVG_GRAPH = {
  LINE: "d3Line",
  RECT: "d3Rect",
  MULTI: "d3Multi"
};
var LIST_BRUSH_SVG_GRAPH = {
  LINE: "d3Svg",
  RECT: "d3SvgRect",
  MULTI: "d3SvgMulti"
};
var LIST_HOST_HOOK_CLASS = {
  EDITOR_ROOT: "react-spectrum-editor",
  CMD_BAR: "rse-cmd-bar",
  LCMS_STACK: "rse-lcms-stack",
  LCMS_GRAPH_PANEL: "rse-lcms-graph-panel"
};
var LIST_TIC_POLARITY_LABEL = {
  positive: "Positive",
  negative: "Negative",
  neutral: "Neutral"
};

// src/sagas/saga_lcms_ui.ts

function* lcmsHandleSelectZoomIn({
  payload,
  zoom
}) {
  const { graphIndex } = zoom;
  let lcmsSyncX;
  if ((graphIndex === 0 || graphIndex === 1) && _optionalChain([payload, 'optionalAccess', _309 => _309.xExtent])) {
    lcmsSyncX = graphIndex === 0 ? 1 : 0;
  }
  yield _effects.put.call(void 0, {
    type: UI.SWEEP.SELECT_ZOOMIN,
    payload: {
      graphIndex,
      zoomValue: payload,
      ...lcmsSyncX != null ? { lcmsSyncX } : {}
    }
  });
}
function* lcmsHandleSelectZoomReset() {
  yield _effects.put.call(void 0, {
    type: UI.SWEEP.SELECT_ZOOMRESET,
    payload: { graphIndex: 0 }
  });
  yield _effects.put.call(void 0, {
    type: UI.SWEEP.SELECT_ZOOMRESET,
    payload: { graphIndex: 1 }
  });
}
function* lcmsHandleIntegrationAdd({
  uvvis,
  payload
}) {
  yield _effects.put.call(void 0, {
    type: HPLC_MS.UPDATE_HPLCMS_INTEGRATIONS,
    payload: {
      spectrumId: uvvis.selectedWaveLength,
      integration: payload
    }
  });
}
function* lcmsHandlePeakDelete({
  uvvis,
  payload
}) {
  yield _effects.put.call(void 0, {
    type: HPLC_MS.REMOVE_HPLCMS_PEAK,
    payload: {
      spectrumId: uvvis.selectedWaveLength,
      peak: payload
    }
  });
}
function* lcmsHandleIntegrationRm({
  uvvis,
  payload
}) {
  yield _effects.put.call(void 0, {
    type: HPLC_MS.UPDATE_HPLCMS_INTEGRATIONS,
    payload: {
      spectrumId: uvvis.selectedWaveLength,
      integration: payload,
      remove: true
    }
  });
}

// src/sagas/saga_ui.ts
var getUiState = (state) => state.ui;
var getCurveState = (state) => state.curve;
var getHplcMsState = (state) => state.hplcMs;
var getSubViewZoomActionType = () => UI.SWEEP.SELECT_ZOOMIN_SUBVIEW || UI.SWEEP.SELECT_ZOOMIN;
var calcPeaks = (payload) => {
  const { xExtent, yExtent, dataPks } = payload;
  if (!dataPks) return [];
  const { xL, xU } = xExtent;
  const { yL, yU } = yExtent;
  const peaks = dataPks.filter((p) => xL <= p.x && p.x <= xU && yL <= p.y && p.y <= yU);
  return peaks;
};
var getLayoutState = (state) => state.layout;
function* selectUiSweep(action) {
  const uiState = yield _effects.select.call(void 0, getUiState);
  const { sweepType, zoom } = uiState;
  const { payload } = action;
  const curveState = yield _effects.select.call(void 0, getCurveState);
  const { curveIdx } = curveState;
  const hplcMsState = yield _effects.select.call(void 0, getHplcMsState);
  const { uvvis } = hplcMsState;
  const layoutState = yield _effects.select.call(void 0, getLayoutState);
  switch (sweepType) {
    case LIST_UI_SWEEP_TYPE.ZOOMIN:
      if (layoutState === LIST_LAYOUT.LC_MS && uvvis.listWaveLength) {
        yield* lcmsHandleSelectZoomIn({ payload, zoom });
      } else {
        yield _effects.put.call(void 0, {
          type: UI.SWEEP.SELECT_ZOOMIN,
          payload
        });
      }
      break;
    case LIST_UI_SWEEP_TYPE.ZOOMRESET:
      if (layoutState === LIST_LAYOUT.LC_MS && (_optionalChain([payload, 'optionalAccess', _310 => _310.graphIndex]) === 0 || _optionalChain([payload, 'optionalAccess', _311 => _311.graphIndex]) === 1)) {
        yield* lcmsHandleSelectZoomReset();
      } else {
        yield _effects.put.call(void 0, {
          type: UI.SWEEP.SELECT_ZOOMRESET,
          payload
        });
      }
      break;
    case LIST_UI_SWEEP_TYPE.INTEGRATION_ADD: {
      if (uvvis.selectedWaveLength && layoutState === LIST_LAYOUT.LC_MS) {
        yield* lcmsHandleIntegrationAdd({ uvvis, payload });
      } else {
        yield _effects.put.call(void 0, {
          type: UI.SWEEP.SELECT_INTEGRATION,
          payload: { newData: payload, curveIdx }
        });
      }
      break;
    }
    case LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD: {
      const peaks = calcPeaks(payload);
      if (peaks.length === 0) {
        break;
      }
      const newPayload = { ...payload, peaks };
      yield _effects.put.call(void 0, {
        type: UI.SWEEP.SELECT_INTEGRATION,
        payload: { newData: newPayload, curveIdx }
      });
      yield _effects.put.call(void 0, {
        type: UI.SWEEP.SELECT_MULTIPLICITY,
        payload: { newData: newPayload, curveIdx }
      });
      break;
    }
    default:
      break;
  }
  return null;
}
function* scrollUiWheel(action) {
  const layoutState = yield _effects.select.call(void 0, getLayoutState);
  const { payload } = action;
  if (!_optionalChain([payload, 'optionalAccess', _312 => _312.xExtent]) || !_optionalChain([payload, 'optionalAccess', _313 => _313.yExtent])) return;
  const {
    xExtent,
    yExtent,
    direction,
    brushClass
  } = payload;
  const { yL, yU } = yExtent;
  const [yeL, yeU] = [yL + (yU - yL) * 0.1, yU - (yU - yL) * 0.1];
  const scale = direction ? 0.8 : 1.25;
  let nextExtent = { xExtent: false, yExtent: false };
  let [nyeL, nyeU, h, nytL, nytU] = [0, 1, 1, 0, 1];
  switch (layoutState) {
    case LIST_LAYOUT.IR:
    case LIST_LAYOUT.RAMAN:
      [nyeL, nyeU] = [yeL + (yeU - yeL) * (1 - scale), yeU];
      h = nyeU - nyeL;
      [nytL, nytU] = [nyeL - 0.125 * h, nyeU + 0.125 * h];
      nextExtent = { xExtent, yExtent: { yL: nytL, yU: nytU } };
      break;
    case LIST_LAYOUT.MS:
      [nyeL, nyeU] = [0, yeL + (yeU - yeL) * scale];
      h = nyeU - nyeL;
      [nytL, nytU] = [nyeL - 0.125 * h, nyeU + 0.125 * h];
      nextExtent = { xExtent, yExtent: { yL: nytL, yU: nytU } };
      break;
    case LIST_LAYOUT.UVVIS:
    case LIST_LAYOUT.HPLC_UVVIS:
    case LIST_LAYOUT.TGA:
    case LIST_LAYOUT.DSC:
    case LIST_LAYOUT.XRD:
    default:
      [nyeL, nyeU] = [yeL, yeL + (yeU - yeL) * scale];
      h = nyeU - nyeL;
      [nytL, nytU] = [nyeL - 0.125 * h, nyeU + 0.125 * h];
      nextExtent = { xExtent, yExtent: { yL: nytL, yU: nytU } };
      break;
  }
  if (brushClass === `.${LIST_BRUSH_SVG_GRAPH.RECT}`) {
    yield _effects.put.call(void 0, {
      type: getSubViewZoomActionType(),
      payload: nextExtent
    });
  } else {
    yield _effects.put.call(void 0, {
      type: UI.SWEEP.SELECT_ZOOMIN,
      payload: nextExtent
    });
  }
}
var getUiSweepType = (state) => state.ui.sweepType;
var shouldDisplayLcmsSubViewerAt = ({
  isLcmsLayout,
  payload,
  sourceHint,
  uiSweepType
}) => isLcmsLayout && sourceHint === "lcms_tic" && Number.isFinite(_optionalChain([payload, 'optionalAccess', _314 => _314.x])) && [
  LIST_UI_SWEEP_TYPE.ZOOMIN,
  LIST_UI_SWEEP_TYPE.ZOOMRESET,
  LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT
].includes(uiSweepType);
function* clickUiTarget(action) {
  const {
    payload,
    onPeak,
    voltammetryPeakIdx,
    onPecker,
    sourceHint,
    jcampIdx
  } = action;
  const uiSweepType = yield _effects.select.call(void 0, getUiSweepType);
  const curveState = yield _effects.select.call(void 0, getCurveState);
  const { curveIdx } = curveState;
  const targetCurveIdx = Number.isFinite(jcampIdx) ? jcampIdx : curveIdx;
  const hplcMsState = yield _effects.select.call(void 0, getHplcMsState);
  const { uvvis } = hplcMsState;
  const isLcmsLayout = (yield _effects.select.call(void 0, getLayoutState)) === LIST_LAYOUT.LC_MS;
  if (shouldDisplayLcmsSubViewerAt({
    isLcmsLayout,
    payload,
    sourceHint,
    uiSweepType
  })) {
    yield _effects.put.call(void 0, {
      type: UI.SUB_VIEWER.DISPLAY_VIEWER_AT,
      payload
    });
    return;
  }
  if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_ADD && !onPeak) {
    if (isLcmsLayout) {
      const spectrumId = _optionalChain([hplcMsState, 'optionalAccess', _315 => _315.uvvis, 'optionalAccess', _316 => _316.selectedWaveLength]);
      if (spectrumId == null) return;
      const currentPeaks = _optionalChain([hplcMsState, 'optionalAccess', _317 => _317.uvvis, 'optionalAccess', _318 => _318.currentSpectrum, 'optionalAccess', _319 => _319.peaks]) || [];
      const updatedPeaks = [...currentPeaks, payload];
      yield _effects.put.call(void 0, {
        type: HPLC_MS.UPDATE_HPLCMS_PEAKS,
        payload: {
          spectrumId,
          peaks: updatedPeaks
        }
      });
    } else {
      yield _effects.put.call(void 0, {
        type: EDITPEAK.ADD_POSITIVE,
        payload: { dataToAdd: payload, curveIdx: targetCurveIdx }
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_DELETE && onPeak) {
    if (isLcmsLayout && uvvis.selectedWaveLength) {
      yield* lcmsHandlePeakDelete({ uvvis, payload });
    } else {
      yield _effects.put.call(void 0, {
        type: EDITPEAK.ADD_NEGATIVE,
        payload: { dataToAdd: payload, curveIdx: targetCurveIdx }
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT && onPeak) {
    yield _effects.put.call(void 0, {
      type: SHIFT.SET_PEAK,
      payload: { dataToSet: payload, curveIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_RM && onPeak) {
    if (uvvis.selectedWaveLength && isLcmsLayout) {
      yield* lcmsHandleIntegrationRm({ uvvis, payload });
    } else {
      yield _effects.put.call(void 0, {
        type: INTEGRATION.RM_ONE,
        payload: { dataToRemove: payload, curveIdx: targetCurveIdx }
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM && onPeak) {
    yield _effects.put.call(void 0, {
      type: INTEGRATION.RM_ONE,
      payload: { dataToRemove: payload, curveIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SET_REF && onPeak) {
    yield _effects.put.call(void 0, {
      type: INTEGRATION.SET_REF,
      payload: { refData: payload, curveIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_CLICK && onPeak) {
    const { xExtent, xL, xU } = payload;
    if (xExtent) {
      yield _effects.put.call(void 0, {
        type: MULTIPLICITY.ONE_CLICK_BY_UI,
        payload: { payloadData: xExtent, curveIdx: targetCurveIdx }
      });
    } else if (xL && xU) {
      yield _effects.put.call(void 0, {
        type: MULTIPLICITY.ONE_CLICK_BY_UI,
        payload: { payloadData: { xL, xU }, curveIdx: targetCurveIdx }
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD) {
    yield _effects.put.call(void 0, {
      type: MULTIPLICITY.PEAK_ADD_BY_UI_SAG,
      payload
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM && onPeak) {
    yield _effects.put.call(void 0, {
      type: MULTIPLICITY.PEAK_RM_BY_UI,
      payload
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK && !onPeak) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK && onPeak) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK && !onPeak) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK && onPeak) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.REMOVE_MIN_PEAK,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER && !onPecker) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.ADD_PECKER,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER && onPecker) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.REMOVE_PECKER,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF && onPeak) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.SET_REF,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx }
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT) {
    yield _effects.put.call(void 0, {
      type: UI.SUB_VIEWER.DISPLAY_VIEWER_AT,
      payload
    });
  }
}
var managerSagas2 = [
  _effects.takeEvery.call(void 0, UI.CLICK_TARGET, clickUiTarget),
  _effects.takeEvery.call(void 0, UI.SWEEP.SELECT, selectUiSweep),
  _effects.takeEvery.call(void 0, UI.WHEEL.SCROLL, scrollUiWheel)
];
var saga_ui_default = managerSagas2;

// src/sagas/saga_meta.ts


// src/third_party/peakInterval.ts
var _mlsavitzkygolaygeneralized = require('ml-savitzky-golay-generalized'); var _mlsavitzkygolaygeneralized2 = _interopRequireDefault(_mlsavitzkygolaygeneralized);
var options = {
  sgOptions: {
    windowSize: 9,
    polynomial: 3
  },
  minMaxRatio: 25e-5,
  broadRatio: 0,
  maxCriteria: true,
  smoothY: true,
  realTopDetection: false,
  heightFactor: 0,
  boundaries: false,
  derivativeThreshold: -1
};
var getPeakIntervals = (entity) => {
  const data = entity.spectra[0].data[0];
  const X = data.x;
  const dX = X[1] - X[0];
  const Y = _mlsavitzkygolaygeneralized2.default.call(void 0, data.y, data.x, {
    windowSize: options.sgOptions.windowSize,
    polynomial: options.sgOptions.polynomial,
    derivative: 0
  });
  const dY = _mlsavitzkygolaygeneralized2.default.call(void 0, data.y, data.x, {
    windowSize: options.sgOptions.windowSize,
    polynomial: options.sgOptions.polynomial,
    derivative: 1
  });
  const ddY = _mlsavitzkygolaygeneralized2.default.call(void 0, data.y, data.x, {
    windowSize: options.sgOptions.windowSize,
    polynomial: options.sgOptions.polynomial,
    derivative: 2
  });
  let maxDdy = 0;
  let maxY2 = 0;
  for (let i = 0; i < Y.length; i++) {
    if (Math.abs(ddY[i]) > maxDdy) {
      maxDdy = Math.abs(ddY[i]);
    }
    if (Math.abs(Y[i]) > maxY2) {
      maxY2 = Math.abs(Y[i]);
    }
  }
  let lastMax = null;
  let lastMin = null;
  const minddY = new Array(Y.length - 2);
  const intervalL = new Array(Y.length);
  const intervalR = new Array(Y.length);
  const broadMask = new Array(Y.length - 2);
  let minddYLen = 0;
  let intervalLLen = 0;
  let intervalRLen = 0;
  let broadMaskLen = 0;
  for (let i = 1; i < Y.length - 1; ++i) {
    if (Math.abs(dY[i]) > options.derivativeThreshold) {
      if (dY[i] < dY[i - 1] && dY[i] <= dY[i + 1] || dY[i] <= dY[i - 1] && dY[i] < dY[i + 1]) {
        lastMin = {
          x: X[i],
          index: i
        };
        if (dX > 0 && lastMax !== null) {
          intervalL[intervalLLen++] = lastMax;
          intervalR[intervalRLen++] = lastMin;
        }
      }
      if (dY[i] >= dY[i - 1] && dY[i] > dY[i + 1] || dY[i] > dY[i - 1] && dY[i] >= dY[i + 1]) {
        lastMax = {
          x: X[i],
          index: i
        };
        if (dX < 0 && lastMin !== null) {
          intervalL[intervalLLen++] = lastMax;
          intervalR[intervalRLen++] = lastMin;
        }
      }
    }
    if (ddY[i] < ddY[i - 1] && ddY[i] < ddY[i + 1]) {
      minddY[minddYLen++] = i;
      broadMask[broadMaskLen++] = Math.abs(ddY[i]) <= options.broadRatio * maxDdy;
    }
  }
  return { intervalL, intervalR };
};

// src/sagas/saga_meta.ts
function* updateMetaPeaks(action) {
  const { payload } = action;
  const { intervalL, intervalR } = getPeakIntervals(payload);
  const { observeFrequency, data } = payload.spectra[0];
  const deltaX = Math.abs(data[0].x[0] - data[0].x[1]);
  yield _effects.put.call(void 0, {
    type: META.UPDATE_PEAKS_RDC,
    payload: {
      peaks: {
        intervalL,
        intervalR,
        observeFrequency,
        deltaX
      }
    }
  });
}
function* updateMetaData2(action) {
  yield _effects.put.call(void 0, {
    type: META.UPDATE_META_DATA_RDC,
    payload: {
      dscMetaData: action.payload
    }
  });
}
var metaSagas = [
  _effects.takeEvery.call(void 0, META.UPDATE_PEAKS, updateMetaPeaks),
  _effects.takeEvery.call(void 0, META.UPDATE_META_DATA, updateMetaData2)
];
var saga_meta_default = metaSagas;

// src/sagas/saga_multiplicity.ts


// src/helpers/multiplicity_manual.ts
var isTypeM = (mpyType) => mpyType === "m";
var isTypeBasic = (mpyType) => mpyBasicPatterns.slice(1).indexOf(mpyType) >= 0;
var outputTypeM = (k) => Object.assign({}, k, { mpyType: "m", js: [] });
var outputTypeBasic = (k, mpyType, ivs, freq) => {
  const numIvs = ivs.length || 1;
  const js = [
    freq * ivs.reduce((sum, x) => sum + x) / numIvs
  ];
  return Object.assign({}, k, { mpyType, js });
};
var outputTypeDD = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 2) {
    const js = [
      freq * ivs[0],
      freq * (ivs[0] + ivs[1])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var outputTypeDT = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 4) {
    const js = [
      freq * ivs[0],
      freq * (ivs[1] + ivs[2] + ivs[3])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var outputTypeTD = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 2) {
    const js = [
      freq * ivs[0],
      freq * (ivs[0] + ivs[1])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var outputTypeDQ = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 2) {
    const js = [
      freq * ivs[0],
      freq * (ivs[0] + ivs[1])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var outputTypeQD = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 2) {
    const js = [
      freq * ivs[0],
      freq * (ivs[0] + ivs[1])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var outputTypeDDD = (k, mpyType, ivs, freq) => {
  if (ivs.length >= 3) {
    const js = [
      freq * ivs[0],
      freq * (ivs[0] + ivs[1]),
      freq * (ivs[0] + ivs[1] + ivs[2] + ivs[3])
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};
var calcMpyManual = (k, mpyType, metaSt) => {
  const { observeFrequency } = metaSt.peaks;
  const freq = observeFrequency || 1;
  const ivs = getInterval(k.peaks);
  if (ivs.length === 0) return Object.assign({}, k, { mpyType, js: [] });
  if (isTypeM(mpyType)) return outputTypeM(k);
  if (isTypeBasic(mpyType)) return outputTypeBasic(k, mpyType, ivs, freq);
  if (mpyType === "dd") return outputTypeDD(k, mpyType, ivs, freq);
  if (mpyType === "dt") return outputTypeDT(k, mpyType, ivs, freq);
  if (mpyType === "td") return outputTypeTD(k, mpyType, ivs, freq);
  if (mpyType === "dq") return outputTypeDQ(k, mpyType, ivs, freq);
  if (mpyType === "qd") return outputTypeQD(k, mpyType, ivs, freq);
  if (mpyType === "ddd") return outputTypeDDD(k, mpyType, ivs, freq);
  return Object.assign({}, k, { mpyType, js: [] });
};

// src/sagas/saga_multiplicity.ts
var getMetaSt = (state) => state.meta;
var getCurveSt2 = (state) => state.curve;
var getMultiplicitySt = (state) => state.multiplicity.present;
var defaultEmptyMultiplicity2 = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false
};
function* selectMpy(action) {
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const { newData, curveIdx } = action.payload;
  const { multiplicities } = mpySt;
  let selectedMulti = multiplicities[curveIdx];
  if (selectedMulti === false || selectedMulti === void 0) {
    selectedMulti = {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false
    };
  }
  const { xExtent, yExtent, dataPks } = newData;
  const { shift, stack } = selectedMulti;
  const { xL, xU } = xExtent;
  const { yL, yU } = yExtent;
  let peaks = dataPks.filter((p) => xL <= p.x && p.x <= xU && yL <= p.y && p.y <= yU);
  peaks = peaks.map((pk) => ({ x: pk.x + shift, y: pk.y }));
  const newXExtemt = { xL: xL + shift, xU: xU + shift };
  const coupling = calcMpyCoup(peaks, metaSt);
  const m = {
    peaks,
    xExtent: newXExtemt,
    yExtent,
    mpyType: coupling.type,
    js: coupling.js
  };
  const newStack = [...stack, m];
  const newSelectedMulti = Object.assign(
    // eslint-disable-line
    {},
    selectedMulti,
    { stack: newStack, smExtext: newXExtemt }
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  const payload = Object.assign(
    // eslint-disable-line
    {},
    mpySt,
    { multiplicities: newMultiplicities, selectedIdx: curveIdx }
  );
  yield _effects.put.call(void 0, {
    type: UI.SWEEP.SELECT_MULTIPLICITY_RDC,
    payload
  });
}
function* addUiPeakToStack(action) {
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];
  const { shift, stack, smExtext } = selectedMulti;
  let { x, y } = action.payload;
  if (!x || !y) return;
  x += shift;
  const newPeak = { x, y };
  const { xL, xU } = smExtext;
  if (x < xL || xU < x) return;
  let isDuplicate = false;
  const newStack = stack.map((k) => {
    if (k.xExtent.xL === xL && k.xExtent.xU === xU) {
      const existXs = k.peaks.map((pk) => pk.x);
      if (existXs.indexOf(newPeak.x) >= 0) {
        isDuplicate = true;
        return k;
      }
      const newPks = [...k.peaks, newPeak];
      const coupling = calcMpyCoup(newPks, metaSt);
      return Object.assign(
        // eslint-disable-line
        {},
        k,
        {
          peaks: newPks,
          mpyType: coupling.type,
          js: coupling.js
        }
      );
    }
    return k;
  });
  if (isDuplicate) return;
  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities });
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.PEAK_ADD_BY_UI_RDC,
    payload
  });
}
var rmPeakFromStack = (action, metaSt, mpySt, curveIdx = 0) => {
  const { peak, xExtent } = action.payload;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];
  const { stack } = selectedMulti;
  let newStack = stack.map((k) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      const newPks = k.peaks.filter((pk) => pk.x !== peak.x);
      const coupling = calcMpyCoup(newPks, metaSt);
      return Object.assign(
        // eslint-disable-line
        {},
        k,
        {
          peaks: newPks,
          mpyType: coupling.type,
          js: coupling.js
        }
      );
    }
    return k;
  });
  newStack = newStack.filter((k) => k.peaks.length !== 0);
  if (newStack.length === 0) {
    const newSelectedMulti2 = Object.assign({}, selectedMulti, { stack: newStack, smExtext: false });
    multiplicities[curveIdx] = newSelectedMulti2;
    return Object.assign({}, mpySt, { multiplicities });
  }
  const noSmExtext = newStack.map((k) => k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU ? 1 : 0).reduce((a, s) => a + s) === 0;
  const newSmExtext = noSmExtext ? newStack[0].xExtent : xExtent;
  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack, smExtext: newSmExtext });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, mpySt, { multiplicities: newMultiplicities });
};
function* rmPanelPeakFromStack(action) {
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const { curveIdx } = curveSt;
  const payload = rmPeakFromStack(action, metaSt, mpySt, curveIdx);
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.PEAK_RM_BY_PANEL_RDC,
    payload
  });
}
function* rmUiPeakFromStack(action) {
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];
  const peak = action.payload;
  const xExtent = selectedMulti.smExtext;
  const newAction = Object.assign({}, action, { payload: { peak, xExtent } });
  const payload = rmPeakFromStack(newAction, metaSt, mpySt, curveIdx);
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.PEAK_RM_BY_UI_RDC,
    payload
  });
}
function* resetInitNmr2(action) {
  const { multiplicity } = action.payload;
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const { curveIdx } = curveSt;
  const newMultiplicities = new Array(curveIdx + 1).fill(defaultEmptyMultiplicity2);
  newMultiplicities[curveIdx] = multiplicity || defaultEmptyMultiplicity2;
  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities, selectedIdx: curveIdx });
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.RESET_ALL_RDC,
    payload
  });
}
function* resetOne(action) {
  const xExtent = action.payload;
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];
  const { stack } = selectedMulti;
  const newStack = stack.map((k) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      const { peaks } = k;
      const coupling = calcMpyCoup(peaks, metaSt);
      return Object.assign(
        // eslint-disable-line
        {},
        k,
        {
          peaks,
          mpyType: coupling.type,
          js: coupling.js
        }
      );
    }
    return k;
  });
  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities });
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.RESET_ONE_RDC,
    payload
  });
}
function* selectMpyType(action) {
  const mpySt = yield _effects.select.call(void 0, getMultiplicitySt);
  const metaSt = yield _effects.select.call(void 0, getMetaSt);
  const curveSt = yield _effects.select.call(void 0, getCurveSt2);
  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];
  const { mpyType, xExtent } = action.payload;
  const { stack } = selectedMulti;
  const newStack = stack.map((k) => {
    const isTargetStack = k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU;
    if (isTargetStack) return calcMpyManual(k, mpyType, metaSt);
    return k;
  });
  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities });
  yield _effects.put.call(void 0, {
    type: MULTIPLICITY.TYPE_SELECT_RDC,
    payload
  });
}
var multiplicitySagas = [
  _effects.takeEvery.call(void 0, UI.SWEEP.SELECT_MULTIPLICITY, selectMpy),
  _effects.takeEvery.call(void 0, MULTIPLICITY.PEAK_ADD_BY_UI_SAG, addUiPeakToStack),
  _effects.takeEvery.call(void 0, MULTIPLICITY.PEAK_RM_BY_PANEL, rmPanelPeakFromStack),
  _effects.takeEvery.call(void 0, MULTIPLICITY.PEAK_RM_BY_UI, rmUiPeakFromStack),
  _effects.takeEvery.call(void 0, MULTIPLICITY.TYPE_SELECT, selectMpyType),
  _effects.takeEvery.call(void 0, MULTIPLICITY.RESET_ONE, resetOne),
  _effects.takeEvery.call(void 0, MANAGER.RESET_INIT_NMR, resetInitNmr2)
];
var saga_multiplicity_default = multiplicitySagas;

// src/sagas/saga_multi_entities.ts

var getLayoutSt = (state) => state.layout;
var getCurveSt3 = (state) => state.curve;
var getIntegrationSt2 = (state) => state.integration.present;
var getMultiplicitySt2 = (state) => state.multiplicity.present;
function getMaxMinPeak(curve) {
  return curve.maxminPeak;
}
function* setCyclicVoltametry(action) {
  const curveSt = yield _effects.select.call(void 0, getCurveSt3);
  const { listCurves } = curveSt;
  if (listCurves) {
    yield _effects.put.call(void 0, {
      type: CYCLIC_VOLTA_METRY.RESETALL,
      payload: null
    });
    const numberOfCurves = listCurves.length;
    if (numberOfCurves <= 0) {
      return;
    }
    const firstCurve = listCurves[0];
    const { layout } = firstCurve;
    if (layout !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) {
      return;
    }
    const cvSt = yield _effects.select.call(void 0, (state) => state.cyclicvolta);
    const { feature } = firstCurve;
    if (feature) {
      const { weAreaValue, weAreaUnit, currentMode } = feature;
      if (typeof weAreaUnit === "string" && weAreaUnit.length > 0) {
        const unit = weAreaUnit.replace("^2", "\xB2");
        yield _effects.put.call(void 0, { type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT, payload: { unit } });
      } else {
        yield _effects.put.call(void 0, { type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT, payload: { unit: "cm\xB2" } });
      }
      if (weAreaValue !== void 0 && weAreaValue !== null) {
        let numeric = null;
        if (typeof weAreaValue === "string") {
          const parsed = parseFloat(weAreaValue);
          if (!Number.isNaN(parsed)) numeric = parsed;
        } else if (Number.isFinite(weAreaValue)) {
          numeric = weAreaValue;
        }
        if (Number.isFinite(numeric)) {
          yield _effects.put.call(void 0, { type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE, payload: { value: numeric } });
        } else {
          yield _effects.put.call(void 0, { type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE, payload: { value: 1 } });
        }
      }
      if (typeof currentMode === "string" && currentMode.length > 0) {
        const wantDensity = currentMode.toUpperCase() === "DENSITY";
        if (!!cvSt.useCurrentDensity !== wantDensity) {
          yield _effects.put.call(void 0, { type: CYCLIC_VOLTA_METRY.TOGGLE_DENSITY, payload: null });
        }
      }
    }
    for (let index = 0; index < listCurves.length; index++) {
      const curve = listCurves[index];
      const maxminPeak = getMaxMinPeak(curve);
      yield _effects.put.call(void 0, {
        type: CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS,
        payload: index
      });
      for (let pidx = 0; pidx < maxminPeak.max.length; pidx++) {
        const maxPeak = maxminPeak.max[pidx];
        yield _effects.put.call(void 0, {
          type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
          payload: { peak: maxPeak, index: pidx, jcampIdx: index }
        });
        const minPeak = maxminPeak.min[pidx];
        yield _effects.put.call(void 0, {
          type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
          payload: { peak: minPeak, index: pidx, jcampIdx: index }
        });
        const pecker = maxminPeak.pecker[pidx];
        yield _effects.put.call(void 0, {
          type: CYCLIC_VOLTA_METRY.ADD_PECKER,
          payload: { peak: pecker, index: pidx, jcampIdx: index }
        });
      }
      const { refIndex } = maxminPeak;
      if (refIndex > -1) {
        yield _effects.put.call(void 0, {
          type: CYCLIC_VOLTA_METRY.SELECT_REF_PEAK,
          payload: { index: refIndex, jcampIdx: index, checked: true }
        });
      }
    }
  }
}
function* setCyclicVoltametryRef(action) {
  const layoutSt = yield _effects.select.call(void 0, getLayoutSt);
  if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) {
    return;
  }
  const curveSt = yield _effects.select.call(void 0, getCurveSt3);
  const { curveIdx } = curveSt;
  yield _effects.put.call(void 0, {
    type: CYCLIC_VOLTA_METRY.SET_REF,
    payload: { jcampIdx: curveIdx }
  });
}
function* setInitShifts() {
  const curveSt = yield _effects.select.call(void 0, getCurveSt3);
  const { listCurves } = curveSt;
  if (!listCurves || listCurves.length <= 1) {
    return;
  }
  const layoutSt = yield _effects.select.call(void 0, getLayoutSt);
  const numberOfCurve = listCurves.length;
  for (let index = 0; index < listCurves.length; index += 1) {
    const { feature } = listCurves[index];
    if (feature) {
      yield _effects.put.call(void 0, {
        type: MANAGER.RESETSHIFT,
        payload: {
          ...feature,
          // Resolve the solvent against the curve's own layout; the global
          // layout may belong to a different nucleus (e.g. 1H vs 13C names).
          layout: _optionalChain([feature, 'access', _320 => _320.operation, 'optionalAccess', _321 => _321.layout]) || layoutSt,
          curvesInfo: {
            isMultiCurve: true,
            curveIdx: index,
            numberOfCurve
          }
        }
      });
    }
  }
}
function* setInitIntegrations(action) {
  const curveSt = yield _effects.select.call(void 0, getCurveSt3);
  const { listCurves } = curveSt;
  if (listCurves) {
    for (let index = 0; index < listCurves.length; index++) {
      const integationSt = yield _effects.select.call(void 0, getIntegrationSt2);
      const multiplicitySt = yield _effects.select.call(void 0, getMultiplicitySt2);
      const curve = listCurves[index];
      const { integration, multiplicity } = curve;
      if (integration) {
        const { integrations } = integationSt;
        const newArrIntegration = [...integrations];
        if (index < newArrIntegration.length) {
          newArrIntegration[index] = integration;
        } else {
          newArrIntegration.push(integration);
        }
        const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: index });
        yield _effects.put.call(void 0, {
          type: INTEGRATION.RESET_ALL_RDC,
          payload
        });
      }
      if (multiplicity) {
        const { multiplicities } = multiplicitySt;
        const newArrMultiplicities = [...multiplicities];
        if (index < newArrMultiplicities.length) {
          newArrMultiplicities[index] = multiplicity;
        } else {
          newArrMultiplicities.push(multiplicity);
        }
        const payload = Object.assign({}, multiplicitySt, { multiplicities: newArrMultiplicities, selectedIdx: index });
        yield _effects.put.call(void 0, {
          type: MULTIPLICITY.RESET_ALL_RDC,
          payload
        });
      }
    }
  }
}
function* setCurveSimulation(action) {
  const layoutSt = yield _effects.select.call(void 0, getLayoutSt);
  if (!format_default.isNmrLayout(layoutSt)) return;
  const { listCurves, curveIdx } = yield _effects.select.call(void 0, getCurveSt3);
  if (!Array.isArray(listCurves) || listCurves.length < 2) return;
  const curve = listCurves[curveIdx];
  yield _effects.put.call(void 0, {
    type: SIMULATION.RESET_ALL_RDC,
    payload: curve && curve.simulation || { nmrSimPeaks: [] }
  });
}
var multiEntitiesSagas = [
  _effects.takeEvery.call(void 0, CURVE.SET_ALL_CURVES, setCyclicVoltametry),
  _effects.takeEvery.call(void 0, CURVE.SET_ALL_CURVES, setInitShifts),
  _effects.takeEvery.call(void 0, CURVE.SET_ALL_CURVES, setInitIntegrations),
  _effects.takeEvery.call(void 0, CURVE.SET_ALL_CURVES, setCurveSimulation),
  _effects.takeEvery.call(void 0, CURVE.SELECT_WORKING_CURVE, setCurveSimulation),
  _effects.takeEvery.call(void 0, CYCLIC_VOLTA_METRY.SET_FACTOR, setCyclicVoltametryRef)
];
var saga_multi_entities_default = multiEntitiesSagas;

// src/sagas/index.ts
function* rootSaga() {
  yield _effects.all.call(void 0, [
    ...saga_edit_peak_default,
    ...saga_manager_default,
    ...saga_ui_default,
    ...saga_meta_default,
    ...saga_multiplicity_default,
    ...saga_multi_entities_default
  ]);
}

// src/layer_init.tsx
var _react = require('react'); var _react2 = _interopRequireDefault(_react);



// src/actions/submit.ts
var toggleIsAscend = () => ({
  type: SUBMIT.TOGGLE_IS_ASCEND,
  payload: false
});
var toggleIsIntensity = () => ({
  type: SUBMIT.TOGGLE_IS_INTENSITY,
  payload: false
});
var updateOperation2 = (payload) => ({
  type: SUBMIT.UPDATE_OPERATION,
  payload
});
var updateDecimal = (payload) => ({
  type: SUBMIT.UPDATE_DECIMAL,
  payload
});

// src/actions/layout.ts
var updateLayout = (payload) => ({
  type: LAYOUT.UPDATE,
  payload
});

// src/actions/invert_y.ts
var toggleInvertY = () => ({
  type: INVERT_Y.TOGGLE,
  payload: null
});
var seedInvertY = (payload) => ({
  type: INVERT_Y.SEED,
  payload
});

// src/actions/manager.ts
var resetAll5 = (payload) => ({
  type: MANAGER.RESETALL,
  payload
});
var resetInitCommon2 = (payload) => ({
  type: MANAGER.RESET_INIT_COMMON,
  payload
});
var resetInitNmr3 = (payload) => ({
  type: MANAGER.RESET_INIT_NMR,
  payload
});
var resetInitMs = (payload) => ({
  type: MANAGER.RESET_INIT_MS,
  payload
});
var resetInitCommonWithIntergation2 = (payload) => ({
  type: MANAGER.RESET_INIT_COMMON_WITH_INTERGATION,
  payload
});
var resetDetector = () => ({
  type: MANAGER.RESET_DETECTOR
});
var resetMultiplicity = () => ({
  type: MANAGER.RESET_MULTIPLICITY
});

// src/actions/meta.ts
var updateMetaPeaks2 = (payload) => ({
  type: META.UPDATE_PEAKS,
  payload
});
var updateDSCMetaData = (payload) => ({
  type: META.UPDATE_META_DATA,
  payload
});

// src/actions/jcamp.ts
var addOthers2 = (payload) => ({
  type: JCAMP.ADD_OTHERS,
  payload
});
var rmOthersOne2 = (payload) => ({
  type: JCAMP.RM_OTHERS_ONE,
  payload
});
var toggleShow2 = (payload) => ({
  type: JCAMP.TOGGLE_SHOW,
  payload
});

// src/layer_prism.tsx



var _Grid = require('@mui/material/Grid'); var _Grid2 = _interopRequireDefault(_Grid);

// src/components/panel/index.tsx

var _classnames = require('classnames'); var _classnames2 = _interopRequireDefault(_classnames);





var _styles = require('@mui/material/styles');

// src/components/panel/info.tsx



var _reactsvgfilezoompan = require('@complat/react-svg-file-zoom-pan'); var _reactsvgfilezoompan2 = _interopRequireDefault(_reactsvgfilezoompan);
var _reactquill = require('react-quill'); var _reactquill2 = _interopRequireDefault(_reactquill);






var _ExpandMore = require('@mui/icons-material/ExpandMore'); var _ExpandMore2 = _interopRequireDefault(_ExpandMore);

// src/helpers/with_styles.tsx

var _cache = require('@emotion/cache'); var _cache2 = _interopRequireDefault(_cache);




var _react3 = require('@emotion/react');

var _jsxruntime = require('react/jsx-runtime');
var EMPTY_THEME = {};
var rseCache = null;
var getRseCache = () => {
  if (typeof document === "undefined") return null;
  if (!rseCache) {
    rseCache = _cache2.default.call(void 0, { key: "rse", prepend: false });
  }
  return rseCache;
};
var areClassesInserted = (cache, classes) => {
  const prefix = `${cache.key}-`;
  return Object.values(classes).every((cls) => cls.startsWith(prefix) && cache.inserted[cls.slice(prefix.length)] !== void 0);
};
var mergeClasses = (base, overrides) => {
  if (!overrides) return base;
  const merged = { ...base };
  Object.keys(overrides).forEach((key) => {
    const val = overrides[key];
    if (!val) return;
    merged[key] = merged[key] ? `${merged[key]} ${val}` : val;
  });
  return merged;
};
var isShallowEqualTheme = (a, b) => {
  if (!a) return false;
  if (a === b) return true;
  const aRec = a;
  const bRec = b;
  const keysA = Object.keys(aRec);
  const keysB = Object.keys(bRec);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(bRec, k) && aRec[k] === bRec[k]);
};
var withStyles = (stylesOrCreator) => {
  const staticStyleMap = typeof stylesOrCreator === "function" ? null : stylesOrCreator;
  const themeCache = /* @__PURE__ */ new WeakMap();
  let lastTheme = null;
  let lastClasses = null;
  let staticClasses = null;
  return (Component) => {
    const WithEmotionStyles = _react2.default.forwardRef((props, ref) => {
      const theme2 = _styles.useTheme.call(void 0, );
      const outerCache = _react3.__unsafe_useEmotionCache.call(void 0, );
      const activeCache = getRseCache();
      const refProps = ref ? { ref } : {};
      const cacheKeyTheme = theme2 && typeof theme2 === "object" ? theme2 : EMPTY_THEME;
      const renderWithCss = (css) => {
        let computedClasses = staticStyleMap ? staticClasses : themeCache.get(cacheKeyTheme);
        if (!computedClasses && !staticStyleMap && lastClasses && isShallowEqualTheme(lastTheme, cacheKeyTheme)) {
          computedClasses = lastClasses;
          themeCache.set(cacheKeyTheme, lastClasses);
        }
        if (!computedClasses || activeCache && !areClassesInserted(activeCache, computedClasses)) {
          const styleMap = staticStyleMap || stylesOrCreator(theme2);
          const nextClasses = {};
          Object.keys(styleMap || {}).forEach((key) => {
            nextClasses[key] = css(styleMap[key]);
          });
          computedClasses = nextClasses;
          if (staticStyleMap) {
            staticClasses = nextClasses;
          } else {
            themeCache.set(cacheKeyTheme, nextClasses);
            lastTheme = cacheKeyTheme;
            lastClasses = nextClasses;
          }
        }
        const classes = mergeClasses(computedClasses, props.classes);
        const mergedProps = { ...refProps, ...props, classes };
        const element = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Component, { ...mergedProps });
        return outerCache ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _react3.CacheProvider, { value: outerCache, children: element }) : element;
      };
      const content2 = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _react3.ClassNames, { children: ({ css }) => renderWithCss(css) });
      return activeCache ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _react3.CacheProvider, { value: activeCache, children: content2 }) : content2;
    });
    WithEmotionStyles.displayName = `WithStyles(${Component.displayName || Component.name || "Component"})`;
    return WithEmotionStyles;
  };
};
var with_styles_default = withStyles;

// src/components/panel/info.tsx

var ELECTRON_MASS = 548579909065e-15;
var styles = () => ({
  chip: {
    margin: "1px 0 1px 0"
  },
  panel: {
    backgroundColor: "#eee",
    display: "table-row"
  },
  panelSummary: {
    backgroundColor: "#eee",
    height: 32
  },
  subSectionHeader: {
    backgroundColor: "#eee",
    height: 32,
    lineHeight: "32px",
    paddingLeft: 10,
    textAlign: "left",
    fontWeight: "bold",
    fontSize: "0.8rem",
    fontFamily: "Helvetica",
    borderTop: "1px solid #dcdcdc",
    color: "rgba(0, 0, 0, 0.87)"
  },
  // No height cap: the enclosing `panels` is the one vertical scroll container. Width is
  // another matter - `panels` sets `overflowX: hidden`, so anything wider than the column
  // would be cut off; scroll it sideways here instead.
  panelDetail: {
    backgroundColor: "#fff",
    overflowX: "auto"
  },
  table: {
    width: "auto"
  },
  rowRoot: {
    border: "1px solid #eee",
    height: 36,
    lineHeight: "36px",
    overflow: "hidden",
    paddingLeft: 24,
    textAlign: "left"
  },
  rowOdd: {
    backgroundColor: "#fff",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  rowEven: {
    backgroundColor: "#fafafa",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  rowOddSim: {
    backgroundColor: "#fff",
    height: "auto",
    minHeight: 36,
    lineHeight: "24px",
    overflow: "visible",
    overflowWrap: "anywhere"
  },
  simPlaceholder: {
    color: "rgba(0, 0, 0, 0.54)",
    fontStyle: "italic"
  },
  tHead: {
    fontWeight: "bold",
    float: "left",
    fontSize: "0.8rem",
    fontFamily: "Helvetica"
  },
  tTxt: {
    fontSize: "0.8rem",
    fontFamily: "Helvetica",
    marginRight: 3
  },
  quill: {
    fontSize: "0.8rem",
    fontFamily: "Helvetica",
    textAlign: "left"
  },
  quillContainer: {
    margin: "10px 10px",
    backgroundColor: "#fff",
    "& .ql-container": {
      border: "none"
    },
    "& .ql-editor": {
      minHeight: "60px"
    },
    "& .ql-editor.ql-blank::before": {
      fontStyle: "normal",
      color: "rgba(0, 0, 0, 0.54)"
    }
  }
});
var simTitle = () => "Simulated signals from NMRshiftDB";
var simContent = (nmrSimPeaks) => {
  if (!Array.isArray(nmrSimPeaks) || nmrSimPeaks.length === 0) return "";
  return [...nmrSimPeaks].sort((a, b) => a - b).map((x) => Number(x).toFixed(2)).join(", ");
};
var simPlaceholder = () => "No simulated signals available.";
var normalizeQuillValue = (val) => {
  if (!val) return "";
  if (val === "<p><br></p>" || val === "<p></p>") return "";
  return val;
};
var formatMsExactMass = (exactMass) => {
  const neutralMass = parseFloat(exactMass);
  if (Number.isNaN(neutralMass)) return null;
  return (neutralMass - ELECTRON_MASS).toFixed(6);
};
var chemSubStyle = {
  fontSize: "0.85em",
  position: "relative",
  top: "0.24em",
  lineHeight: 1
};
var renderReadableSubscript = (txt = "") => {
  if (typeof txt !== "string") return txt;
  const regex = /([A-Za-z])(\d+)/g;
  if (!regex.test(txt)) return txt;
  regex.lastIndex = 0;
  const parts = [];
  let cursor = 0;
  let match = regex.exec(txt);
  while (match) {
    const [raw, prefix, digits] = match;
    const at = match.index;
    if (at > cursor) parts.push(txt.slice(cursor, at));
    parts.push(prefix);
    parts.push(
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: chemSubStyle, children: digits }, `${at}-${digits}`)
    );
    cursor = at + raw.length;
    match = regex.exec(txt);
  }
  if (cursor < txt.length) parts.push(txt.slice(cursor));
  return parts;
};
var handleDescriptionChanged = (content2, delta, source, editor, onDescriptionChanged) => {
  if (!onDescriptionChanged) return;
  onDescriptionChanged(normalizeQuillValue(content2), delta, source, editor);
};
var SECData = ({
  classes,
  layout,
  detector = "",
  secData
}) => {
  if (format_default.isSECLayout(layout) && secData) {
    const {
      d,
      mn,
      mp,
      mw
    } = secData;
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Detector: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: detector })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowEven), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "D: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: d })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "MN: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: mn })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowEven), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "MP: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: mp })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "MW: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: mw })
      ] })
    ] });
  }
  return null;
};
var DSCData = ({
  classes,
  layout,
  dscMetaData,
  updateAction
}) => {
  if (format_default.isDSCLayout(layout) && dscMetaData !== void 0) {
    const {
      meltingPoint,
      tg
    } = dscMetaData;
    const onChange = (e) => {
      const { name, value } = e.target;
      const dataToUpdate = { meltingPoint, tg };
      dataToUpdate[name] = value;
      updateAction(dataToUpdate);
    };
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Melting Point: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "text", name: "meltingPoint", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), value: meltingPoint, onChange })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowEven), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "TG: " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "text", name: "tg", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), value: tg, onChange })
      ] })
    ] });
  }
  return null;
};
var lcmsAucLines = (hplcMsSt) => {
  const spectraList = _optionalChain([hplcMsSt, 'optionalAccess', _322 => _322.uvvis, 'optionalAccess', _323 => _323.spectraList]) || [];
  const listWaveLength = _optionalChain([hplcMsSt, 'optionalAccess', _324 => _324.uvvis, 'optionalAccess', _325 => _325.listWaveLength]) || [];
  return spectraList.flatMap((spectrum, idx) => {
    const integrations = _optionalChain([spectrum, 'optionalAccess', _326 => _326.integrations]) || [];
    if (integrations.length === 0) return [];
    const areaOf = (integ) => _nullishCoalesce(_nullishCoalesce(integ.absoluteArea, () => ( integ.area)), () => ( 0));
    const sumArea = integrations.reduce(
      (sum, integ) => sum + areaOf(integ),
      0
    );
    const values = integrations.map((integ) => {
      const area3 = areaOf(integ);
      const percent = sumArea > 0 ? (area3 * 100 / sumArea).toFixed(2) : "0.00";
      return `${area3.toFixed(2)} (${percent}%)`;
    });
    return [`[${listWaveLength[idx]} nm]: ${values.join(", ")}`];
  });
};
var InfoPanel = ({
  classes,
  expand,
  feature,
  integration,
  editorOnly,
  molSvg,
  descriptions,
  layoutSt,
  simulationSt,
  shiftSt,
  curveSt,
  exactMass,
  onExpand,
  canChangeDescription,
  onDescriptionChanged,
  detectorSt,
  metaSt,
  updateDSCMetaDataAct,
  entities,
  hplcMsSt
}) => {
  if (!feature) return null;
  const msExactMass = format_default.isMsLayout(layoutSt) && exactMass ? formatMsExactMass(exactMass) : null;
  const {
    title,
    observeFrequency,
    solventName,
    secData
  } = feature;
  const parsedObserveFrequency = parseInt(String(observeFrequency), 10);
  const { dscMetaData } = metaSt;
  const { curveIdx } = curveSt;
  const { curves = [] } = detectorSt || {};
  const currentEntity = Array.isArray(entities) ? entities[curveIdx] : null;
  const entityTitle = _optionalChain([currentEntity, 'optionalAccess', _327 => _327.entity, 'optionalAccess', _328 => _328.title]) || _optionalChain([currentEntity, 'optionalAccess', _329 => _329.title]) || _optionalChain([currentEntity, 'optionalAccess', _330 => _330.spectra, 'optionalAccess', _331 => _331[0], 'optionalAccess', _332 => _332.title]) || _optionalChain([currentEntity, 'optionalAccess', _333 => _333.entity, 'optionalAccess', _334 => _334.spectra, 'optionalAccess', _335 => _335[0], 'optionalAccess', _336 => _336.title]) || "";
  const displayTitle = title || entityTitle;
  const getSelectedDetectorForCurve = (_detectorSt, targetCurveIdx) => {
    const targetCurve = curves.find((curve) => curve.curveIdx === targetCurveIdx);
    return _optionalChain([targetCurve, 'optionalAccess', _337 => _337.selectedDetector, 'optionalAccess', _338 => _338.name]) || "";
  };
  let selectedDetector = getSelectedDetectorForCurve(detectorSt, curveIdx);
  if (!selectedDetector && feature.detector) {
    selectedDetector = feature.detector;
  }
  const { shifts } = shiftSt;
  const selectedShift = shifts[curveIdx];
  let showSolvName = solventName;
  const shiftName = _optionalChain([selectedShift, 'optionalAccess', _339 => _339.ref, 'optionalAccess', _340 => _340.name]);
  if (shiftName && shiftName !== "- - -") {
    showSolvName = shiftName;
  }
  let originStack = null;
  if (integration) {
    originStack = integration.originStack;
  }
  const simulatedSignals = simContent(simulationSt.nmrSimPeaks);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Accordion,
    {
      "data-testid": "PanelInfo",
      expanded: expand,
      onChange: onExpand,
      disableGutters: true,
      sx: {
        "&.MuiAccordion-root.Mui-expanded": { margin: 0 },
        "&:before": { display: "none" }
      },
      TransitionProps: { unmountOnExit: true },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.AccordionSummary,
          {
            expandIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {}),
            className: _classnames2.default.call(void 0, classes.panelSummary),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { className: "txt-panel-header", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Info" }) })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.panelDetail), children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Title : " }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: displayTitle })
          ] }),
          format_default.isNmrLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowEven), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Freq : " }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: Number.isFinite(parsedObserveFrequency) ? `${parsedObserveFrequency} MHz` : " - " })
          ] }) : null,
          format_default.isNmrLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Solv : " }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: renderReadableSubscript(showSolvName) })
          ] }) : null,
          msExactMass ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOdd), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Exact mass (M+): " }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: `${msExactMass} g/mol` })
          ] }) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SECData, { classes, layout: layoutSt, detector: selectedDetector, secData }),
          !molSvg ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _reactsvgfilezoompan2.default,
            {
              svg: molSvg,
              duration: 300,
              resize: true
            }
          ),
          format_default.isHplcUvVisLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOddSim), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Area under curve (AUC):" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tTxtSim, "txt-sv-panel-txt"), children: format_default.formatHplcAucPanel(integration, feature) })
          ] }) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DSCData, { classes, layout: layoutSt, dscMetaData, updateAction: updateDSCMetaDataAct }),
          !format_default.isCyclicVoltaLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.subSectionHeader, children: "Content" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.quillContainer, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _reactquill2.default,
              {
                className: _classnames2.default.call(void 0, classes.quill, "card-sv-quill"),
                value: normalizeQuillValue(descriptions),
                placeholder: canChangeDescription ? "Peaks will be written here..." : void 0,
                readOnly: !canChangeDescription,
                modules: { toolbar: false },
                onChange: (content2, delta, source, editor) => handleDescriptionChanged(content2, delta, source, editor, onDescriptionChanged)
              }
            ) })
          ] }) : null,
          !editorOnly && format_default.isNmrLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.subSectionHeader, children: simTitle() }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOddSim), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                className: _classnames2.default.call(void 0, 
                  classes.tTxt,
                  classes.tTxtSim,
                  !simulatedSignals && classes.simPlaceholder,
                  "txt-sv-panel-txt"
                ),
                children: simulatedSignals || simPlaceholder()
              }
            ) })
          ] }) : null
        ] }),
        format_default.isLCMsLayout(layoutSt) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.rowRoot, classes.rowOddSim), children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, classes.tHead, "txt-sv-panel-txt"), children: "Area under curve (AUC):" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "div",
            {
              className: _classnames2.default.call(void 0, classes.tTxt, classes.tTxtSim, "txt-sv-panel-txt"),
              style: {
                maxHeight: "80px",
                overflowY: "auto",
                overflowX: "hidden",
                wordBreak: "break-word",
                marginBottom: "100px"
              },
              children: [format_default.formatHplcAucPanel(integration, feature), ...lcmsAucLines(hplcMsSt)].filter(Boolean).map((line8, idx) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: line8 }, idx))
            }
          )
        ] }) : null
      ]
    }
  );
};
var mapStateToProps = (state) => ({
  layoutSt: state.layout,
  simulationSt: state.simulation,
  shiftSt: state.shift,
  curveSt: state.curve,
  detectorSt: state.detector,
  metaSt: state.meta,
  hplcMsSt: state.hplcMs
});
var mapDispatchToProps = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateDSCMetaDataAct: updateDSCMetaData
}, dispatch);
var info_default = _reactredux.connect.call(void 0, 
  // eslint-disable-line
  mapStateToProps,
  mapDispatchToProps
)(with_styles_default(styles)(InfoPanel));

// src/components/panel/peaks.tsx















var _HighlightOff = require('@mui/icons-material/HighlightOff'); var _HighlightOff2 = _interopRequireDefault(_HighlightOff);

// src/actions/edit_peak.ts
var rmFromPosList = (payload) => ({
  type: EDITPEAK.RM_POSITIVE,
  payload
});
var rmFromNegList = (payload) => ({
  type: EDITPEAK.RM_NEGATIVE,
  payload
});
var clearAllPeaks2 = (payload) => ({
  type: EDITPEAK.CLEAR_ALL,
  payload
});

// src/components/panel/peaks.tsx

var styles2 = (theme2) => ({
  chip: {
    margin: "1px 0 1px 0"
  },
  panel: {
    backgroundColor: "#eee",
    display: "table-row"
  },
  panelSummary: {
    backgroundColor: "#eee",
    height: 32
  },
  txtBadge: {},
  // As in info.js: `panels` scrolls vertically, the detail only sideways.
  panelDetail: {
    backgroundColor: "#fff",
    overflowX: "auto"
  },
  table: {
    width: "100%"
  },
  tRowHeadPos: {
    backgroundColor: "#999",
    height: 32
  },
  tRowHeadNeg: {
    backgroundColor: "#999",
    height: 32
  },
  tTxtHead: {
    color: "white",
    padding: "5px 5px 5px 5px"
  },
  tTxtHeadXY: {
    color: "white",
    padding: "4px 0 4px 90px"
  },
  tTxt: {
    padding: "4px 0 4px 0"
  },
  tRow: {
    height: 28,
    "&:nth-of-type(even)": {
      backgroundColor: theme2.palette ? theme2.palette.background.default : "#d3d3d3"
    }
  },
  rmBtn: {
    color: "red",
    "&:hover": {
      borderRadius: 12,
      backgroundColor: "red",
      color: "white"
    }
  }
});
var createData = (classes, idx, x, y, cb, digits) => ({
  idx: idx + 1,
  x: x.toFixed(digits),
  y,
  rmBtn: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { onClick: cb, className: classes.rmBtn })
});
var peakList = (peaks, digits, cbAct, classes, isPos) => {
  const rows = peaks.map((pp, idx) => {
    const onDelete = () => cbAct(pp);
    return createData(classes, idx, pp.x, pp.y, onDelete, digits);
  });
  const rowKlass = isPos ? classes.tRowHeadPos : classes.tRowHeadNeg;
  const headTxt = isPos ? "P+" : "P-";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Table, { className: classes.table, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableHead, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: rowKlass, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxtHead, "txt-sv-panel-head"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "i", { children: headTxt }) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxtHeadXY, "txt-sv-panel-head"), children: "X" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxtHeadXY, "txt-sv-panel-head"), children: "Y" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxtHead, "txt-sv-panel-head"), children: "-" })
    ] }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: rows.map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: classes.tRow, hover: true, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: row.idx }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: row.x }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: row.y.toExponential(2) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: row.rmBtn })
    ] }, row.idx)) })
  ] });
};
var convert2PeakSingle = Convert2Peak;
var PeakPanel = ({
  editPeakSt,
  layoutSt,
  classes,
  expand,
  onExapnd,
  rmFromPosListAct,
  curveSt
}) => {
  const { curveIdx, listCurves } = curveSt;
  const { peaks } = editPeakSt;
  if (curveIdx >= peaks.length) {
    return null;
  }
  const selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    return null;
  }
  const { pos, neg } = selectedEditPeaks;
  const selectedCurve = listCurves[curveIdx];
  if (!selectedCurve) {
    return null;
  }
  const { feature } = selectedCurve;
  const currentPeakOfCurve = convert2PeakSingle(feature);
  const filteredArray = currentPeakOfCurve.filter((element) => neg.includes(element));
  const peaksData = [].concat(filteredArray).concat(pos);
  const digits = format_default.isEmWaveLayout(layoutSt) ? 0 : 4;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Accordion,
    {
      "data-testid": "PeaksPanelInfo",
      expanded: expand,
      onChange: onExapnd,
      disableGutters: true,
      sx: {
        "&.MuiAccordion-root.Mui-expanded": { margin: 0 },
        "&:before": { display: "none" }
      },
      TransitionProps: { unmountOnExit: true },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.AccordionSummary,
          {
            expandIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {}),
            className: _classnames2.default.call(void 0, classes.panelSummary),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { className: "txt-panel-header", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Peaks" }) })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.panelDetail), children: peakList(peaksData, digits, rmFromPosListAct, classes, true) })
      ]
    }
  );
};
var mapStateToProps2 = (state) => ({
  editPeakSt: state.editPeak.present,
  layoutSt: state.layout,
  curveSt: state.curve
});
var mapDispatchToProps2 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  rmFromPosListAct: rmFromPosList,
  rmFromNegListAct: rmFromNegList
}, dispatch);
var peaks_default = _reactredux.connect.call(void 0, 
  // eslint-disable-line
  mapStateToProps2,
  mapDispatchToProps2
)(with_styles_default(styles2)(PeakPanel));

// src/components/panel/compare.tsx

















var _VisibilityOutlined = require('@mui/icons-material/VisibilityOutlined'); var _VisibilityOutlined2 = _interopRequireDefault(_VisibilityOutlined);
var _VisibilityOffOutlined = require('@mui/icons-material/VisibilityOffOutlined'); var _VisibilityOffOutlined2 = _interopRequireDefault(_VisibilityOffOutlined);

var styles3 = (theme2) => ({
  panel: {
    backgroundColor: "#eee",
    display: "table-row"
  },
  panelSummary: {
    backgroundColor: "#eee",
    height: 32
  },
  txtBadge: {},
  // As in info.js: `panels` scrolls vertically, the detail only sideways.
  panelDetail: {
    backgroundColor: "#fff",
    overflowX: "auto"
  },
  table: {
    width: "100%"
  },
  tTxt: {
    padding: 0
  },
  tTxtHide: {
    color: "#D5D8DC"
  },
  tRow: {
    height: 28,
    "&:nth-of-type(even)": {
      backgroundColor: theme2.palette ? theme2.palette.background.default : "#d3d3d3"
    }
  },
  rmBtn: {
    color: "red",
    padding: "0 5px 0 5px",
    "&:hover": {
      borderRadius: 12,
      backgroundColor: "red",
      color: "white"
    }
  },
  showBtn: {
    color: "steelblue",
    padding: "0 5px 0 5px",
    "&:hover": {
      borderRadius: 12,
      backgroundColor: "steelblue",
      color: "white"
    }
  },
  hideBtn: {
    color: "gray",
    padding: "0 5px 0 5px",
    "&:hover": {
      borderRadius: 12,
      backgroundColor: "gray",
      color: "white"
    }
  },
  square: {
    textAlign: "center !important"
  },
  baseDD: {
    backgroundColor: "white",
    border: "1px dashed black",
    borderRadius: 5,
    height: 26,
    lineHeight: "26px",
    margin: "7px 0 7px 0",
    textAlign: "center",
    verticalAlign: "middle",
    width: "90%"
  },
  enableDD: {
    border: "2px dashed #000",
    color: "#000"
  },
  disableDD: {
    border: "2px dashed #aaa",
    color: "#aaa"
  },
  tpCard: {},
  tpMoreTxt: {
    padding: "0 0 0 60px"
  },
  tpLabel: {
    fontSize: 16
  }
});
var msgDefault = "Add spectra to compare.";
var tpHint = (classes) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tpCard), children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: _classnames2.default.call(void 0, classes.tpLabel, "txt-sv-tp"), children: "- Accept *.dx, *.jdx, *.JCAMP," }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: _classnames2.default.call(void 0, classes.tpLabel, "txt-sv-tp"), children: "- Max 5 spectra." })
] });
var content = (classes, desc) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _material.Tooltip,
  {
    title: tpHint(classes),
    placement: "bottom",
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tpLabel, "txt-sv-tp"), children: desc })
  }
);
var inputOthers = (classes, desc, onDropFiles, onFileChange, inputRef) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
  "div",
  {
    className: _classnames2.default.call(void 0, classes.baseDD),
    role: "button",
    tabIndex: 0,
    onClick: () => _optionalChain([inputRef, 'access', _341 => _341.current, 'optionalAccess', _342 => _342.click, 'call', _343 => _343()]),
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        _optionalChain([inputRef, 'access', _344 => _344.current, 'optionalAccess', _345 => _345.click, 'call', _346 => _346()]);
      }
    },
    onDragOver: (event) => {
      event.preventDefault();
    },
    onDrop: (event) => {
      event.preventDefault();
      onDropFiles(_optionalChain([event, 'access', _347 => _347.dataTransfer, 'optionalAccess', _348 => _348.files]));
    },
    children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "input",
        {
          ref: inputRef,
          type: "file",
          multiple: true,
          accept: ".dx,.jdx,.jcamp,.JCAMP",
          style: { display: "none" },
          onChange: onFileChange
        }
      ),
      content(classes, desc)
    ]
  }
);
var compareList = (classes, jcampSt, rmOthersOneAct, toggleShowAct) => {
  const { selectedIdx, jcamps } = jcampSt;
  const selectedJcamp = jcamps[selectedIdx];
  const { others } = selectedJcamp;
  const rows = others.map((o, idx) => ({
    idx,
    title: o.spectra[0].title,
    color: format_default.compareColors(idx),
    rmCb: () => rmOthersOneAct(idx),
    isShow: Boolean(o.show),
    toggleShowCb: () => toggleShowAct(idx)
  }));
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Table, { className: classes.table, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: rows.map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: classes.tRow, hover: true, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _material.TableCell,
      {
        align: "right",
        className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
        style: { backgroundColor: row.color },
        children: row.idx + 1
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt", row.isShow ? null : classes.tTxtHide), children: row.title }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: [
      row.isShow ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _VisibilityOutlined2.default,
        {
          onClick: row.toggleShowCb,
          className: classes.showBtn
        }
      ) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _VisibilityOffOutlined2.default,
        {
          onClick: row.toggleShowCb,
          className: classes.hideBtn
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { onClick: row.rmCb, className: classes.rmBtn })
    ] })
  ] }, row.idx)) }) });
};
var ComparePanel = ({
  classes,
  expand,
  onExapnd,
  jcampSt,
  rmOthersOneAct,
  toggleShowAct
}) => {
  const inputRef = _react2.default.useRef(null);
  const { selectedIdx, jcamps } = jcampSt;
  const selectedJcamp = jcamps[selectedIdx];
  const { addOthersCb } = selectedJcamp;
  const desc = msgDefault;
  const onDropFiles = (filesLike) => {
    if (!addOthersCb) return;
    const droppedFiles = Array.from(filesLike || []);
    if (droppedFiles.length === 0) return;
    addOthersCb({ jcamps: droppedFiles });
  };
  const onFileChange = (event) => {
    onDropFiles(event.target.files);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Accordion,
    {
      expanded: expand,
      onChange: onExapnd,
      disableGutters: true,
      sx: {
        "&.MuiAccordion-root.Mui-expanded": { margin: 0 },
        "&:before": { display: "none" }
      },
      TransitionProps: { unmountOnExit: true },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.AccordionSummary,
          {
            expandIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {}),
            className: _classnames2.default.call(void 0, classes.panelSummary),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { className: "txt-panel-header", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Spectra Comparisons" }) })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
        inputOthers(classes, desc, onDropFiles, onFileChange, inputRef),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.panelDetail), children: compareList(classes, jcampSt, rmOthersOneAct, toggleShowAct) })
      ]
    }
  );
};
var mapStateToProps3 = (state) => ({
  jcampSt: state.jcamp
});
var mapDispatchToProps3 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  rmOthersOneAct: rmOthersOne2,
  toggleShowAct: toggleShow2
}, dispatch);
var compare_default = _reactredux.connect.call(void 0, 
  mapStateToProps3,
  mapDispatchToProps3
)(with_styles_default(styles3)(ComparePanel));

// src/components/panel/multiplicity.tsx


















var _RefreshOutlined = require('@mui/icons-material/RefreshOutlined'); var _RefreshOutlined2 = _interopRequireDefault(_RefreshOutlined);

// src/actions/multiplicity.ts
var clickMpyOne2 = (payload) => ({
  type: MULTIPLICITY.ONE_CLICK,
  payload
});
var rmMpyPeakByPanel = (payload) => ({
  type: MULTIPLICITY.PEAK_RM_BY_PANEL,
  payload
});
var selectMpyType2 = (payload) => ({
  type: MULTIPLICITY.TYPE_SELECT,
  payload
});
var clearMpyAll = (payload) => ({
  type: MULTIPLICITY.CLEAR_ALL,
  payload
});
var resetMpyOne = (payload) => ({
  type: MULTIPLICITY.RESET_ONE,
  payload
});
var updateMpyJ2 = (payload) => ({
  type: MULTIPLICITY.UPDATE_J,
  payload
});

// src/components/panel/multiplicity_select.tsx








var Styles = () => ({
  formControl: {
    minWidth: 50,
    margin: "2px 3px 0 3px"
  },
  txtField: {
    width: 120,
    margin: "3px 3px 3px 3px"
  },
  txtInput: {
    height: 24,
    fontSize: "0.9rem",
    fontFamily: "Helvetica",
    color: "white"
  }
});
var MpySelect = ({
  classes,
  target,
  selectMpyTypeAct
}) => {
  const { mpyType, xExtent } = target;
  const onBlur = (e) => selectMpyTypeAct({ xExtent, mpyType: e.target.value });
  const onChange = (e) => selectMpyTypeAct({ xExtent, mpyType: e.target.value });
  const onEnterPress = (e) => {
    if (e.key === "Enter") {
      selectMpyTypeAct({ xExtent, mpyType: e.target.value });
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.formControl),
      variant: "outlined",
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.TextField,
        {
          className: _classnames2.default.call(void 0, classes.txtField, "txt-cmd-field"),
          value: mpyType,
          margin: "none",
          variant: "outlined",
          InputProps: {
            className: _classnames2.default.call(void 0, classes.txtInput, "txt-sv-input-label")
          },
          onChange,
          onBlur,
          onKeyPress: onEnterPress
        }
      )
    }
  );
};
var mapStateToProps4 = () => ({});
var mapDispatchToProps4 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  selectMpyTypeAct: selectMpyType2
}, dispatch);
var multiplicity_select_default = _reactredux.connect.call(void 0, 
  mapStateToProps4,
  mapDispatchToProps4
)(with_styles_default(Styles)(MpySelect));

// src/components/panel/multiplicity_coupling.tsx









var styles4 = () => ({
  jDiv: {
    height: 28
  },
  jTxt: {
    margin: "0 5px 4px 60px"
  },
  moExtTxt: {
    margin: "0 5px 0 5x",
    fontSize: "0.8rem",
    fontFamily: "Helvetica"
  },
  txtField: {
    width: 260,
    margin: "0 3px 0 3px"
  },
  txtInput: {
    color: "white",
    fontSize: "0.9rem",
    fontFamily: "Helvetica",
    height: 24
  }
});
var txtJ = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputAdornment, { position: "start", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-cmd-j", children: "J\xA0=" }) });
var txtHz = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputAdornment, { position: "end", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-cmd-hz", children: "Hz" }) });
var MpyCoupling = class extends _react2.default.Component {
  constructor(props) {
    super(props);
    this.state = {
      focus: false,
      tmpVal: false
    };
    this.onFocus = this.onFocus.bind(this);
    this.onBlur = this.onBlur.bind(this);
    this.onChange = this.onChange.bind(this);
  }
  onFocus() {
    this.setState({ focus: true });
  }
  onBlur() {
    const { row, updateMpyJAct } = this.props;
    const { tmpVal } = this.state;
    const { xExtent } = row;
    this.setState({ focus: false, tmpVal: false });
    updateMpyJAct({ xExtent, value: tmpVal });
  }
  onChange(e) {
    this.setState({ tmpVal: e.target.value });
  }
  render() {
    const { classes, row } = this.props;
    const { focus, tmpVal } = this.state;
    const value = focus && (tmpVal || tmpVal === "") ? tmpVal : row.jStr;
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.jDiv), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.moExtTxt, classes.jTxt, "txt-sv-panel-head"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _material.TextField,
      {
        className: _classnames2.default.call(void 0, classes.txtField, "txt-cmd-field"),
        placeholder: "-",
        value,
        margin: "none",
        InputProps: {
          startAdornment: txtJ(),
          endAdornment: txtHz(),
          className: _classnames2.default.call(void 0, classes.txtInput, "txt-sv-input-label")
        },
        onChange: this.onChange,
        onFocus: this.onFocus,
        onBlur: this.onBlur,
        variant: "outlined"
      }
    ) }) });
  }
};
var mapStateToProps5 = () => ({});
var mapDispatchToProps5 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateMpyJAct: updateMpyJ2
}, dispatch);
var multiplicity_coupling_default = _reactredux.connect.call(void 0, 
  mapStateToProps5,
  mapDispatchToProps5
)(with_styles_default(styles4)(MpyCoupling));

// src/components/panel/multiplicity.tsx

var styles5 = (theme2) => ({
  panel: {
    backgroundColor: "#eee",
    display: "table-row"
  },
  panelSummary: {
    backgroundColor: "#eee",
    height: 32
  },
  txtBadge: {},
  // As in info.js: `panels` scrolls vertically, the detail only sideways.
  panelDetail: {
    backgroundColor: "#fff",
    overflowX: "auto"
  },
  table: {
    width: "100%"
  },
  tRowHeadPos: {
    backgroundColor: "#2196f3",
    height: 32
  },
  tRowHeadNeg: {
    backgroundColor: "#fa004f",
    height: 32
  },
  tTxtHead: {
    color: "white",
    padding: "4px 0 4px 5px"
  },
  tTxtHeadXY: {
    color: "white",
    padding: "4px 0 4px 90px"
  },
  tTxt: {
    padding: 0
  },
  tRow: {
    height: 28,
    "&:nth-of-type(even)": {
      backgroundColor: theme2.palette ? theme2.palette.background.default : "#d3d3d3"
    }
  },
  rmBtn: {
    color: "red",
    "&:hover": {
      borderRadius: 12,
      backgroundColor: "red",
      color: "white"
    }
  },
  moCard: {
    textAlign: "left"
  },
  moCardHead: {
    backgroundColor: "#999",
    color: "white"
  },
  moExtId: {
    border: "2px solid white",
    borderRadius: 12,
    color: "white",
    margin: "0 5px 0 5px",
    padding: "0 5px 0 5px"
  },
  moExtTxt: {
    margin: "0 5px 0 5x",
    fontSize: "0.8rem",
    fontFamily: "Helvetica"
  },
  moSelect: {
    margin: "0 5x 0 5px",
    fontSize: "0.8rem",
    fontFamily: "Helvetica"
  },
  moCBox: {
    marginLeft: 24,
    padding: "4px 0 4px 4px"
  },
  btnRf: {
    color: "#fff",
    float: "right",
    minWidth: 40,
    right: 15
  }
});
var cBoxStyle = () => ({
  root: {
    color: "white",
    "&.Mui-checked": {
      color: "white"
    }
  },
  checked: {}
});
var MUCheckbox = with_styles_default(cBoxStyle)(
  _material.Checkbox
);
var createData2 = (idx, xExtent, peaks, shift, smExtext, mpyType, js, onClick, onRefresh) => ({
  idx: idx + 1,
  xExtent,
  onClick,
  onRefresh,
  peaks,
  center: calcMpyCenter(peaks, shift, mpyType),
  jStr: calcMpyJStr(js),
  mpyType,
  isCheck: Boolean(smExtext && smExtext.xL === xExtent.xL && smExtext.xU === xExtent.xU)
});
var pkList = (classes, row, shift, digits, rmMpyPeakByPanelAct) => row.peaks.map((pk) => {
  const { xExtent } = row;
  const cb = () => rmMpyPeakByPanelAct({ peak: pk, xExtent });
  const rmBtn = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { onClick: cb, className: classes.rmBtn });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: classes.tRow, hover: true, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: `(${(pk.x - shift).toFixed(digits)}, ${pk.y.toExponential(2)})` }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: rmBtn })
  ] }, pk.x);
});
var refreshBtn = (classes, onRefresh) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _material.Tooltip,
  {
    placement: "left",
    title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Calculate Multiplicity" }),
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _material.Button,
      {
        className: classes.btnRf,
        onClick: onRefresh,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _RefreshOutlined2.default, {})
      }
    )
  }
);
var mpyList = (classes, digits, multiplicitySt, curveSt, clickMpyOneAct, rmMpyPeakByPanelAct, resetMpyOneAct) => {
  const { curveIdx } = curveSt;
  const { multiplicities } = multiplicitySt;
  let selectedMulti = multiplicities[curveIdx];
  if (selectedMulti === void 0) {
    selectedMulti = {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false
    };
  }
  const { stack, shift, smExtext } = selectedMulti;
  const rows = stack.map((k, idx) => {
    const {
      peaks,
      xExtent,
      mpyType,
      js
    } = k;
    const onRefresh = () => resetMpyOneAct(xExtent);
    const onClick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      const payload = { curveIdx, payloadData: xExtent };
      clickMpyOneAct(payload);
    };
    return createData2(
      idx,
      xExtent,
      peaks,
      shift,
      smExtext,
      mpyType,
      js,
      onClick,
      onRefresh
    );
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: rows.map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.moCard, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.moCardHead, children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          MUCheckbox,
          {
            className: classes.moCBox,
            checked: row.isCheck,
            onChange: row.onClick
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.moExtTxt, classes.moExtId, "txt-sv-panel-head"), children: row.idx }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.moExtTxt, "txt-sv-panel-head"), children: `${row.center.toFixed(3)} (ppm)` }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.moSelect, "txt-sv-panel-head"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, multiplicity_select_default, { target: row }) }),
        refreshBtn(classes, row.onRefresh)
      ] }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        multiplicity_coupling_default,
        {
          row
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Table, { className: classes.table, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: pkList(classes, row, shift, digits, rmMpyPeakByPanelAct) }) })
  ] }, row.idx)) });
};
var MultiplicityPanel = ({
  classes,
  expand,
  onExapnd,
  multiplicitySt,
  curveSt,
  clickMpyOneAct,
  rmMpyPeakByPanelAct,
  resetMpyOneAct
}) => {
  const digits = 4;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Accordion,
    {
      expanded: expand,
      onChange: onExapnd,
      disableGutters: true,
      sx: {
        "&.MuiAccordion-root.Mui-expanded": { margin: 0 },
        "&:before": { display: "none" }
      },
      TransitionProps: { unmountOnExit: true },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.AccordionSummary,
          {
            expandIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {}),
            className: _classnames2.default.call(void 0, classes.panelSummary),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { className: "txt-panel-header", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Multiplicity" }) })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.panelDetail), children: mpyList(
          classes,
          digits,
          multiplicitySt,
          curveSt,
          clickMpyOneAct,
          rmMpyPeakByPanelAct,
          resetMpyOneAct
        ) })
      ]
    }
  );
};
var mapStateToProps6 = (state) => ({
  integrationSt: state.integration.present,
  multiplicitySt: state.multiplicity.present,
  curveSt: state.curve
});
var mapDispatchToProps6 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  clickMpyOneAct: clickMpyOne2,
  rmMpyPeakByPanelAct: rmMpyPeakByPanel,
  resetMpyOneAct: resetMpyOne
}, dispatch);
var multiplicity_default = _reactredux.connect.call(void 0, 
  mapStateToProps6,
  mapDispatchToProps6
)(with_styles_default(styles5)(MultiplicityPanel));

// src/components/panel/cyclic_voltamery_data.tsx




var _ExpandLess = require('@mui/icons-material/ExpandLess'); var _ExpandLess2 = _interopRequireDefault(_ExpandLess);

var _AddCircleOutline = require('@mui/icons-material/AddCircleOutline'); var _AddCircleOutline2 = _interopRequireDefault(_AddCircleOutline);
var _RemoveCircle = require('@mui/icons-material/RemoveCircle'); var _RemoveCircle2 = _interopRequireDefault(_RemoveCircle);
var _Info = require('@mui/icons-material/Info'); var _Info2 = _interopRequireDefault(_Info);
var _Help = require('@mui/icons-material/Help'); var _Help2 = _interopRequireDefault(_Help);













// src/actions/cyclic_voltammetry.ts
var addNewCylicVoltaPairPeak = (payload) => ({
  type: CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS,
  payload
});
var removeCylicVoltaPairPeak = (payload) => ({
  type: CYCLIC_VOLTA_METRY.REMOVE_PAIR_PEAKS,
  payload
});
var addCylicVoltaMaxPeak = (payload) => ({
  type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
  payload
});
var addCylicVoltaMinPeak = (payload) => ({
  type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
  payload
});
var setWorkWithMaxPeak2 = (payload) => ({
  type: CYCLIC_VOLTA_METRY.WORK_WITH_MAX_PEAK,
  payload
});
var selectPairPeak2 = (payload) => ({
  type: CYCLIC_VOLTA_METRY.SELECT_PAIR_PEAK,
  payload
});
var addCylicVoltaPecker = (payload) => ({
  type: CYCLIC_VOLTA_METRY.ADD_PECKER,
  payload
});
var selectRefPeaks2 = (payload) => ({
  type: CYCLIC_VOLTA_METRY.SELECT_REF_PEAK,
  payload
});
var setCylicVoltaRefFactor = (payload) => ({
  type: CYCLIC_VOLTA_METRY.SET_FACTOR,
  payload
});
var setCylicVoltaRef = (payload) => ({
  type: CYCLIC_VOLTA_METRY.SET_REF,
  payload
});
var setCyclicVoltaAreaValue = (value) => ({
  type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE,
  payload: { value }
});
var setCyclicVoltaAreaUnit = (unit) => ({
  type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT,
  payload: { unit }
});
var toggleCyclicVoltaDensity = (payload) => ({
  type: CYCLIC_VOLTA_METRY.TOGGLE_DENSITY,
  payload
});

// src/helpers/integration_draft.ts
var pendingIntegrationDraft = null;
var cancelMessage = "You are currently creating an integration. Are you sure you want to cancel it?";
var hasPendingIntegrationDraft = () => !!pendingIntegrationDraft;
var setPendingIntegrationDraft = (draft) => {
  pendingIntegrationDraft = draft;
};
var forgetPendingIntegrationDraft = () => {
  pendingIntegrationDraft = null;
};
var clearPendingIntegrationDraft = () => {
  const draft = pendingIntegrationDraft;
  pendingIntegrationDraft = null;
  if (draft && typeof draft.cancel === "function") {
    draft.cancel();
  }
};
var confirmCancelPendingIntegration = () => {
  if (!hasPendingIntegrationDraft()) return true;
  const shouldCancel = typeof window === "undefined" || typeof window.confirm !== "function" || window.confirm(cancelMessage);
  if (shouldCancel) {
    clearPendingIntegrationDraft();
  }
  return shouldCancel;
};

// src/actions/ui.ts
var keepIntegrationMode = (jcampIdx = 0) => ({
  type: UI.SWEEP.SET_TYPE,
  payload: LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  jcampIdx
});
var setUiViewerType = (payload) => {
  if (!confirmCancelPendingIntegration()) {
    return keepIntegrationMode();
  }
  return {
    type: UI.VIEWER.SET_TYPE,
    payload
  };
};
var setUiSweepType = (payload, jcampIdx = 0) => {
  if (payload !== LIST_UI_SWEEP_TYPE.INTEGRATION_ADD && !confirmCancelPendingIntegration()) {
    return keepIntegrationMode(jcampIdx);
  }
  return {
    type: UI.SWEEP.SET_TYPE,
    payload,
    jcampIdx
  };
};
var selectUiSweep2 = (payload) => ({
  type: UI.SWEEP.SELECT,
  payload
});
var scrollUiWheel2 = (payload) => ({
  type: UI.WHEEL.SCROLL,
  payload
});
var restoreSweepExtent = (payload) => ({
  type: UI.SWEEP.SELECT_ZOOMIN,
  payload
});
var clickUiTarget2 = (payload, onPeak, voltammetryPeakIdx, jcampIdx, onPecker, sourceHint) => {
  const action = {
    type: UI.CLICK_TARGET,
    payload,
    onPeak,
    voltammetryPeakIdx: _nullishCoalesce(voltammetryPeakIdx, () => ( 0)),
    onPecker: _nullishCoalesce(onPecker, () => ( false)),
    sourceHint: _nullishCoalesce(sourceHint, () => ( null))
  };
  if (Number.isFinite(jcampIdx)) {
    action.jcampIdx = jcampIdx;
  }
  return action;
};
var seedLcmsUnionExtent = (xExtent) => ({
  type: UI.SWEEP.SELECT_ZOOMIN,
  payload: {
    graphIndex: 0,
    zoomValue: { xExtent, yExtent: false },
    lcmsSyncX: 1,
    keepGraphIndex: true
  }
});

// src/components/panel/cyclic_voltamery_data.tsx

var MAX_VISIBLE_ROWS = 6;
var ROW_HEIGHT_PX = 28;
var HEADER_HEIGHT_PX = 24;
var EXPANDED_HEIGHT = HEADER_HEIGHT_PX + MAX_VISIBLE_ROWS * ROW_HEIGHT_PX;
var styles6 = () => ({
  panel: {
    backgroundColor: "#f7f7f7",
    border: "1px solid #e6e6e6",
    borderRadius: 8,
    overflow: "hidden"
  },
  panelHeader: {
    backgroundColor: "#eee",
    padding: "4px 8px",
    display: "flex",
    alignItems: "center"
  },
  panelActions: {
    marginLeft: "auto",
    display: "flex",
    alignItems: "center",
    gap: 8
  },
  howToWrap: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4
  },
  toggleBtn: {
    padding: 0
  },
  table: {
    width: "100%",
    overflowWrap: "anywhere",
    fontSize: "11px !important"
  },
  tableWrap: {
    padding: "3px 6px 5px",
    height: "auto",
    maxHeight: EXPANDED_HEIGHT,
    overflowY: "auto",
    overflowX: "hidden",
    transition: "max-height 200ms ease"
  },
  tableWrapCollapsed: {
    maxHeight: 0,
    padding: "0 5px",
    overflow: "hidden"
  },
  tableHeadRow: {
    backgroundColor: "#f5f5f5"
  },
  tableHeadCell: {
    fontWeight: 600,
    color: "#333",
    fontSize: "11px !important"
  },
  tableBodyRow: {
    "&:nth-of-type(even)": {
      backgroundColor: "#fafafa"
    }
  },
  td: {
    wordWrap: "break-all",
    fontSize: "14px !important"
  },
  cellSelected: {
    backgroundColor: "#2196f3",
    color: "#fff",
    fontSize: "13px !important"
  },
  btnRemove: {
    color: "red"
  },
  btnAddRow: {
    color: "green"
  },
  tTxt: {
    padding: "5px 2px",
    lineHeight: 1.2,
    verticalAlign: "top",
    fontSize: "11px !important"
  },
  infoIcon: {
    width: "15px",
    height: "16px"
  },
  txtToolTip: {
    lineHeight: "normal !important",
    fontSize: "14px !important"
  },
  rowRoot: {
    border: "1px solid #e6e6e6",
    borderRadius: 6,
    minHeight: 40,
    lineHeight: 1.4,
    padding: "10px 16px",
    textAlign: "left"
  },
  rowOdd: {
    backgroundColor: "#fff",
    textOverflow: "clip",
    whiteSpace: "normal"
  },
  rowEven: {
    backgroundColor: "#fafafa",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  cvModeWarning: {
    color: "red",
    marginLeft: 12
  }
});
var CyclicVoltammetryPanel = ({
  classes,
  cyclicVoltaState,
  feature,
  addNewPairPeakAct,
  setWorkWithMaxPeakAct,
  selectPairPeakAct,
  removePairPeakAct,
  selectRefPeaksAct,
  sweepTypeSt,
  setUiSweepTypeAct,
  jcampIdx = 0,
  userManualLink
}) => {
  const [isExpanded, setIsExpanded] = _react.useState.call(void 0, false);
  const { spectraList } = cyclicVoltaState;
  const spectra = spectraList[jcampIdx];
  let list = [];
  if (spectra !== void 0) {
    list = spectra.list;
  }
  const formatCurrent = (y, cvFeature, cvState) => {
    const baseY = cvFeature && cvFeature.yUnit ? String(cvFeature.yUnit) : "A";
    const isMilli = /mA/i.test(baseY);
    const useDensity = cvState && cvState.useCurrentDensity;
    const rawArea = (cvState && cvState.areaValue === "" ? 1 : _optionalChain([cvState, 'optionalAccess', _349 => _349.areaValue])) || 1;
    const areaUnit = cvState && cvState.areaUnit ? cvState.areaUnit : "cm\xB2";
    const safeArea = rawArea > 0 ? rawArea : 1;
    const areaInCm2 = areaUnit === "mm\xB2" ? safeArea / 100 : safeArea;
    let val = y;
    let unit = isMilli ? "mA" : "A";
    if (useDensity) {
      val = y / areaInCm2;
      unit = `${unit}/cm\xB2`;
    }
    if (isMilli) {
      val *= 1e3;
    }
    return `${parseFloat(String(val)).toExponential(2)} ${unit}`;
  };
  const selectCell = (idx, isMax) => {
    setWorkWithMaxPeakAct({ isMax, jcampIdx });
    selectPairPeakAct({ index: idx, jcampIdx });
    if (sweepTypeSt === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK || sweepTypeSt === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK) {
      if (isMax) {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK, jcampIdx);
      } else {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK, jcampIdx);
      }
    } else if (sweepTypeSt === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK || sweepTypeSt === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK) {
      if (isMax) {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK, jcampIdx);
      } else {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK, jcampIdx);
      }
    }
  };
  const changeCheckRefPeaks = (idx, event) => {
    selectRefPeaksAct({ index: idx, jcampIdx, checked: event.target.checked });
  };
  const getDelta = (data) => {
    return data.max && data.min ? format_default.strNumberFixedLength(GetCyclicVoltaPeakSeparate(data.max.x, data.min.x) * 1e3, 3) : "nd";
  };
  const getRatio = (cvFeature, data) => {
    if (!data.max || !data.min) return "nd";
    let yPecker;
    if (data.pecker) {
      yPecker = data.pecker.y;
    } else {
      const featureData = _optionalChain([cvFeature, 'optionalAccess', _350 => _350.data, 'optionalAccess', _351 => _351[0]]);
      const xs = _optionalChain([featureData, 'optionalAccess', _352 => _352.x]);
      const idx = Array.isArray(xs) ? xs.indexOf(_optionalChain([cvFeature, 'optionalAccess', _353 => _353.maxX])) : -1;
      yPecker = idx >= 0 ? _optionalChain([featureData, 'optionalAccess', _354 => _354.y, 'optionalAccess', _355 => _355[idx]]) : void 0;
    }
    if (!Number.isFinite(yPecker)) return "nd";
    return format_default.strNumberFixedLength(
      GetCyclicVoltaRatio(data.max.y, data.min.y, yPecker),
      3
    );
  };
  const rows = list.map((o, idx) => ({
    idx,
    max: o.max ? `E: ${format_default.strNumberFixedLength(parseFloat(String(o.max.x)), 3)} V,
I: ${formatCurrent(o.max.y, feature, cyclicVoltaState)}` : "nd",
    min: o.min ? `E: ${format_default.strNumberFixedLength(parseFloat(String(o.min.x)), 3)} V,
I: ${formatCurrent(o.min.y, feature, cyclicVoltaState)}` : "nd",
    pecker: o.pecker ? `${formatCurrent(o.pecker.y, feature, cyclicVoltaState)}` : "nd",
    delta: `${getDelta(o)} mV`,
    ratio: getRatio(feature, o),
    e12: typeof o.e12 === "number" ? `${format_default.strNumberFixedLength(o.e12, 3)} V` : "nd",
    isRef: Boolean(o.isRef),
    onClickMax: () => selectCell(idx, true),
    onClickMin: () => selectCell(idx, false),
    remove: () => removePairPeakAct({ index: idx, jcampIdx }),
    onCheckRefChanged: (e) => changeCheckRefPeaks(idx, e)
  }));
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.panel, "data-testid": "PanelVoltammetry", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        className: classes.panelHeader,
        role: "button",
        tabIndex: 0,
        onClick: () => setIsExpanded((prev) => !prev),
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsExpanded((prev) => !prev);
          }
        },
        "aria-expanded": isExpanded,
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Typography, { className: "txt-panel-header", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Voltammetry data" }),
            " - ",
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
              "Mode: ",
              cyclicVoltaState.useCurrentDensity ? "Current Density" : "Current"
            ] }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.cvModeWarning, children: "WE-ECSA must be set when switching to Current Density." })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.panelActions, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _material.Tooltip,
              {
                title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtToolTip), children: "Click here to open the User manual document" }),
                children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.howToWrap, children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { target: "_blank", rel: "noopener noreferrer", href: userManualLink, children: "How-To" }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Help2.default, { className: _classnames2.default.call(void 0, classes.infoIcon) })
                ] })
              }
            ),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _material.IconButton,
              {
                size: "small",
                className: classes.toggleBtn,
                onClick: (event) => {
                  event.stopPropagation();
                  setIsExpanded((prev) => !prev);
                },
                "aria-label": isExpanded ? "Collapse table" : "Expand table",
                children: isExpanded ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandLess2.default, {}) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {})
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.tableWrap, !isExpanded && classes.tableWrapCollapsed), children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Table, { className: classes.table, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableHead, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: classes.tableHeadRow, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: "Ref"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: "Anodic"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: "Cathodic"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: [
              "I ",
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sub", { children: "\u03BB0" }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _material.Tooltip,
                {
                  title: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { className: _classnames2.default.call(void 0, classes.txtToolTip), children: [
                    "Baseline correction value for I ratio ",
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
                    "(a.k.a y value of pecker)"
                  ] }),
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Info2.default, { className: _classnames2.default.call(void 0, classes.infoIcon) })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: [
              "I ratio",
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _material.Tooltip,
                {
                  title: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.txtToolTip), children: [
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { children: "Nicholson's method" }),
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "i", { children: "NICHOLSON, Rl S. Semiempirical Procedure for Measuring with Stationary Electrode Polarography Rates of Chemical Reactions Involving the Product of Electron Transfer. Analytical Chemistry, 1966, 38. Jg., Nr. 10, S. 1406-1406. https://doi.org/10.1021/ac60242a030" })
                  ] }),
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Info2.default, { className: _classnames2.default.call(void 0, classes.infoIcon) })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: [
              "E",
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sub", { children: "1/2" })
            ]
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: [
              "\u0394E",
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sub", { children: "p" }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _material.Tooltip,
                {
                  title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtToolTip), children: "| Epa - Epc |" }),
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Info2.default, { className: _classnames2.default.call(void 0, classes.infoIcon) })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.tableHeadCell, classes.square, "txt-sv-panel-txt"),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _AddCircleOutline2.default, { onClick: () => addNewPairPeakAct(jcampIdx), className: _classnames2.default.call(void 0, classes.btnAddRow) })
          }
        )
      ] }) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: rows.map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { className: classes.tableBodyRow, hover: true, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Checkbox, { size: "small", checked: row.isRef, onChange: row.onCheckRefChanged, sx: { padding: 0 } })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, _optionalChain([spectra, 'optionalAccess', _356 => _356.isWorkMaxPeak]) && _optionalChain([spectra, 'optionalAccess', _357 => _357.selectedIdx]) === row.idx ? classes.cellSelected : "txt-sv-panel-txt"),
            onClick: row.onClickMax,
            children: row.max.split("\n").map((s, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _react2.default.Fragment, { children: [
              s,
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {})
            ] }, index))
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, !_optionalChain([spectra, 'optionalAccess', _358 => _358.isWorkMaxPeak]) && _optionalChain([spectra, 'optionalAccess', _359 => _359.selectedIdx]) === row.idx ? classes.cellSelected : "txt-sv-panel-txt"),
            onClick: row.onClickMin,
            children: row.min.split("\n").map((s, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _react2.default.Fragment, { children: [
              s,
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {})
            ] }, index))
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: row.pecker
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: row.ratio
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: row.e12
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: row.delta
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.TableCell,
          {
            align: "left",
            className: _classnames2.default.call(void 0, classes.tTxt, classes.square, "txt-sv-panel-txt"),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _RemoveCircle2.default,
              {
                className: _classnames2.default.call(void 0, classes.btnRemove),
                onClick: row.remove
              }
            )
          }
        )
      ] }, row.idx)) })
    ] }) })
  ] });
};
var mapStateToProps7 = (state) => ({
  cyclicVoltaState: state.cyclicvolta,
  sweepTypeSt: state.ui.sweepType
});
var mapDispatchToProps7 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  addNewPairPeakAct: addNewCylicVoltaPairPeak,
  setWorkWithMaxPeakAct: setWorkWithMaxPeak2,
  selectPairPeakAct: selectPairPeak2,
  removePairPeakAct: removeCylicVoltaPairPeak,
  selectRefPeaksAct: selectRefPeaks2,
  setUiSweepTypeAct: setUiSweepType
}, dispatch);
var cyclic_voltamery_data_default = _reactredux.connect.call(void 0, 
  mapStateToProps7,
  mapDispatchToProps7
)(with_styles_default(styles6)(CyclicVoltammetryPanel));

// src/components/panel/graph_selection.tsx


















// src/actions/curve.ts
var selectCurve = (payload) => ({
  type: CURVE.SELECT_WORKING_CURVE,
  payload
});
var setAllCurves2 = (payload, meta) => ({
  type: CURVE.SET_ALL_CURVES,
  payload,
  ...meta && typeof meta === "object" ? { meta } : {}
});
var toggleShowAllCurves = (payload) => ({
  type: CURVE.SET_SHOULD_SHOW_ALL_CURVES,
  payload
});
var setCurvesNormalized = (payload) => ({
  type: CURVE.SET_NORMALIZED,
  payload
});

// src/helpers/curve_name.ts
var fallbackName = (entityFileNames, idx) => {
  if (entityFileNames && idx < entityFileNames.length) {
    return entityFileNames[idx];
  }
  return "";
};
var curveDisplayName = (spectra, idx, entityFileNames) => fallbackName(entityFileNames, idx) || _optionalChain([spectra, 'optionalAccess', _360 => _360.title]) || _optionalChain([spectra, 'optionalAccess', _361 => _361.feature, 'optionalAccess', _362 => _362.title]) || _optionalChain([spectra, 'optionalAccess', _363 => _363.spectrum, 'optionalAccess', _364 => _364.title]) || `Spectrum ${idx + 1}`;
var curve_name_default = curveDisplayName;

// src/components/panel/graph_selection.tsx

var styles7 = () => ({
  panelSummary: {
    backgroundColor: "#eee",
    height: 22
  },
  curveItem: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    fontSize: "0.8em",
    padding: "6px 8px",
    margin: 0,
    cursor: "pointer"
  },
  curveDefault: {
    backgroundColor: "#fff"
  },
  curveSelected: {
    backgroundColor: "#e0e0e0"
  },
  curveIndex: {
    flexShrink: 0,
    marginRight: "4px",
    fontStyle: "italic"
  },
  curveLabel: {
    flexShrink: 0,
    marginRight: "8px",
    overflowWrap: "anywhere"
  },
  colorBar: {
    flex: 1,
    height: "6px",
    borderRadius: "1px",
    minWidth: "24px",
    alignSelf: "center"
  }
});
var renderCurveItem = (classes, item, curveIdx, onChange) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
  _material.ListItem,
  {
    disablePadding: true,
    onClick: () => onChange(item.idx),
    className: _classnames2.default.call(void 0, 
      classes.curveItem,
      item.idx === curveIdx ? classes.curveSelected : classes.curveDefault
    ),
    children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.curveIndex, children: item.name }),
      item.label !== "" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.curveLabel, children: item.label }) : null,
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "span",
        {
          className: classes.colorBar,
          style: { backgroundColor: item.color }
        }
      )
    ]
  },
  item.idx
);
var GraphSelectionPanel = ({
  classes,
  curveSt,
  entityFileNames = [],
  subLayoutsInfo,
  layoutSt,
  selectCurveAct,
  toggleShowAllCurveAct,
  expand,
  onExapnd
}) => {
  const subLayoutValues = subLayoutsInfo ? Object.keys(subLayoutsInfo) : [];
  const firstSubLayout = subLayoutValues[0];
  const subLayoutKey = subLayoutValues.join("|");
  const [selectedSubLayout, setSelectedSublayout] = _react.useState.call(void 0, 
    firstSubLayout
  );
  const resolvedSelectedSubLayout = selectedSubLayout && subLayoutValues.includes(selectedSubLayout) ? selectedSubLayout : firstSubLayout || false;
  _react.useEffect.call(void 0, () => {
    setSelectedSublayout(firstSubLayout);
  }, [subLayoutKey, firstSubLayout]);
  if (!curveSt) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {});
  }
  const { curveIdx, listCurves, isShowAllCurve } = curveSt;
  if (!listCurves) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {});
  }
  const onChange = (idx) => {
    selectCurveAct(idx);
  };
  const onChangeTabSubLayout = (_event, newValue) => {
    setSelectedSublayout(newValue);
  };
  const onChangeSwitch = (event) => {
    toggleShowAllCurveAct(event.target.checked);
  };
  let itemsSubLayout = [];
  if (selectedSubLayout && subLayoutValues.length > 1) {
    const subLayout = resolvedSelectedSubLayout ? _optionalChain([subLayoutsInfo, 'optionalAccess', _365 => _365[resolvedSelectedSubLayout]]) : void 0;
    try {
      itemsSubLayout = Array.isArray(subLayout) ? subLayout.map((spectra, idx) => {
        const spectraIdx = spectra.curveIdx;
        const { color } = spectra;
        return {
          name: `${idx + 1}.`,
          idx: spectraIdx,
          color,
          label: curve_name_default(spectra, spectraIdx, entityFileNames)
        };
      }) : [];
    } catch (e) {
      console.log(e);
    }
  }
  const items = listCurves.map((spectra, idx) => {
    const { color } = spectra;
    return {
      name: `${idx + 1}.`,
      idx,
      color,
      label: curve_name_default(spectra, idx, entityFileNames)
    };
  });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Accordion,
    {
      "data-testid": "GraphSelectionPanel",
      expanded: expand,
      onChange: onExapnd,
      disableGutters: true,
      sx: {
        "&.MuiAccordion-root.Mui-expanded": { margin: 0 },
        "&:before": { display: "none" }
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.AccordionSummary,
          {
            expandIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ExpandMore2.default, {}),
            className: _classnames2.default.call(void 0, classes.panelSummary),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { className: "txt-panel-header", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtBadge, "txt-sv-panel-title"), children: "Graph selections" }) })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Divider, {}),
        layoutSt === LIST_LAYOUT.AIF ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.FormControlLabel,
          {
            control: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Switch, { checked: Boolean(isShowAllCurve), onChange: onChangeSwitch }),
            label: "Show all curves"
          }
        ) : null,
        subLayoutValues && subLayoutValues.length > 1 ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tabs, { value: resolvedSelectedSubLayout, onChange: onChangeTabSubLayout, children: subLayoutValues.map((subLayout) => {
            let subLayoutName = "";
            switch (subLayout.toUpperCase()) {
              case "G/MOL":
                subLayoutName = "MWD";
                break;
              case "MILLILITERS":
                subLayoutName = "ELU";
                break;
              case "INTENSITY":
                subLayoutName = "Chromatogram";
                break;
              case "DEGREES CELSIUS":
                subLayoutName = "Temperature";
                break;
              default:
                break;
            }
            return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tab, { value: subLayout, label: subLayoutName }, subLayout);
          }) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.List, { children: itemsSubLayout.map((item) => renderCurveItem(classes, item, curveIdx, onChange)) })
        ] }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.List, { children: items.map((item) => renderCurveItem(classes, item, curveIdx, onChange)) })
      ]
    }
  );
};
var mapStateToProps8 = (state) => ({
  layoutSt: state.layout,
  curveSt: state.curve
});
var mapDispatchToProps8 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  selectCurveAct: selectCurve,
  toggleShowAllCurveAct: toggleShowAllCurves
}, dispatch);
var graph_selection_default = _reactredux.connect.call(void 0, 
  mapStateToProps8,
  mapDispatchToProps8
)(with_styles_default(styles7)(GraphSelectionPanel));

// src/helpers/cfg.ts
var btnCmdAnaViewer = (layoutSt) => format_default.isMsLayout(layoutSt) || format_default.isLCMsLayout(layoutSt) || format_default.isRamanLayout(layoutSt) || format_default.is19FLayout(layoutSt) || format_default.isUvVisLayout(layoutSt) || format_default.isHplcUvVisLayout(layoutSt) || format_default.isTGALayout(layoutSt) || format_default.isDSCLayout(layoutSt) || format_default.isXRDLayout(layoutSt) || format_default.is31PLayout(layoutSt) || format_default.is15NLayout(layoutSt) || format_default.is29SiLayout(layoutSt) || format_default.isCyclicVoltaLayout(layoutSt) || format_default.isCDSLayout(layoutSt) || format_default.isSECLayout(layoutSt) || format_default.isGCLayout(layoutSt);
var hideCmdAnaViewer = () => false;
var btnCmdAddPeak = (layoutSt) => format_default.isMsLayout(layoutSt);
var btnCmdRmPeak = (layoutSt) => format_default.isMsLayout(layoutSt);
var btnCmdSetRef = (layoutSt) => !format_default.isNmrLayout(layoutSt);
var btnCmdIntg = (layoutSt) => !(format_default.isNmrLayout(layoutSt) || format_default.isHplcUvVisLayout(layoutSt) || format_default.isLCMsLayout(layoutSt));
var showIntegSplitTools = (layoutSt) => format_default.isHplcUvVisLayout(layoutSt);
var showInvertY = (layoutSt) => !(format_default.isMsLayout(layoutSt) || format_default.isLCMsLayout(layoutSt));
var btnCmdMpy = (layoutSt) => !format_default.isNmrLayout(layoutSt);
var btnCmdMpyPeak = (layoutSt, mpySt, curveIdx = 0) => {
  const { multiplicities } = mpySt;
  let smExtextVal = false;
  if (multiplicities) {
    const selectedMultiplicity = multiplicities[curveIdx];
    if (selectedMultiplicity) {
      const { smExtext } = selectedMultiplicity;
      smExtextVal = smExtext;
    }
  }
  return btnCmdMpy(layoutSt) || !smExtextVal;
};
var hideCmdThres = (layoutSt) => format_default.isMsLayout(layoutSt);
var btnCmdThres = (thresVal) => !thresVal;
var hidePanelPeak = (layoutSt) => !format_default.isSECLayout(layoutSt);
var hidePanelMpy = (layoutSt) => !format_default.isNmrLayout(layoutSt);
var hidePanelCompare = (layoutSt) => !(format_default.isIrLayout(layoutSt) || format_default.isHplcUvVisLayout(layoutSt) || format_default.isXRDLayout(layoutSt));
var hideSolvent = (layoutSt) => !format_default.isNmrLayout(layoutSt);
var showTwoThreshold = (layoutSt) => format_default.isCyclicVoltaLayout(layoutSt);
var hidePanelCyclicVolta = (layoutSt) => !format_default.isCyclicVoltaLayout(layoutSt);
var Config = {
  btnCmdAnaViewer,
  hideCmdAnaViewer,
  btnCmdAddPeak,
  btnCmdRmPeak,
  btnCmdSetRef,
  btnCmdIntg,
  showIntegSplitTools,
  showInvertY,
  btnCmdMpy,
  btnCmdMpyPeak,
  hideCmdThres,
  btnCmdThres,
  hidePanelPeak,
  hidePanelMpy,
  hidePanelCompare,
  hideSolvent,
  showTwoThreshold,
  hidePanelCyclicVolta
};
var cfg_default = Config;

// src/components/panel/index.tsx

var theme = _styles.createTheme.call(void 0, {
  typography: {
    useNextVariants: true
  },
  palette: {
    background: {
      default: "#D3D3D3"
    }
  }
});
var styles8 = () => ({
  panels: {
    // `display: table` silently defeated both declarations below it: CSS leaves the
    // effect of `max-height` on a table box undefined, and `overflow` does not make one
    // a scroll container. So this panel never capped and never scrolled - it grew to the
    // full height of its accordions (measured at 1512px for five expanded panels against
    // a 748px column) and simply overflowed whatever contained it. That went unnoticed
    // while the host let the page grow; a host that bounds the editor and clips it
    // instead shows the panel truncated at the bottom with no way to scroll to the rest.
    display: "block",
    // Take the height from a bounded parent when there is one; `height: 100%` against an
    // unbounded parent computes to `auto`, so the viewport-derived cap below still
    // applies in a host that does not constrain us (and now actually works).
    height: "100%",
    minHeight: 0,
    // 230, not 220 - see the matching constant in multi_jcamps_viewer.js.
    maxHeight: "calc(90vh - 230px)",
    // ROI
    overflowX: "hidden",
    overflowY: "auto",
    margin: "5px 0 0 0",
    padding: "0 0 0 0",
    width: "100%"
  }
});
var PanelViewer = class extends _react2.default.Component {
  constructor(props) {
    super(props);
    this.state = {
      expand: ["info", "graph"]
    };
    this.onToggleExpand = this.onToggleExpand.bind(this);
    this.handleDescriptionChanged = this.handleDescriptionChanged.bind(this);
  }
  handleDescriptionChanged(_content, _delta, source, editor) {
    if (source === "user") {
      const contentChanged = editor.getContents();
      const { onDescriptionChanged } = this.props;
      if (onDescriptionChanged) {
        onDescriptionChanged(contentChanged);
      }
    }
  }
  onToggleExpand(input) {
    const { expand } = this.state;
    const nextExpand = expand.includes(input) ? expand.filter((item) => item !== input) : [...expand, input];
    this.setState({ expand: nextExpand });
  }
  render() {
    const { expand } = this.state;
    const {
      classes,
      feature,
      integration,
      editorOnly,
      molSvg,
      descriptions,
      layoutSt,
      canChangeDescription,
      jcampIdx,
      entityFileNames,
      curveSt,
      userManualLink,
      subLayoutsInfo,
      exactMass,
      entities,
      hideCyclicVolta
    } = this.props;
    const onExpandInfo = () => this.onToggleExpand("info");
    const onExpandPeak = () => this.onToggleExpand("peak");
    const onExpandMpy = () => this.onToggleExpand("mpy");
    const onExpandCompare = () => this.onToggleExpand("compare");
    const onExpandCyclicVolta = () => this.onToggleExpand("cyclicvolta");
    const onExpandGraphSelection = () => this.onToggleExpand("graph");
    const isExpanded = (name) => expand.includes(name);
    const { listCurves } = curveSt;
    const curveCount = Array.isArray(listCurves) ? listCurves.length : 0;
    const hideGraphSelection = curveCount <= 1 && !format_default.isCyclicVoltaLayout(layoutSt) || format_default.isLCMsLayout(layoutSt);
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.panels), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _styles.StyledEngineProvider, { injectFirst: true, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      _styles.ThemeProvider,
      {
        theme,
        children: [
          hideGraphSelection ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, graph_selection_default, { jcampIdx, entityFileNames, expand: isExpanded("graph"), onExapnd: onExpandGraphSelection, subLayoutsInfo }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            info_default,
            {
              entities,
              feature,
              integration,
              editorOnly,
              expand: isExpanded("info"),
              molSvg,
              exactMass,
              onExpand: onExpandInfo,
              descriptions,
              canChangeDescription,
              onDescriptionChanged: this.handleDescriptionChanged
            }
          ),
          cfg_default.hidePanelPeak(layoutSt) ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, peaks_default, { expand: isExpanded("peak"), onExapnd: onExpandPeak }),
          cfg_default.hidePanelMpy(layoutSt) ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, multiplicity_default, { expand: isExpanded("mpy"), onExapnd: onExpandMpy }),
          cfg_default.hidePanelCompare(layoutSt) || !listCurves || listCurves.length > 1 ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, compare_default, { expand: isExpanded("compare"), onExapnd: onExpandCompare }),
          cfg_default.hidePanelCyclicVolta(layoutSt) || hideCyclicVolta ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            cyclic_voltamery_data_default,
            {
              jcampIdx,
              feature,
              expand: isExpanded("cyclicvolta"),
              onExapnd: onExpandCyclicVolta,
              userManualLink: userManualLink ? userManualLink.cv : void 0
            }
          )
        ]
      }
    ) }) });
  }
};
var mapStateToProps9 = (state) => ({
  layoutSt: state.layout,
  curveSt: state.curve
});
PanelViewer.defaultProps = {
  integration: {}
};
var panel_default = _reactredux.connect.call(void 0, 
  // eslint-disable-line
  mapStateToProps9,
  null
)(with_styles_default(styles8)(PanelViewer));

// src/components/cmd_bar/index.tsx


// src/components/cmd_bar/common.ts

var _Button = require('@mui/material/Button'); var _Button2 = _interopRequireDefault(_Button);
var MuButton = _styles.styled.call(void 0, (0, _Button2.default))({
  border: "1px solid #ccc",
  borderRadius: 4,
  fontFamily: "Helvetica",
  fontSize: 20,
  height: 30,
  lineHeight: "20px",
  minWidth: 30,
  padding: 0,
  width: 30,
  color: "black"
});
MuButton.displayName = "MuButton";
var commonStyle = {
  card: {
    margin: "0 0 5px 0",
    // The outlined selects below (Submit, Write Peaks, Write Intensity, Decimal) are
    // compressed to `selectInput.height = 30`, well under MUI's outlined geometry, so
    // their shrunk InputLabel floats to about -9px - outside this box. Without the
    // padding it only rendered because nothing above clipped; a host that bounds the
    // editor with `overflow: hidden` truncates the labels. Reserve the room here so it
    // holds for any host.
    paddingTop: 10,
    border: "1px solid white",
    borderRadius: 4
  },
  group: {
    display: "inline-block",
    margin: "0px 0px 0px 10px",
    verticalAlign: "middle"
  },
  // Submit's group: the auto left margin takes the free space of its flex line, so it
  // sits at the far right however the toolbar wraps.
  groupRightMost: {
    display: "inline-block",
    margin: "0px 0px 0px auto",
    verticalAlign: "middle"
  },
  groupRight: {
    display: "inline-block",
    margin: "0px 0px 0px 10px",
    verticalAlign: "middle"
  },
  btnHt: {
    backgroundColor: "#2196f3",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#51c6f3"
    }
  },
  iconWp: {
    border: "1px dashed",
    borderRadius: "4px"
  },
  icon: {
    fontSize: 20
  },
  iconMdi: {
    fontSize: 20
  },
  txt: {
    fontFamily: "Helvetica",
    fontSize: 12,
    fontStyle: "italic",
    fontWeight: "bold"
  },
  txtLabel: {
    fontFamily: "Helvetica",
    fontSize: 12
  },
  txtInput: {
    fontFamily: "Helvetica",
    fontSize: 12,
    height: 30
  },
  txtOpt: {
    fontFamily: "Helvetica",
    fontSize: 12
  },
  selectLabel: {
    fontFamily: "Helvetica",
    fontSize: 12
  },
  selectInput: {
    height: 30
  },
  txtLabelBottomInput: {
    fontFamily: "Helvetica",
    backgroundColor: "white",
    fontSize: 12,
    margin: "22% 0 0 7px",
    padding: "0 10px 0 10px",
    transform: "scale(0.75)"
  },
  txtLabelTopInput: {
    fontFamily: "Helvetica",
    backgroundColor: "white",
    fontSize: 12,
    margin: "-8% 0 0 7px",
    padding: "0 10px 0 10px",
    transform: "scale(0.75)"
  }
};
var focusStyle = (criteria, cls) => criteria ? [cls.btnHt] : [];

// src/components/cmd_bar/01_viewer.tsx



var _SpellcheckOutlined = require('@mui/icons-material/SpellcheckOutlined'); var _SpellcheckOutlined2 = _interopRequireDefault(_SpellcheckOutlined);
var _TimelineOutlined = require('@mui/icons-material/TimelineOutlined'); var _TimelineOutlined2 = _interopRequireDefault(_TimelineOutlined);
var _Tooltip = require('@mui/material/Tooltip'); var _Tooltip2 = _interopRequireDefault(_Tooltip);

var styles9 = () => Object.assign(
  {},
  commonStyle
);
var Viewer = ({
  classes,
  isfocusSpectrumSt,
  isfocusAnalysisSt,
  hideCmdAnaViewerSt,
  disableCmdAnaViewerSt,
  setUiViewerTypeAct
}) => {
  const onViewSpectrum = () => setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.SPECTRUM);
  const onViewAnalysis = () => setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.ANALYSIS);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Viewer", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Spectrum Viewer" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isfocusSpectrumSt, classes),
          "btn-sv-bar-spctrum"
        ),
        onClick: onViewSpectrum,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _TimelineOutlined2.default, { className: classes.icon })
      }
    ) }) }),
    hideCmdAnaViewerSt || disableCmdAnaViewerSt ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Analysis Viewer" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isfocusAnalysisSt, classes),
          "btn-sv-bar-analysis"
        ),
        onClick: onViewAnalysis,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _SpellcheckOutlined2.default, { className: classes.icon })
      }
    ) })
  ] });
};
var mapStateToProps10 = (state, props) => ({
  isfocusSpectrumSt: state.ui.viewer === LIST_UI_VIEWER_TYPE.SPECTRUM,
  isfocusAnalysisSt: state.ui.viewer === LIST_UI_VIEWER_TYPE.ANALYSIS,
  hideCmdAnaViewerSt: cfg_default.hideCmdAnaViewer(state.layout) || Boolean(props.editorOnly),
  disableCmdAnaViewerSt: cfg_default.btnCmdAnaViewer(state.layout)
});
var mapDispatchToProps9 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiViewerTypeAct: setUiViewerType
}, dispatch);
var viewer_default = _reactredux.connect.call(void 0, 
  mapStateToProps10,
  mapDispatchToProps9
)(with_styles_default(styles9)(Viewer));

// src/components/cmd_bar/02_zoom.tsx



var _ZoomInOutlined = require('@mui/icons-material/ZoomInOutlined'); var _ZoomInOutlined2 = _interopRequireDefault(_ZoomInOutlined);
var _FindReplaceOutlined = require('@mui/icons-material/FindReplaceOutlined'); var _FindReplaceOutlined2 = _interopRequireDefault(_FindReplaceOutlined);
var _SwapVertOutlined = require('@mui/icons-material/SwapVertOutlined'); var _SwapVertOutlined2 = _interopRequireDefault(_SwapVertOutlined);


var styles10 = () => Object.assign(
  {},
  commonStyle
);
var Zoom = ({
  classes,
  isfocusZoomSt,
  setUiSweepTypeAct,
  showInvertYSt,
  isInvertedYSt,
  toggleInvertYAct
}) => {
  const onSweepZoomIn = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ZOOMIN);
  const onSweepZoomReset = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ZOOMRESET);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Zoom", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Zoom In" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isfocusZoomSt, classes),
          "btn-sv-bar-zoomin"
        ),
        onClick: onSweepZoomIn,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ZoomInOutlined2.default, { className: _classnames2.default.call(void 0, classes.icon, classes.iconWp) })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Reset Zoom" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-zoomreset"
        ),
        onClick: onSweepZoomReset,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _FindReplaceOutlined2.default, { className: classes.icon })
      }
    ) }) }),
    showInvertYSt ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Invert Y-Axis" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isInvertedYSt, classes),
          "btn-sv-bar-invert-y"
        ),
        onClick: () => toggleInvertYAct(),
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _SwapVertOutlined2.default, { className: classes.icon })
      }
    ) }) }) : null
  ] });
};
var mapStateToProps11 = (state) => ({
  isfocusZoomSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ZOOMIN,
  showInvertYSt: cfg_default.showInvertY(state.layout),
  isInvertedYSt: Boolean(state.yInverted)
});
var mapDispatchToProps10 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType,
  toggleInvertYAct: toggleInvertY
}, dispatch);
var zoom_default = _reactredux.connect.call(void 0, 
  mapStateToProps11,
  mapDispatchToProps10
)(with_styles_default(styles10)(Zoom));

// src/components/cmd_bar/03_peak.tsx




var _AddLocationOutlined = require('@mui/icons-material/AddLocationOutlined'); var _AddLocationOutlined2 = _interopRequireDefault(_AddLocationOutlined);

// src/components/cmd_bar/tri_btn.tsx






var styles11 = () => Object.assign(
  {
    btnYes: {
      color: "green"
    },
    btnNo: {
      color: "red"
    },
    btnTxtConfirm: {
      fontFamily: "Helvetica",
      fontSize: 12
    }
  },
  commonStyle
);
var TriBtn = class extends _react2.default.Component {
  constructor(props) {
    super(props);
    this.state = {
      toggled: false
    };
    this.onToggle = this.onToggle.bind(this);
    this.renderStageOne = this.renderStageOne.bind(this);
    this.renderStageTwo = this.renderStageTwo.bind(this);
  }
  onToggle(e) {
    e.stopPropagation();
    e.preventDefault();
    const { toggled } = this.state;
    this.setState({ toggled: !toggled });
  }
  renderStageOne() {
    const {
      content: content2,
      layoutSt,
      children,
      isClearAllDisabled
    } = this.props;
    const { tp } = content2;
    const title = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: tp });
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-one"
        ),
        disabled: isClearAllDisabled === false ? false : cfg_default.btnCmdMpy(layoutSt) && cfg_default.btnCmdIntg(layoutSt),
        onClick: this.onToggle,
        children
      }
    ) }) });
  }
  renderStageTwo() {
    const {
      classes,
      cb
    } = this.props;
    const onExec = (e) => {
      cb();
      this.onToggle(e);
    };
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtLabel, "txt-sv-bar-desc"), children: "Delete ALL?" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        MuButton,
        {
          className: _classnames2.default.call(void 0, 
            "btn-sv-bar-yes"
          ),
          onClick: onExec,
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.btnYes, "txt-sv-bar-yes"), children: "Y" })
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        MuButton,
        {
          className: _classnames2.default.call(void 0, 
            "btn-sv-bar-no"
          ),
          onClick: this.onToggle,
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.btnNo, "txt-sv-bar-no"), children: "N" })
        }
      )
    ] });
  }
  render() {
    const { toggled } = this.state;
    return !toggled ? this.renderStageOne() : this.renderStageTwo();
  }
};
var mapStateToProps12 = (state) => ({
  layoutSt: state.layout
});
var mapDispatchToProps11 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
TriBtn.defaultProps = {
  isClearAllDisabled: false
};
var tri_btn_default = _reactredux.connect.call(void 0, 
  mapStateToProps12,
  mapDispatchToProps11
)(with_styles_default(styles11)(TriBtn));

// src/features/lc-ms/submit/peaks.ts
function formatLcmsPeaksForBackend(hplcMsSt) {
  const allPeaks = [];
  if (hplcMsSt && hplcMsSt.uvvis && hplcMsSt.uvvis.spectraList) {
    hplcMsSt.uvvis.spectraList.forEach((spectrum) => {
      if (spectrum.peaks && spectrum.peaks.length > 0) {
        const { pageValue } = spectrum;
        spectrum.peaks.forEach((peak) => {
          allPeaks.push({ ...peak, wavelength: pageValue });
        });
      }
    });
  }
  return allPeaks;
}
function formatLcmsIntegralsForBackend(hplcMsSt) {
  const allIntegrals = [];
  if (hplcMsSt && hplcMsSt.uvvis && hplcMsSt.uvvis.spectraList) {
    hplcMsSt.uvvis.spectraList.forEach((spectrum) => {
      if (spectrum.integrations && spectrum.integrations.length > 0) {
        const { pageValue } = spectrum;
        spectrum.integrations.forEach((integral) => {
          allIntegrals.push({
            from: integral.xL,
            to: integral.xU,
            value: integral.area,
            integral: integral.absoluteArea,
            wavelength: pageValue
          });
        });
      }
    });
  }
  return allIntegrals;
}
function getLcmsMzPageData(hplcMsSt) {
  const tic = _optionalChain([hplcMsSt, 'optionalAccess', _366 => _366.tic]);
  const ms = _optionalChain([hplcMsSt, 'optionalAccess', _367 => _367.ms]);
  if (!tic || !ms) return null;
  const polarity = tic.polarity || "positive";
  let polarityKey = "neutral";
  if (polarity === "negative") polarityKey = "negative";
  else if (polarity === "positive") polarityKey = "positive";
  const ticDataX = _optionalChain([tic, 'access', _368 => _368[polarityKey], 'optionalAccess', _369 => _369.data, 'optionalAccess', _370 => _370.x]);
  if (!Array.isArray(ticDataX) || !Number.isFinite(tic.currentPageValue)) return null;
  let currentIndex = _optionalChain([ms, 'access', _371 => _371[polarityKey], 'optionalAccess', _372 => _372.pageValues, 'optionalAccess', _373 => _373.findIndex, 'call', _374 => _374(
    (value) => Number.isFinite(value) && Math.abs(value - tic.currentPageValue) < 1e-6
  )]);
  if (!Number.isFinite(currentIndex) || currentIndex < 0) {
    currentIndex = ticDataX.findIndex(
      (x) => Math.abs(x - tic.currentPageValue) < 1e-6
    );
  }
  if (currentIndex < 0) return null;
  const peaks = _optionalChain([ms, 'access', _375 => _375[polarityKey], 'optionalAccess', _376 => _376.peaks, 'optionalAccess', _377 => _377[currentIndex]]);
  return Array.isArray(peaks) ? peaks : null;
}

// src/helpers/extractPeaksEdit.ts
var extractAutoPeaks = (feature, thresSt, shiftSt, layoutSt, atIndex = 0) => {
  const offset = format_default.isMsLayout(layoutSt) || format_default.isLCMsLayout(layoutSt) ? 0 : shiftOffsetAtIndex(shiftSt, atIndex);
  const peaks = Convert2Peak(feature, thresSt.value, offset);
  return peaks;
};
var extractPeaksEdit = (feature, editPeakSt, thresSt, shiftSt, layoutSt, atIndex = 0) => {
  if (format_default.isLCMsLayout(layoutSt)) return [];
  const peaks = extractAutoPeaks(feature, thresSt, shiftSt, layoutSt, atIndex);
  return PksEdit(peaks, editPeakSt);
};

// src/actions/hplc_ms.ts
var normalizeTicPolarity = (value) => {
  if (value === 0 || value === "0") return "positive";
  if (value === 1 || value === "1") return "negative";
  if (value === 2 || value === "2") return "neutral";
  if (value === "positive" || value === "negative" || value === "neutral") return value;
  return "positive";
};
var setLcmsIntegrationsExport = (lcmsIntegrationsExport) => ({
  type: HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT,
  payload: { lcmsIntegrationsExport }
});
var selectWavelength = (payload) => ({
  type: HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH,
  payload
});
var changeTic = (payload) => {
  const rawValue = _nullishCoalesce(_nullishCoalesce(_optionalChain([payload, 'optionalAccess', _378 => _378.target, 'optionalAccess', _379 => _379.value]), () => ( _optionalChain([payload, 'optionalAccess', _380 => _380.polarity]))), () => ( "positive"));
  const polarity = normalizeTicPolarity(rawValue);
  return {
    type: HPLC_MS.SELECT_TIC_CURVE,
    payload: {
      polarity
    }
  };
};
var updateCurrentPageValue2 = (currentPageValue) => ({
  type: HPLC_MS.UPDATE_CURRENT_PAGE_VALUE,
  payload: {
    currentPageValue
  }
});
var uvvisUndo2 = () => ({
  type: HPLC_MS.UVVIS_UNDO
});
var uvvisRedo2 = () => ({
  type: HPLC_MS.UVVIS_REDO
});
var clearIntegrationAllHplcMs2 = (payload) => ({
  type: HPLC_MS.CLEAR_INTEGRATION_ALL_HPLCMS,
  payload
});
var clearAllPeaksHplcMs2 = (payload) => ({
  type: HPLC_MS.CLEAR_ALL_PEAKS_HPLCMS,
  payload
});
var clearHplcMsState = () => ({
  type: HPLC_MS.CLEAR_STATE
});

// src/components/cmd_bar/03_peak.tsx

var styles12 = () => Object.assign(
  {},
  commonStyle
);
var Peak = ({
  classes,
  setUiSweepTypeAct,
  isFocusAddPeakSt,
  disableAddPeakSt,
  isFocusRmPeakSt,
  disableRmPeakSt,
  isFocusSetRefSt,
  disableSetRefSt,
  isHandleMaxAndMinPeaksSt,
  cyclicVoltaState,
  curveSt,
  clearAllPeaksAct,
  feature,
  thresSt,
  shiftSt,
  layoutSt,
  clearAllPeaksHplcMsAct
}) => {
  let onSweepPeakAdd = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_ADD);
  };
  let onSweepPeakDelete = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_DELETE);
  };
  let onSweepAnchorShift = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT);
  };
  const { curveIdx } = curveSt;
  const onClearAll = () => {
    if (layoutSt === LIST_LAYOUT.LC_MS) {
      clearAllPeaksHplcMsAct();
    } else {
      const dataPeaks = extractAutoPeaks(feature, thresSt, shiftSt, layoutSt, curveIdx);
      clearAllPeaksAct({ curveIdx, dataPeaks });
    }
  };
  const showAddPeak = !disableAddPeakSt;
  const showRmPeak = !disableRmPeakSt;
  const showSetRef = !disableSetRefSt;
  const showClearAll = !disableRmPeakSt;
  if (!showAddPeak && !showRmPeak && !showSetRef && !showClearAll) {
    return null;
  }
  if (isHandleMaxAndMinPeaksSt) {
    const { spectraList } = cyclicVoltaState;
    const spectra = spectraList[curveIdx];
    if (spectra) {
      const { isWorkMaxPeak } = spectra;
      if (isWorkMaxPeak) {
        onSweepPeakAdd = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK, curveIdx);
        };
        onSweepPeakDelete = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK, curveIdx);
        };
      } else {
        onSweepPeakAdd = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK, curveIdx);
        };
        onSweepPeakDelete = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK, curveIdx);
        };
      }
      onSweepAnchorShift = () => {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF, curveIdx);
      };
    }
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Peak", children: [
    showAddPeak ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Add Peak" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusAddPeakSt, classes),
          "btn-sv-bar-addpeak"
        ),
        onClick: onSweepPeakAdd,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-addpeak"), children: "P+" })
      }
    ) }) }) : null,
    showRmPeak ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Remove Peak" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusRmPeakSt, classes),
          "btn-sv-bar-rmpeak"
        ),
        onClick: onSweepPeakDelete,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmpeak"), children: "P-" })
      }
    ) }) }) : null,
    showClearAll ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      tri_btn_default,
      {
        content: { tp: "Clear All Peaks" },
        cb: onClearAll,
        isClearAllDisabled: false,
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmallpeaks"), children: "P" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-rmallpeaks"), children: "x" })
        ]
      }
    ) : null,
    showSetRef ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Set Reference" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusSetRefSt, classes),
          "btn-sv-bar-setref"
        ),
        onClick: onSweepAnchorShift,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _AddLocationOutlined2.default, { className: classes.icon })
      }
    ) }) }) : null
  ] });
};
var mapStateToProps13 = (state) => ({
  isFocusAddPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_ADD || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK,
  disableAddPeakSt: cfg_default.btnCmdAddPeak(state.layout),
  isFocusRmPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_DELETE || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK,
  disableRmPeakSt: cfg_default.btnCmdRmPeak(state.layout),
  isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
  disableSetRefSt: cfg_default.btnCmdSetRef(state.layout),
  isHandleMaxAndMinPeaksSt: !cfg_default.hidePanelCyclicVolta(state.layout),
  cyclicVoltaState: state.cyclicvolta,
  curveSt: state.curve,
  editPeakSt: state.editPeak.present,
  thresSt: state.threshold.list[state.curve.curveIdx],
  layoutSt: state.layout,
  shiftSt: state.shift
});
var mapDispatchToProps12 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType,
  clearAllPeaksAct: clearAllPeaks2,
  clearAllPeaksHplcMsAct: clearAllPeaksHplcMs2
}, dispatch);
var peak_default = _reactredux.connect.call(void 0, 
  mapStateToProps13,
  mapDispatchToProps12
)(with_styles_default(styles12)(Peak));

// src/components/cmd_bar/04_integration.tsx




var _TextField = require('@mui/material/TextField'); var _TextField2 = _interopRequireDefault(_TextField);
var _react5 = require('@mdi/react'); var _react6 = _interopRequireDefault(_react5);
var _js = require('@mdi/js');

// src/actions/integration.ts
var setIntegrationFkr = (payload) => ({
  type: INTEGRATION.SET_FKR,
  payload
});
var clearIntegrationAll = (payload) => ({
  type: INTEGRATION.CLEAR_ALL,
  payload
});
var splitIntegration = (payload) => ({
  type: INTEGRATION.SPLIT,
  payload
});
var addVisualSplitLine2 = (payload) => ({
  type: INTEGRATION.ADD_VISUAL_SPLIT,
  payload
});
var removeVisualSplitLine2 = (payload) => ({
  type: INTEGRATION.RM_VISUAL_SPLIT,
  payload
});

// src/components/cmd_bar/04_integration.tsx

var styles13 = () => Object.assign(
  {
    field: {
      width: 80
    },
    txtIcon: {},
    cancelBtn: {
      borderColor: "#d32f2f",
      color: "#d32f2f",
      "&:hover": {
        backgroundColor: "#ffebee"
      }
    }
  },
  commonStyle
);
var iconSize = "16px";
var setFactor = (classes, integrationSt, setIntegrationFkrAct, curveIdx) => {
  const onFactorChanged = (e) => {
    e.target.blur();
    setIntegrationFkrAct({
      factor: e.target.value,
      curveIdx
    });
  };
  const onEnterPress = (e) => {
    if (e.key === "Enter") {
      setIntegrationFkrAct({
        factor: e.target.value,
        curveIdx
      });
    }
  };
  let refFactor = 1;
  const { integrations } = integrationSt;
  if (integrations && curveIdx < integrations.length) {
    const selectedIntegration = integrations[curveIdx];
    refFactor = selectedIntegration.refFactor || 1;
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _TextField2.default,
    {
      className: classes.field,
      id: "intg-factor-name",
      type: "number",
      value: refFactor,
      margin: "none",
      InputProps: {
        className: _classnames2.default.call(void 0, classes.txtInput, "txtfield-sv-bar-input")
      },
      label: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtLabel, "txtfield-sv-bar-label"), children: "Ref Area" }),
      onChange: onFactorChanged,
      onBlur: onFactorChanged,
      onKeyUp: onEnterPress,
      variant: "outlined"
    }
  );
};
var iconColor = (criteria) => criteria ? "#fff" : "#000";
var Integration = ({
  classes,
  ignoreRef,
  showIntegSplitToolsSt,
  isDisableSt,
  isFocusAddIntgSt,
  isFocusRmIntgSt,
  isFocusSetRefSt,
  isFocusSplitIntgSt,
  isFocusVisualSplitIntgSt,
  setUiSweepTypeAct,
  setIntegrationFkrAct,
  clearIntegrationAllAct,
  curveSt,
  integrationSt,
  clearIntegrationAllHplcMsAct,
  layoutSt
}) => {
  const { curveIdx } = curveSt;
  const onCancelTool = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ZOOMIN, curveIdx);
  const onSweepIntegtAdd = () => {
    if (isFocusAddIntgSt) {
      clearPendingIntegrationDraft();
      onCancelTool();
      return;
    }
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.INTEGRATION_ADD, curveIdx);
  };
  const onSweepIntegtRm = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.INTEGRATION_RM);
  const onSweepIntegtSR = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.INTEGRATION_SET_REF);
  const onClearAll = () => {
    if (layoutSt === LIST_LAYOUT.LC_MS) {
      clearIntegrationAllHplcMsAct();
    } else {
      clearIntegrationAllAct({ curveIdx });
    }
  };
  const onSweepIntegtSplit = () => {
    if (isFocusSplitIntgSt) {
      onCancelTool();
      return;
    }
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT, curveIdx);
  };
  const onSweepIntegtVisualSplit = () => {
    if (isFocusVisualSplitIntgSt) {
      onCancelTool();
      return;
    }
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT, curveIdx);
  };
  if (isDisableSt) {
    return null;
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Add Integration" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          isFocusAddIntgSt ? classes.cancelBtn : focusStyle(false, classes),
          "btn-add-inter"
        ),
        onClick: onSweepIntegtAdd,
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _react6.default,
            {
              path: isFocusAddIntgSt ? _js.mdiClose : _js.mdiMathIntegral,
              size: iconSize,
              color: isFocusAddIntgSt ? "#d32f2f" : iconColor(false),
              className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-addint")
            }
          ),
          isFocusAddIntgSt ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-addint"), children: "+" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Remove Integration" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusRmIntgSt, classes),
          "btn-remove-inter"
        ),
        onClick: onSweepIntegtRm,
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _react6.default,
            {
              path: _js.mdiMathIntegral,
              size: iconSize,
              color: iconColor(isFocusRmIntgSt),
              className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-rmint")
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-rmint"), children: "-" })
        ]
      }
    ) }) }),
    ignoreRef ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Set Integration Reference" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusSetRefSt, classes),
          "btn-set-inter-ref"
        ),
        onClick: onSweepIntegtSR,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _react6.default,
          {
            path: _js.mdiReflectVertical,
            size: iconSize,
            color: iconColor(isFocusSetRefSt),
            className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-refint")
          }
        )
      }
    ) }) }),
    showIntegSplitToolsSt ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Split Integration" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        MuButton,
        {
          className: _classnames2.default.call(void 0, 
            isFocusSplitIntgSt ? classes.cancelBtn : focusStyle(false, classes),
            "btn-split-inter"
          ),
          onClick: onSweepIntegtSplit,
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _react6.default,
              {
                path: isFocusSplitIntgSt ? _js.mdiClose : _js.mdiMathIntegral,
                size: iconSize,
                color: isFocusSplitIntgSt ? "#d32f2f" : iconColor(false),
                className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-splitint")
              }
            ),
            isFocusSplitIntgSt ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-splitint"), children: "/" })
          ]
        }
      ) }) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Visual Split Integration" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        MuButton,
        {
          className: _classnames2.default.call(void 0, 
            isFocusVisualSplitIntgSt ? classes.cancelBtn : focusStyle(false, classes),
            "btn-visual-split-inter"
          ),
          onClick: onSweepIntegtVisualSplit,
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _react6.default,
              {
                path: isFocusVisualSplitIntgSt ? _js.mdiClose : _js.mdiMathIntegral,
                size: iconSize,
                color: isFocusVisualSplitIntgSt ? "#d32f2f" : iconColor(false),
                className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-visualsplitint")
              }
            ),
            isFocusVisualSplitIntgSt ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-visualsplitint"), children: "|" })
          ]
        }
      ) }) })
    ] }) : null,
    !ignoreRef ? setFactor(
      classes,
      integrationSt,
      setIntegrationFkrAct,
      curveIdx
    ) : null,
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      tri_btn_default,
      {
        content: { tp: "Clear All Integration" },
        cb: onClearAll,
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _react6.default,
            {
              path: _js.mdiMathIntegral,
              size: iconSize,
              color: iconColor(false),
              className: _classnames2.default.call(void 0, classes.iconMdi, "icon-sv-bar-rmallint")
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, classes.txtIcon, "txt-sv-bar-rmallint"), children: "x" })
        ]
      }
    )
  ] });
};
var mapStateToProps14 = (state) => ({
  isDisableSt: cfg_default.btnCmdIntg(state.layout),
  isFocusAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  isFocusRmIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_RM,
  isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SET_REF,
  isFocusSplitIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
  isFocusVisualSplitIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
  ignoreRef: format_default.isHplcUvVisLayout(state.layout),
  showIntegSplitToolsSt: cfg_default.showIntegSplitTools(state.layout),
  curveSt: state.curve,
  integrationSt: state.integration.present,
  layoutSt: state.layout
});
var mapDispatchToProps13 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType,
  setIntegrationFkrAct: setIntegrationFkr,
  clearIntegrationAllAct: clearIntegrationAll,
  clearIntegrationAllHplcMsAct: clearIntegrationAllHplcMs2
}, dispatch);
var integration_default = _reactredux.connect.call(void 0, 
  mapStateToProps14,
  mapDispatchToProps13
)(with_styles_default(styles13)(Integration));

// src/components/cmd_bar/05_multiplicity.tsx





var styles14 = () => Object.assign(
  {},
  commonStyle
);
var Multiplicity = ({
  classes,
  isFocusAddMpySt,
  disableAddMpySt,
  isFocusRmMpySt,
  isFocusAddPeakSt,
  isFocusRmPeakSt,
  disableMpyPeakSt,
  setUiSweepTypeAct,
  clearMpyAllAct,
  curveSt,
  multiplicitySt
}) => {
  const onSweepMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD);
  const onOneMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM);
  const onPeakMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD);
  const onPeakMutRm = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM);
  const { curveIdx } = curveSt;
  const onClearAll = () => {
    const stack = _optionalChain([multiplicitySt, 'optionalAccess', _381 => _381.multiplicities, 'optionalAccess', _382 => _382[curveIdx], 'optionalAccess', _383 => _383.stack]) || [];
    const xExtents = stack.map((m) => m.xExtent).filter(Boolean);
    clearMpyAllAct({ curveIdx, xExtents });
  };
  if (disableAddMpySt) {
    return null;
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Add Multiplicity" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusAddMpySt, classes),
          "btn-sv-bar-addmpy"
        ),
        onClick: onSweepMutAdd,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-addmpy"), children: "J+" })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Remove Multiplicity" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusRmMpySt, classes),
          "btn-sv-bar-rmmpy"
        ),
        onClick: onOneMutAdd,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmmpy"), children: "J-" })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Add Peak for Multiplicity" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusAddPeakSt, classes),
          "btn-sv-bar-addpeakmpy"
        ),
        disabled: disableMpyPeakSt,
        onClick: onPeakMutAdd,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-addpeakmpy"), children: "JP+" })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Remove Peak for Multiplicity" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusRmPeakSt, classes),
          "btn-sv-bar-rmpeakmpy"
        ),
        disabled: disableMpyPeakSt,
        onClick: onPeakMutRm,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmpeakmpy"), children: "JP-" })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      tri_btn_default,
      {
        content: { tp: "Clear All Multiplicity" },
        cb: onClearAll,
        isClearAllDisabled: false,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmallmpy"), children: "Jx" })
      }
    )
  ] });
};
var mapStateToProps15 = (state) => ({
  isFocusAddMpySt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD,
  disableAddMpySt: cfg_default.btnCmdMpy(state.layout),
  isFocusRmMpySt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM,
  disableRmMpySt: cfg_default.btnCmdMpy(state.layout),
  isFocusAddPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD,
  isFocusRmPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM,
  disableMpyPeakSt: cfg_default.btnCmdMpyPeak(state.layout, state.multiplicity.present, state.curve.curveIdx),
  curveSt: state.curve,
  multiplicitySt: state.multiplicity.present
});
var mapDispatchToProps14 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType,
  clearMpyAllAct: clearMpyAll
}, dispatch);
var multiplicity_default2 = _reactredux.connect.call(void 0, 
  mapStateToProps15,
  mapDispatchToProps14
)(with_styles_default(styles14)(Multiplicity));

// src/components/cmd_bar/06_undo_redo.tsx




var _RedoOutlined = require('@mui/icons-material/RedoOutlined'); var _RedoOutlined2 = _interopRequireDefault(_RedoOutlined);
var _UndoOutlined = require('@mui/icons-material/UndoOutlined'); var _UndoOutlined2 = _interopRequireDefault(_UndoOutlined);

var styles15 = () => Object.assign(
  {},
  commonStyle
);
var UndoRedo = ({
  classes,
  canUndo,
  canRedo,
  onUndoAct,
  onRedoAct
}) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Undo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MuButton,
    {
      className: _classnames2.default.call(void 0, 
        "btn-sv-bar-undo"
      ),
      disabled: !canUndo,
      onClick: onUndoAct,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _UndoOutlined2.default, { className: classes.icon })
    }
  ) }) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Redo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MuButton,
    {
      className: _classnames2.default.call(void 0, 
        "btn-sv-bar-redo"
      ),
      disabled: !canRedo,
      onClick: onRedoAct,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _RedoOutlined2.default, { className: classes.icon })
    }
  ) }) })
] });
var canUndoFunc = (state) => state.editPeak.past.length > 0 || state.integration.past.length > 0 || state.multiplicity.past.length > 0;
var canRedoFunc = (state) => state.editPeak.future.length > 0 || state.integration.future.length > 0 || state.multiplicity.future.length > 0;
var mapStateToProps16 = (state) => ({
  canUndo: canUndoFunc(state),
  canRedo: canRedoFunc(state)
});
var mapDispatchToProps15 = (dispatch) => ({
  onUndoAct: () => {
    dispatch(_reduxundo.ActionCreators.undo());
  },
  onRedoAct: () => {
    dispatch(_reduxundo.ActionCreators.redo());
  }
});
var undo_redo_default = _reactredux.connect.call(void 0, 
  mapStateToProps16,
  mapDispatchToProps15
)(with_styles_default(styles15)(UndoRedo));

// src/components/cmd_bar/r01_layout.tsx











// src/components/cmd_bar/r02_scan.tsx










var _CloudDoneOutlined = require('@mui/icons-material/CloudDoneOutlined'); var _CloudDoneOutlined2 = _interopRequireDefault(_CloudDoneOutlined);
var _HowToRegOutlined = require('@mui/icons-material/HowToRegOutlined'); var _HowToRegOutlined2 = _interopRequireDefault(_HowToRegOutlined);


// src/actions/scan.ts
var setScanTarget = (payload) => ({
  type: SCAN.SET_TARGET,
  payload
});
var resetScanTarget = () => ({
  type: SCAN.SET_TARGET,
  payload: false
});
var toggleScanIsAuto = (payload) => ({
  type: SCAN.TOGGLE_ISAUTO,
  payload
});

// src/components/cmd_bar/r02_scan.tsx

var styles16 = () => Object.assign(
  {
    fieldScan: {
      width: 90
    }
  },
  commonStyle
);
var restoreIcon = (classes, hasEdit, isEdit) => hasEdit && isEdit ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HowToRegOutlined2.default, { className: classes.icon }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CloudDoneOutlined2.default, { className: classes.icon });
var restoreTp = (hasEdit, isEdit) => hasEdit && isEdit ? "User Defined Scan" : "Auto Picked Scan";
var btnRestore = (classes, hasEdit, isEdit, toggleEditAct) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: restoreTp(hasEdit, isEdit) }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  MuButton,
  {
    className: _classnames2.default.call(void 0, 
      "btn-sv-bar-scanrst"
    ),
    disabled: !hasEdit,
    onClick: toggleEditAct,
    children: restoreIcon(classes, hasEdit, isEdit)
  }
) }) });
var btnRrfresh = (classes, disabled, refreshAct) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Refresh Scan" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  MuButton,
  {
    className: _classnames2.default.call(void 0, 
      "btn-sv-bar-scanrfs"
    ),
    disabled,
    onClick: refreshAct,
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _RefreshOutlined2.default, { className: classes.icon })
  }
) }) });
var scanSelect = (classes, feature, scanSt, onChange) => {
  const { target, count } = scanSt;
  if (!count) return null;
  const range = [...Array(count + 1).keys()].slice(1);
  const content2 = range.map((num) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: num, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-scan"), children: `scan ${num}` }) }, num));
  const defaultValue = scanSt.isAuto || !feature.scanEditTarget ? feature.scanAutoTarget : feature.scanEditTarget;
  const selValue = target || defaultValue || 1;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldScan),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-scan-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Current Scan" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-scan-label",
            label: "Current Scan",
            value: selValue,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-scan"),
            children: content2
          }
        )
      ]
    }
  );
};
var Scan = ({
  classes,
  feature,
  hasEdit,
  layoutSt,
  scanSt,
  setScanTargetAct,
  resetScanTargetAct,
  toggleScanIsAutoAct
}) => {
  const isMs = ["MS"].indexOf(layoutSt) >= 0;
  if (!isMs) return null;
  const onChange = (e) => setScanTargetAct(e.target.value);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
    scanSelect(
      classes,
      feature,
      scanSt,
      onChange
    ),
    btnRrfresh(
      classes,
      false,
      resetScanTargetAct
    ),
    btnRestore(
      classes,
      hasEdit,
      !scanSt.isAuto,
      toggleScanIsAutoAct
    )
  ] });
};
var mapStateToProps17 = (state) => ({
  layoutSt: state.layout,
  scanSt: state.scan
});
var mapDispatchToProps16 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setScanTargetAct: setScanTarget,
  resetScanTargetAct: resetScanTarget,
  toggleScanIsAutoAct: toggleScanIsAuto
}, dispatch);
var r02_scan_default = _reactredux.connect.call(void 0, 
  mapStateToProps17,
  mapDispatchToProps16
)(with_styles_default(styles16)(Scan));

// src/actions/shift.ts
var setShiftRef = (payload) => ({
  type: SHIFT.SET_REF,
  payload
});

// src/components/cmd_bar/r01_layout.tsx

var styles17 = () => Object.assign(
  {
    fieldShift: {
      width: 160
    },
    fieldLayout: {
      width: 100
    }
  },
  commonStyle
);
var chemSubStyle2 = {
  fontSize: "0.85em",
  position: "relative",
  top: "0.24em",
  lineHeight: 1
};
var renderReadableSubscript2 = (txt = "") => {
  if (typeof txt !== "string") return txt;
  const regex = /([A-Za-z])(\d+)/g;
  if (!regex.test(txt)) return txt;
  regex.lastIndex = 0;
  const parts = [];
  let cursor = 0;
  let match = regex.exec(txt);
  while (match) {
    const [raw, prefix, digits] = match;
    const at = match.index;
    if (at > cursor) parts.push(txt.slice(cursor, at));
    parts.push(prefix);
    parts.push(
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: chemSubStyle2, children: digits }, `${at}-${digits}`)
    );
    cursor = at + raw.length;
    match = regex.exec(txt);
  }
  if (cursor < txt.length) parts.push(txt.slice(cursor));
  return parts;
};
var shiftSelect = (classes, layoutSt, setShiftRefAct, shiftSt, curveSt) => {
  if (cfg_default.hideSolvent(layoutSt)) {
    return null;
  }
  const { curveIdx } = curveSt;
  const { shifts } = shiftSt;
  const selectedShift = shifts[curveIdx] || {};
  const listShift = getListShift(layoutSt) || [];
  const shiftRefName = _optionalChain([selectedShift, 'optionalAccess', _384 => _384.ref, 'optionalAccess', _385 => _385.name]) || "";
  const isInList = listShift.some((r) => r.name === shiftRefName);
  const selectValue = isInList ? shiftRefName : "";
  const onChange = (e) => {
    const name = e.target.value;
    const refObj = listShift.find((r) => r.name === name);
    if (refObj) {
      setShiftRefAct({ dataToSet: refObj, curveIdx });
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.FormControl, { className: _classnames2.default.call(void 0, classes.fieldShift), variant: "outlined", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-solvent-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Reference" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _material.Select,
      {
        value: selectValue,
        labelId: "select-solvent-label",
        label: "Solvent",
        onChange,
        className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-shift"),
        children: listShift.map((ref) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: ref.name, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-shift"), children: [
          renderReadableSubscript2(ref.name),
          `: ${format_default.strNumberFixedDecimal(ref.value, 2)} ppm`
        ] }) }, ref.name))
      }
    )
  ] });
};
var layoutSelect = (classes, layoutSt, updateLayoutAct) => {
  const onChange = (e) => updateLayoutAct(e.target.value);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLayout),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-layout-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Layout" }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.Select,
          {
            labelId: "select-layout-label",
            label: "Layout",
            value: layoutSt,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.PLAIN, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "plain" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.IR, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "IR" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.RAMAN, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "RAMAN" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.UVVIS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "UV/VIS" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.HPLC_UVVIS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "HPLC UV/VIS" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.TGA, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "TGA (THERMOGRAVIMETRIC ANALYSIS)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.DSC, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "DSC (DIFFERENTIAL SCANNING CALORIMETRY)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.XRD, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "XRD (X-RAY DIFFRACTION)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.H1, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "1" }),
                "H"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.C13, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "13" }),
                "C"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.F19, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "19" }),
                "F"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.P31, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "31" }),
                "P"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.N15, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "15" }),
                "N"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.Si29, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "29" }),
                "Si"
              ] }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.MS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "MS" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.LC_MS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "LC/MS" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.CYCLIC_VOLTAMMETRY, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "CV (CYCLIC VOLTAMMETRY)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.CDS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "CDS (CIRCULAR DICHROISM SPECTROSCOPY)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.SEC, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "SEC" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.GC, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "GC (GAS CHROMATOGRAPHY)" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.AIF, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "SORPTION-DESORPTION" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.EMISSIONS, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "EMISSIONS" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.DLS_ACF, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "DLS ACF" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: LIST_LAYOUT.DLS_INTENSITY, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: "DLS INTENSITY" }) })
            ]
          }
        )
      ]
    }
  );
};
var PLACEHOLDER = "- - -";
var norm = (s) => (s || "").toString().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
function solventKeyOf(feature) {
  const r = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([feature, 'optionalAccess', _386 => _386.metadata, 'optionalAccess', _387 => _387.solventName]), () => ( _optionalChain([feature, 'optionalAccess', _388 => _388.metadata, 'optionalAccess', _389 => _389.solvent]))), () => ( _optionalChain([feature, 'optionalAccess', _390 => _390.meta, 'optionalAccess', _391 => _391.solventName]))), () => ( _optionalChain([feature, 'optionalAccess', _392 => _392.meta, 'optionalAccess', _393 => _393.solvent]))), () => ( _optionalChain([feature, 'optionalAccess', _394 => _394.solventName]))), () => ( _optionalChain([feature, 'optionalAccess', _395 => _395.solvent]))), () => ( null));
  const a = _nullishCoalesce(_nullishCoalesce(_optionalChain([feature, 'optionalAccess', _396 => _396.metadata, 'optionalAccess', _397 => _397.solvent_label]), () => ( _optionalChain([feature, 'optionalAccess', _398 => _398.metadata, 'optionalAccess', _399 => _399.solventLabel]))), () => ( null));
  const raw = r && r !== PLACEHOLDER ? r : null;
  const alt = a && a !== PLACEHOLDER ? a : null;
  return norm(raw || alt || "");
}
function pickBestRef(list, key) {
  if (!key || !_optionalChain([list, 'optionalAccess', _400 => _400.length])) return null;
  const scored = [];
  list.forEach((r) => {
    const nLabel = norm(r.label);
    const nName = norm(r.name);
    const nNsdb = norm(r.nsdb);
    let s = 0;
    if (nLabel && nLabel === key) s += 3;
    if (nNsdb && nNsdb.includes(key)) s += 2;
    if (nName && nName.includes(key)) s += 1;
    if (s > 0) scored.push({ r, s });
  });
  if (!scored.length) return null;
  let max7 = 0;
  scored.forEach((x) => {
    if (x.s > max7) max7 = x.s;
  });
  let cand = scored.filter((x) => x.s === max7).map((x) => x.r);
  if (cand.length > 1) {
    const vals = cand.map((c) => typeof c.value === "number" ? c.value : null).filter((v) => v != null).sort((a, b) => a - b);
    if (vals.length) {
      const m = vals[Math.floor(vals.length / 2)];
      cand = cand.slice().sort((a, b) => Math.abs((_nullishCoalesce(a.value, () => ( m))) - m) - Math.abs((_nullishCoalesce(b.value, () => ( m))) - m));
    }
    if (cand.length > 1) {
      cand.sort((a, b) => (_optionalChain([a, 'access', _401 => _401.name, 'optionalAccess', _402 => _402.length]) || 0) - (_optionalChain([b, 'access', _403 => _403.name, 'optionalAccess', _404 => _404.length]) || 0));
    }
  }
  return cand[0] || null;
}
function isRefUnset(shiftSt, curveIdx, list) {
  const name = _optionalChain([shiftSt, 'optionalAccess', _405 => _405.shifts, 'optionalAccess', _406 => _406[curveIdx], 'optionalAccess', _407 => _407.ref, 'optionalAccess', _408 => _408.name]) || "";
  if (!name || name === PLACEHOLDER) return true;
  return !(list || []).some((r) => r.name === name);
}
var Layout = ({
  classes,
  feature,
  hasEdit,
  layoutSt,
  setShiftRefAct,
  updateLayoutAct,
  curveSt,
  shiftSt
}) => {
  const { curveIdx } = curveSt;
  const list = getListShift(layoutSt) || [];
  const unset = isRefUnset(shiftSt, curveIdx, list);
  const key = solventKeyOf(feature);
  const best = pickBestRef(list, key);
  _react.useEffect.call(void 0, () => {
    if (unset && best) setShiftRefAct({ dataToSet: best, curveIdx });
  }, [unset, best, curveIdx, setShiftRefAct]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.groupRight, children: [
    layoutSelect(classes, layoutSt, updateLayoutAct),
    shiftSelect(classes, layoutSt, setShiftRefAct, shiftSt, curveSt),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r02_scan_default, { feature, hasEdit })
  ] });
};
var mapStateToProps18 = (state) => ({
  layoutSt: state.layout,
  curveSt: state.curve,
  shiftSt: state.shift
});
var mapDispatchToProps17 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setShiftRefAct: setShiftRef,
  updateLayoutAct: updateLayout
}, dispatch);
var r01_layout_default = _reactredux.connect.call(void 0, 
  mapStateToProps18,
  mapDispatchToProps17
)(with_styles_default(styles17)(Layout));

// src/components/cmd_bar/r03_threshold.tsx














// src/actions/threshold.ts
var updateThresholdValue2 = (payload) => ({
  type: THRESHOLD.UPDATE_VALUE,
  payload
});
var resetThresholdValue2 = (payload = false) => ({
  type: THRESHOLD.RESET_VALUE,
  payload
});
var toggleThresholdIsEdit = (payload) => ({
  type: THRESHOLD.TOGGLE_ISEDIT,
  payload
});

// src/components/cmd_bar/r03_threshold.tsx

var styles18 = () => Object.assign(
  {
    field: {
      width: 110
    },
    txtIcon: {}
  },
  commonStyle
);
var txtPercent = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputAdornment, { position: "end", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-percent", children: "%" }) });
var setThreshold = (classes, thresVal, updateThresholdValueAct, curveSt) => {
  const { curveIdx } = curveSt;
  const onBlur = (e) => updateThresholdValueAct({ value: e.target.value, curveIdx });
  const onChange = (e) => updateThresholdValueAct({ value: e.target.value, curveIdx });
  const onEnterPress = (e) => {
    if (e.key === "Enter") {
      updateThresholdValueAct({ value: e.target.value, curveIdx });
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.FormControl, { variant: "outlined", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { className: _classnames2.default.call(void 0, classes.txtLabelTopInput), children: "Threshold" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _material.TextField,
      {
        className: classes.field,
        id: "outlined-name",
        placeholder: "N.A.",
        type: "number",
        value: thresVal || 0.01,
        margin: "none",
        InputProps: {
          endAdornment: txtPercent(),
          className: _classnames2.default.call(void 0, classes.txtInput, "txtfield-sv-bar-input"),
          inputProps: { min: 0.01 }
        },
        onChange,
        onBlur,
        onKeyPress: onEnterPress,
        variant: "outlined"
      }
    )
  ] });
};
var restoreIcon2 = (classes, hasEdit, isEdit) => hasEdit && isEdit ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HowToRegOutlined2.default, { className: classes.icon }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CloudDoneOutlined2.default, { className: classes.icon });
var restoreTp2 = (hasEdit, isEdit) => hasEdit && isEdit ? "User Defined Threshold" : "Auto Picked Threshold";
var Threshold = ({
  classes,
  feature,
  hasEdit,
  hideThresSt,
  thresValSt,
  isEditSt,
  curveSt,
  hplcMsSt,
  layoutSt = void 0,
  updateThresholdValueAct,
  resetThresholdValueAct,
  toggleThresholdIsEditAct
}) => {
  const isLcMs = format_default.isLCMsLayout(layoutSt);
  let thresVal;
  if (isLcMs) {
    thresVal = _optionalChain([hplcMsSt, 'optionalAccess', _409 => _409.threshold, 'optionalAccess', _410 => _410.value]) != null ? hplcMsSt.threshold.value : _nullishCoalesce(_nullishCoalesce(_optionalChain([feature, 'optionalAccess', _411 => _411.thresRef]), () => ( thresValSt)), () => ( 5));
  } else {
    thresVal = thresValSt || (feature ? feature.thresRef : _optionalChain([hplcMsSt, 'optionalAccess', _412 => _412.threshold, 'optionalAccess', _413 => _413.value]));
  }
  const { curveIdx } = curveSt;
  const onResetThreshold = () => resetThresholdValueAct({ value: false, curveIdx });
  const onToggleThresholdIsEdit = () => toggleThresholdIsEditAct({ curveIdx });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.groupRight, children: [
    setThreshold(classes, thresVal, updateThresholdValueAct, curveSt),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Restore Threshold" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-thresref"
        ),
        disabled: cfg_default.btnCmdThres(thresVal),
        onClick: onResetThreshold,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _RefreshOutlined2.default, { className: classes.icon })
      }
    ) }) }),
    hideThresSt ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: restoreTp2(hasEdit, isEditSt) }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-thresrst"
        ),
        disabled: cfg_default.btnCmdThres(thresVal),
        onClick: onToggleThresholdIsEdit,
        children: restoreIcon2(classes, hasEdit, isEditSt)
      }
    ) }) })
  ] });
};
var mapStateToProps19 = (state) => ({
  hideThresSt: cfg_default.hideCmdThres(state.layout),
  isEditSt: state.threshold.list[state.curve.curveIdx].isEdit,
  thresValSt: parseFloat(state.threshold.list[state.curve.curveIdx].value) || 0,
  curveSt: state.curve,
  hplcMsSt: state.hplcMs,
  layoutSt: state.layout
});
var mapDispatchToProps18 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateThresholdValueAct: updateThresholdValue2,
  resetThresholdValueAct: resetThresholdValue2,
  toggleThresholdIsEditAct: toggleThresholdIsEdit
}, dispatch);
var r03_threshold_default = _reactredux.connect.call(void 0, 
  mapStateToProps19,
  mapDispatchToProps18
)(with_styles_default(styles18)(Threshold));

// src/components/cmd_bar/r04_submit.tsx










// src/components/cmd_bar/r05_submit_btn.tsx



var _PlayCircleOutline = require('@mui/icons-material/PlayCircleOutline'); var _PlayCircleOutline2 = _interopRequireDefault(_PlayCircleOutline);

// src/helpers/forecast.ts
var EMPTY_PREDICTIONS = { outline: {}, output: { result: [] } };
var curvePredictions = (forecastSt, curveIdx) => {
  const byCurve = forecastSt && forecastSt.predictionsByCurve || {};
  if (Object.prototype.hasOwnProperty.call(byCurve, curveIdx)) return byCurve[curveIdx];
  if (Object.keys(byCurve).length > 0) return EMPTY_PREDICTIONS;
  return forecastSt ? forecastSt.predictions : void 0;
};
var hasCurvePredictions = (forecastSt) => Object.keys(forecastSt && forecastSt.predictionsByCurve || {}).length > 0;
var submittedPredictions = (forecastSt, curveIdx, curveCount) => {
  if (curveCount > 1 && !hasCurvePredictions(forecastSt)) return EMPTY_PREDICTIONS;
  return curvePredictions(forecastSt, curveIdx);
};

// src/components/cmd_bar/r05_submit_btn.tsx

var styles19 = () => Object.assign(
  {},
  commonStyle
);
var getAxesSelection = (axesUnitsSt, curveIdx) => {
  const axes = _optionalChain([axesUnitsSt, 'optionalAccess', _414 => _414.axes]);
  if (!Array.isArray(axes) || axes.length === 0) return { xUnit: "", yUnit: "" };
  const idx = Number.isFinite(curveIdx) ? curveIdx : 0;
  return axes[idx] || axes[0] || {
    xUnit: "",
    yUnit: ""
  };
};
var resolveAxisLabels = (xLabel, yLabel, axesUnitsSt, curveIdx) => {
  const { xUnit, yUnit } = getAxesSelection(axesUnitsSt, curveIdx);
  return {
    xLabel: xUnit === "" ? xLabel : xUnit,
    yLabel: yUnit === "" ? yLabel : yUnit
  };
};
var getBaseCurrentUnit = (label) => /mA/i.test(String(label)) ? "mA" : "A";
var buildCvAxisYLabel = (yLabel, cyclicvoltaSt) => {
  const baseUnit = getBaseCurrentUnit(yLabel);
  const areaUnit = _optionalChain([cyclicvoltaSt, 'optionalAccess', _415 => _415.areaUnit]) || "cm\xB2";
  if (_optionalChain([cyclicvoltaSt, 'optionalAccess', _416 => _416.useCurrentDensity])) {
    return `Current density in ${baseUnit}/${areaUnit}`;
  }
  return `Current in ${baseUnit}`;
};
var computeCvYScaleFactor = (feature, cyclicvoltaSt) => {
  if (!_optionalChain([cyclicvoltaSt, 'optionalAccess', _417 => _417.useCurrentDensity])) return 1;
  const rawArea = Number(cyclicvoltaSt.areaValue === "" ? 1 : cyclicvoltaSt.areaValue) || 1;
  const areaUnit = cyclicvoltaSt.areaUnit || "cm\xB2";
  const safeArea = rawArea > 0 ? rawArea : 1;
  const areaInCm2 = areaUnit === "mm\xB2" ? safeArea / 100 : safeArea;
  let factor = 1 / areaInCm2;
  const baseY = feature && feature.yUnit ? String(feature.yUnit) : "A";
  if (/mA/i.test(baseY)) {
    factor *= 1e3;
  }
  return factor;
};
var defaultThreshold = {
  isEdit: true,
  value: false,
  upper: false,
  lower: false
};
var LCMS_INTEGRATIONS_EXPORT_MODES = ["percent", "area", "both"];
var isLcmsIntegrationsExportMode = (v) => typeof v === "string" && LCMS_INTEGRATIONS_EXPORT_MODES.includes(v);
var resolveLcmsIntegrationsExportForSubmit = (analysis, hplcMsSt) => {
  if (isLcmsIntegrationsExportMode(_optionalChain([analysis, 'optionalAccess', _418 => _418.lcmsIntegrationsExport]))) {
    return analysis.lcmsIntegrationsExport;
  }
  if (_optionalChain([analysis, 'optionalAccess', _419 => _419.lcmsIncludeIntegrationArea]) === true) {
    return "both";
  }
  if (isLcmsIntegrationsExportMode(_optionalChain([hplcMsSt, 'optionalAccess', _420 => _420.lcmsIntegrationsExport]))) {
    return hplcMsSt.lcmsIntegrationsExport;
  }
  return "percent";
};
var emptyIntegration = {
  stack: [],
  refArea: 1,
  refFactor: 1,
  shift: 0,
  edited: false
};
var emptyMultiplicity = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false
};
var hasBoolean = (value) => typeof value === "boolean";
var resolveOptionalBooleanFlags = (analysis) => {
  const flags = {};
  if (hasBoolean(_optionalChain([analysis, 'optionalAccess', _421 => _421.keepPred]))) flags.keepPred = analysis.keepPred;
  if (hasBoolean(_optionalChain([analysis, 'optionalAccess', _422 => _422.simulatenmr]))) flags.simulatenmr = analysis.simulatenmr;
  return flags;
};
var buildSpectrumPayload = ({
  feature,
  curveIdx,
  editPeakSt,
  thresList,
  shiftSt,
  layoutSt,
  scanSt,
  integrationSt,
  multiplicitySt,
  waveLengthSt,
  cyclicvoltaSt,
  axesUnitsSt,
  detectorSt,
  dscMetaData,
  isAscend,
  isIntensity,
  analysis,
  decimalSt
}) => {
  const threshold = _optionalChain([thresList, 'optionalAccess', _423 => _423[curveIdx]]) || _optionalChain([thresList, 'optionalAccess', _424 => _424[0]]) || defaultThreshold;
  const editPeakAtIndex = Object.assign({}, editPeakSt, { selectedIdx: curveIdx });
  const peaksEdit = extractPeaksEdit(
    feature,
    editPeakAtIndex,
    threshold,
    shiftSt,
    layoutSt,
    curveIdx
  );
  const scan = Convert2Scan(feature, scanSt);
  const thres = Convert2Thres(feature, threshold);
  const shift = shiftEntryAtIndex(shiftSt, curveIdx);
  const integration = listEntryAtIndex(
    _optionalChain([integrationSt, 'optionalAccess', _425 => _425.integrations]),
    curveIdx,
    emptyIntegration
  );
  const multiplicity = listEntryAtIndex(
    _optionalChain([multiplicitySt, 'optionalAccess', _426 => _426.multiplicities]),
    curveIdx,
    emptyMultiplicity
  );
  const { xLabel, yLabel } = resolveAxisLabels(
    _optionalChain([feature, 'optionalAccess', _427 => _427.xUnit]),
    _optionalChain([feature, 'optionalAccess', _428 => _428.yUnit]),
    axesUnitsSt,
    curveIdx
  );
  const axisYLabel = format_default.isCyclicVoltaLayout(layoutSt) ? buildCvAxisYLabel(yLabel, cyclicvoltaSt) : yLabel;
  const axisDisplay = {
    xLabel,
    yLabel: axisYLabel
  };
  const cvDisplay = format_default.isCyclicVoltaLayout(layoutSt) ? {
    mode: _optionalChain([cyclicvoltaSt, 'optionalAccess', _429 => _429.useCurrentDensity]) ? "density" : "current",
    yScaleFactor: computeCvYScaleFactor(feature, cyclicvoltaSt)
  } : null;
  const cyclicvoltaPayload = {
    ...cyclicvoltaSt,
    axisDisplay,
    cvDisplay
  };
  const optionalBooleanFlags = resolveOptionalBooleanFlags(analysis);
  return {
    peaks: peaksEdit,
    layout: layoutSt,
    xUnit: xLabel,
    shift,
    scan,
    thres,
    isAscend,
    isIntensity,
    analysis,
    decimal: decimalSt,
    integration,
    multiplicity,
    waveLength: waveLengthSt,
    cyclicvoltaSt: cyclicvoltaPayload,
    curveSt: { curveIdx },
    axesUnitsSt,
    detectorSt,
    dscMetaData,
    feature,
    ...optionalBooleanFlags
  };
};
var onClickCb = (operationValue, isAscend, isIntensity, layoutSt, shiftSt, forecastSt, decimalSt, integrationSt, multiplicitySt, waveLengthSt, cyclicvoltaSt, curveSt, axesUnitsSt, detectorSt, dscMetaData, curveList, editPeakSt, thresList, scanSt, feature, hplcMsSt, sweepExtentSt) => (() => {
  const analysis = forecastSt.predictions;
  const defaultCurves = feature ? [{ feature }] : [];
  let curves = Array.isArray(curveList) && curveList.length > 0 ? curveList : defaultCurves;
  if (layoutSt === "LC/MS") {
    curves = curves.filter((c) => c.lcmsKind === "uvvis");
    if (curves.length === 0) curves = defaultCurves;
  }
  const fallbackIdx = Number.isFinite(_optionalChain([curveSt, 'optionalAccess', _430 => _430.curveIdx])) ? _optionalChain([curveSt, 'optionalAccess', _431 => _431.curveIdx]) : 0;
  const indicesToSend = curves.length > 0 ? curves.map((_, index) => index) : [fallbackIdx];
  let lcmsGlobalFields = null;
  if (layoutSt === "LC/MS") {
    const lcmsIntegrationsExport = resolveLcmsIntegrationsExportForSubmit(
      analysis,
      hplcMsSt
    );
    lcmsGlobalFields = {
      lcms_peaks: formatLcmsPeaksForBackend(hplcMsSt),
      lcms_integrals: formatLcmsIntegralsForBackend(hplcMsSt),
      lcms_integrations_export: lcmsIntegrationsExport,
      lcms_peaks_text: format_default.formatedLCMS(hplcMsSt, isAscend, Number(decimalSt), {
        lcmsIntegrationsExport
      }),
      lcms_uvvis_wavelength: _nullishCoalesce(_optionalChain([hplcMsSt, 'optionalAccess', _432 => _432.uvvis, 'optionalAccess', _433 => _433.selectedWaveLength]), () => ( null)),
      lcms_mz_page: _nullishCoalesce(_optionalChain([hplcMsSt, 'optionalAccess', _434 => _434.tic, 'optionalAccess', _435 => _435.currentPageValue]), () => ( null)),
      lcms_mz_page_data: getLcmsMzPageData(hplcMsSt)
    };
  }
  const spectraList = indicesToSend.map((curveIdx) => {
    const curve = curves[curveIdx] || {};
    const curveFeature = curve.feature || feature;
    const spectrumPayload = buildSpectrumPayload({
      feature: curveFeature,
      curveIdx,
      editPeakSt,
      thresList,
      shiftSt,
      layoutSt,
      scanSt,
      integrationSt,
      multiplicitySt,
      waveLengthSt,
      cyclicvoltaSt,
      axesUnitsSt,
      detectorSt,
      dscMetaData,
      isAscend,
      isIntensity,
      analysis: submittedPredictions(forecastSt, curveIdx, indicesToSend.length),
      decimalSt
    });
    if (lcmsGlobalFields && curve.lcmsKind === "uvvis") {
      return { ...spectrumPayload, ...lcmsGlobalFields };
    }
    return spectrumPayload;
  });
  const selectedIdx = Number.isFinite(_optionalChain([curveSt, 'optionalAccess', _436 => _436.curveIdx])) ? _optionalChain([curveSt, 'optionalAccess', _437 => _437.curveIdx]) : 0;
  const selectedSpectrumPayload = spectraList[selectedIdx] || spectraList[0] || {};
  const payload = {
    ...selectedSpectrumPayload,
    spectra_list: spectraList
  };
  if (lcmsGlobalFields) {
    Object.assign(payload, lcmsGlobalFields);
  }
  if (Number.isFinite(_optionalChain([curveSt, 'optionalAccess', _438 => _438.curveIdx]))) {
    payload.curveSt = { curveIdx: _optionalChain([curveSt, 'optionalAccess', _439 => _439.curveIdx]) };
  }
  if (_optionalChain([sweepExtentSt, 'optionalAccess', _440 => _440.xExtent]) || _optionalChain([sweepExtentSt, 'optionalAccess', _441 => _441.yExtent])) {
    payload.sweepExtent = sweepExtentSt;
  }
  operationValue(payload);
});
var BtnSubmit = ({
  classes,
  operation,
  feature,
  isAscend,
  isIntensity,
  editPeakSt,
  thresList,
  layoutSt,
  shiftSt,
  scanSt,
  forecastSt,
  decimalSt,
  integrationSt,
  multiplicitySt,
  waveLengthSt,
  cyclicvoltaSt,
  curveSt,
  curveList,
  axesUnitsSt,
  detectorSt,
  metaSt,
  hplcMsSt = {},
  sweepExtentSt,
  disabled,
  className,
  children
}) => {
  const { dscMetaData } = metaSt;
  const isCvLayout = format_default.isCyclicVoltaLayout(layoutSt);
  const { xLabel, yLabel } = resolveAxisLabels(
    _optionalChain([feature, 'optionalAccess', _442 => _442.xUnit]),
    _optionalChain([feature, 'optionalAccess', _443 => _443.yUnit]),
    axesUnitsSt,
    _optionalChain([curveSt, 'optionalAccess', _444 => _444.curveIdx])
  );
  const axisYLabel = isCvLayout ? buildCvAxisYLabel(yLabel, cyclicvoltaSt) : yLabel;
  const axisDisplay = {
    xLabel,
    yLabel: axisYLabel
  };
  const cvDisplay = isCvLayout ? {
    mode: _optionalChain([cyclicvoltaSt, 'optionalAccess', _445 => _445.useCurrentDensity]) ? "density" : "current",
    yScaleFactor: computeCvYScaleFactor(feature, cyclicvoltaSt)
  } : null;
  const cyclicvoltaPayload = {
    ...cyclicvoltaSt,
    axisDisplay,
    cvDisplay
  };
  if (!operation || typeof operation === "boolean") return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: operation.name || "Submit" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MuButton,
    {
      className: _classnames2.default.call(void 0, 
        "btn-sv-bar-submit",
        className
      ),
      color: "primary",
      disabled,
      onClick: onClickCb(
        operation.value,
        isAscend,
        isIntensity,
        layoutSt,
        shiftSt,
        forecastSt,
        decimalSt,
        integrationSt,
        multiplicitySt,
        waveLengthSt,
        cyclicvoltaPayload,
        curveSt,
        axesUnitsSt,
        detectorSt,
        dscMetaData,
        curveList,
        editPeakSt,
        thresList,
        scanSt,
        feature,
        hplcMsSt,
        sweepExtentSt
      ),
      children: children || /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _PlayCircleOutline2.default, { className: classes.icon })
    }
  ) });
};
var mapStateToProps20 = (state) => ({
  editPeakSt: state.editPeak.present,
  thresList: state.threshold.list,
  layoutSt: state.layout,
  shiftSt: state.shift,
  scanSt: state.scan,
  forecastSt: state.forecast,
  decimalSt: state.submit.decimal,
  integrationSt: state.integration.present,
  multiplicitySt: state.multiplicity.present,
  waveLengthSt: state.wavelength,
  cyclicvoltaSt: state.cyclicvolta,
  curveSt: state.curve,
  curveList: state.curve.listCurves,
  axesUnitsSt: state.axesUnits,
  detectorSt: state.detector,
  metaSt: state.meta,
  hplcMsSt: state.hplcMs || {},
  sweepExtentSt: state.ui.sweepExtent
});
var r05_submit_btn_default = _reactredux.connect.call(void 0, 
  mapStateToProps20
)(with_styles_default(styles19)(BtnSubmit));

// src/components/cmd_bar/r06_predict_btn.tsx







var _GpsFixedOutlined = require('@mui/icons-material/GpsFixedOutlined'); var _GpsFixedOutlined2 = _interopRequireDefault(_GpsFixedOutlined);
var _HelpOutlineOutlined = require('@mui/icons-material/HelpOutlineOutlined'); var _HelpOutlineOutlined2 = _interopRequireDefault(_HelpOutlineOutlined);

// src/helpers/carbonFeatures.ts
var carbonFeatures = (peaksEdit, multiplicitySt) => {
  const { selectedIdx, multiplicities } = multiplicitySt;
  const selectedMultiplicity = multiplicities[selectedIdx];
  const { stack, shift } = selectedMultiplicity;
  const nmrMpyCenters = stack.map((stk) => {
    return {
      x: calcMpyCenter(stk.peaks, shift, stk.mpyType),
      y: 0
    };
  });
  let targetIdxs = [];
  stack.forEach((stk) => {
    stk.peaks.forEach((p) => {
      let targetIdx = -1;
      let minDiff = 999999999;
      peaksEdit.forEach((pe, idx) => {
        const xDiff = Math.abs(pe.x - p.x);
        if (xDiff < minDiff) {
          targetIdx = idx;
          minDiff = xDiff;
        }
      });
      targetIdxs = [...targetIdxs, targetIdx];
    });
  });
  let features = [...nmrMpyCenters];
  peaksEdit.forEach((pe, idx) => {
    if (targetIdxs.indexOf(idx) < 0) {
      features = [...features, pe];
    }
  });
  return features;
};

// src/components/cmd_bar/r06_predict_btn.tsx

var styles20 = () => Object.assign(
  {},
  commonStyle,
  {
    tTxt: {
      fontSize: "0.8rem",
      fontFamily: "Helvetica",
      marginRight: 5
    },
    btnWidthUnknown: {
      minWidth: 30,
      width: 30
    },
    btnWidthIr: {
      minWidth: 30,
      width: 30
    },
    btnWidthNmr: {
      minWidth: 80,
      width: 80
    }
  }
);
var MuPredictButton = with_styles_default({
  root: {
    border: "1px solid #ccc",
    borderRadius: 4,
    fontFamily: "Helvetica",
    fontSize: 20,
    height: 30,
    lineHeight: "20px",
    padding: 0
  }
})(_material.Button);
var onClickFail = (layoutSt, simuCount, realCount) => {
  const feature = format_default.is13CLayout(layoutSt) ? "peak" : "multiplet";
  return () => alert(`Selected ${feature} count (${realCount}) must be larger than 0, and must be eqal or less than simulated count (${simuCount}).`);
};
var onClickReady = (forecast, peaksEdit, layoutSt, scan, shiftSt, thres, analysis, integrationSt, multiplicitySt, setUiViewerTypeAct, curveSt) => {
  const { btnCb } = forecast;
  if (!btnCb) {
    return () => alert("[Developer Warning] You need to implement btnCb in forecast!");
  }
  return () => {
    setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.ANALYSIS);
    return btnCb({
      peaks: peaksEdit,
      layout: layoutSt,
      scan,
      thres,
      analysis,
      integration: integrationSt,
      multiplicity: multiplicitySt,
      shift: shiftSt,
      curveSt
    });
  };
};
var onClickUnknown = (forecast, peaksEdit, layoutSt, scan, shiftSt, thres, analysis, integrationSt, multiplicitySt, curveSt) => {
  const { refreshCb } = forecast;
  if (!refreshCb) {
    return () => alert("[Developer Warning] You need to implement refreshCb in forecast!");
  }
  return () => refreshCb({
    peaks: peaksEdit,
    layout: layoutSt,
    scan,
    shift: shiftSt,
    thres,
    analysis,
    integration: integrationSt,
    multiplicity: multiplicitySt,
    curveSt
  });
};
var counterText = (classes, isIr, realCount, uniqCount, simuCount) => isIr ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.tTxt, "txt-sv-panel-txt"), children: `${realCount}/${uniqCount}/${simuCount}` });
var renderBtnPredict = (classes, isIr, realCount, uniqCount, simuCount, color, btnWidthCls, onClick) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _material.Tooltip,
  {
    title: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Predict" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "- Selected features must be eqal or less than simulated features." })
    ] }),
    children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      MuPredictButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-submit",
          btnWidthCls
        ),
        style: { color },
        onClick,
        children: [
          counterText(classes, isIr, realCount, uniqCount, simuCount),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _GpsFixedOutlined2.default, { className: classes.icon })
        ]
      }
    )
  }
);
var renderBtnUnknown = (classes, onClick) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _material.Tooltip,
  {
    title: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Refresh Simulation" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "- Simulation must be refreshed before making a prediction." }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "- If you continue to see this button after clicking it, the server is not ready. Please wait for a while." })
    ] }),
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuPredictButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-submit",
          classes.btnWidthUnknown
        ),
        style: { color: "orange" },
        onClick,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HelpOutlineOutlined2.default, { className: classes.icon })
      }
    )
  }
);
var BtnPredict = ({
  classes,
  feature,
  forecast,
  layoutSt,
  simulationSt,
  editPeakSt,
  scanSt,
  shiftSt,
  thresSt,
  integrationSt,
  multiplicitySt,
  forecastSt,
  setUiViewerTypeAct,
  curveSt
}) => {
  const is13Cor1H = format_default.is13CLayout(layoutSt) || format_default.is1HLayout(layoutSt);
  const isIr = format_default.isIrLayout(layoutSt);
  if (!(is13Cor1H || isIr)) return null;
  const oriPeaksEdit = extractPeaksEdit(feature, editPeakSt, thresSt, shiftSt, layoutSt);
  const peaksEdit = format_default.rmShiftFromPeaks(oriPeaksEdit, shiftSt);
  const scan = format_default.isMsLayout(layoutSt) ? Convert2Scan(feature, scanSt) : 0;
  const thres = Convert2Thres(feature, thresSt);
  const simuCount = simulationSt.nmrSimPeaks.length;
  const uniqCount = [...new Set(simulationSt.nmrSimPeaks)].length;
  const analysis = hasCurvePredictions(forecastSt) ? curvePredictions(forecastSt, curveSt.curveIdx) : forecast.predictions;
  let realCount = 0;
  if (format_default.is13CLayout(layoutSt)) {
    realCount = carbonFeatures(peaksEdit, multiplicitySt).length;
  } else {
    const { curveIdx } = curveSt;
    const { multiplicities } = multiplicitySt;
    const selectedMultiplicity = multiplicities[curveIdx];
    const { stack } = selectedMultiplicity;
    realCount = stack.length;
  }
  if (is13Cor1H && simuCount === 0) {
    const onClickUnknownCb = onClickUnknown(
      forecast,
      peaksEdit,
      layoutSt,
      scan,
      shiftSt,
      thres,
      analysis,
      integrationSt,
      multiplicitySt,
      curveSt
    );
    return renderBtnUnknown(classes, onClickUnknownCb);
  }
  const predictable = isIr || simuCount >= realCount && realCount > 0;
  const color = predictable ? "green" : "red";
  const onClick = predictable ? onClickReady(
    forecast,
    peaksEdit,
    layoutSt,
    scan,
    shiftSt,
    thres,
    analysis,
    integrationSt,
    multiplicitySt,
    setUiViewerTypeAct,
    curveSt
  ) : onClickFail(layoutSt, simuCount, realCount);
  const btnWidthCls = isIr ? classes.btnWidthIr : classes.btnWidthNmr;
  return renderBtnPredict(
    classes,
    isIr,
    realCount,
    uniqCount,
    simuCount,
    color,
    btnWidthCls,
    onClick
  );
};
var mapStateToProps21 = (state) => ({
  layoutSt: state.layout,
  simulationSt: state.simulation,
  editPeakSt: state.editPeak.present,
  scanSt: state.scan,
  shiftSt: state.shift,
  thresSt: state.threshold.list[state.curve.curveIdx],
  integrationSt: state.integration.present,
  multiplicitySt: state.multiplicity.present,
  curveSt: state.curve,
  forecastSt: state.forecast
});
var mapDispatchToProps19 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiViewerTypeAct: setUiViewerType
}, dispatch);
var r06_predict_btn_default = _reactredux.connect.call(void 0, 
  mapStateToProps21,
  mapDispatchToProps19
)(with_styles_default(styles20)(BtnPredict));

// src/components/cmd_bar/r04_submit.tsx

var styles21 = () => Object.assign(
  {
    fieldOrder: {
      width: 90
    },
    fieldIntensity: {
      width: 90
    },
    fieldDecimal: {
      width: 80
    },
    fieldLcmsIntegrationsExport: {
      width: 148,
      minWidth: 148
    },
    fieldOpertaion: {
      width: 120
    }
  },
  commonStyle
);
var ascendSelect = (classes, hideSwitch, isAscendSt, toggleIsAscendAct) => {
  if (hideSwitch) return null;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldOrder),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-sort-peaks-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Write Peaks" }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.Select,
          {
            labelId: "select-sort-peaks-label",
            label: "Write Peaks",
            value: isAscendSt,
            onChange: toggleIsAscendAct,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-order"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-ascend"), children: "Ascend" }) }, "ascend"),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: false, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-descend"), children: "Descend" }) }, "descend")
            ]
          }
        )
      ]
    }
  );
};
var intensitySelect = (classes, hideSwitch, isIntensitySt, toggleIsIntensityAct) => {
  if (hideSwitch) return null;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldIntensity),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-intensity-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Write Intensity" }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.Select,
          {
            labelId: "select-intensity-label",
            label: "Write Intensity",
            value: isIntensitySt,
            onChange: toggleIsIntensityAct,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-intensity"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-show"), children: "Show" }) }, "ascend"),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: false, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-hide"), children: "Hide" }) }, "descend")
            ]
          }
        )
      ]
    }
  );
};
var decimalSelect = (classes, hideSwitch, decimalSt, updateDecimalAct) => {
  if (hideSwitch) return null;
  const decimals = [0, 1, 2, 3, 4];
  const options2 = decimals.map((d) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: d, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-decimal"), children: d }) }, d));
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldDecimal),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-decimal-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Decimal" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-decimal-label",
            label: "Decimal",
            value: decimalSt,
            onChange: updateDecimalAct,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-decimal"),
            children: options2
          }
        )
      ]
    }
  );
};
var lcmsIntegrationsExportSelect = (classes, layoutSt, value, onChange) => {
  if (layoutSt !== LIST_LAYOUT.LC_MS) return null;
  const v = ["percent", "area", "both"].includes(value) ? value : "percent";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLcmsIntegrationsExport),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.InputLabel,
          {
            id: "select-lcms-intg-export-label",
            className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"),
            children: "Integrations text"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.Select,
          {
            labelId: "select-lcms-intg-export-label",
            label: "Integrations text",
            value: v,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-lcms-intg-export"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "percent", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt), children: "Percent only" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "area", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt), children: "Area (AUC) only" }) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "both", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt), children: "Percent and area" }) })
            ]
          }
        )
      ]
    }
  );
};
var operationSelect = (classes, operations, operation, onChangeSelect) => {
  const options2 = operations.map((o) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: o.name, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-operation"), children: o.name }) }, o.name));
  const operationNames = operations.map((o) => o.name);
  const selectedValue = operationNames.includes(_optionalChain([operation, 'optionalAccess', _446 => _446.name])) ? operation.name : operations[0].name;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldOpertaion),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-submit-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Submit" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-submit-label",
            label: "Submit",
            value: selectedValue,
            onChange: onChangeSelect,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-operation"),
            children: options2
          }
        )
      ]
    }
  );
};
var selectOperation = (name, operations, updateOperationAct) => {
  let operation = false;
  operations.forEach((o) => {
    if (o.name === name) {
      operation = o;
    }
  });
  updateOperationAct(operation);
};
var Submit = ({
  operations,
  classes,
  feature,
  forecast,
  editorOnly,
  hideSwitch,
  disabled,
  isAscendSt,
  isIntensitySt,
  operationSt,
  decimalSt,
  isEmWaveSt,
  layoutSt,
  lcmsIntegrationsExportSt,
  toggleIsAscendAct,
  toggleIsIntensityAct,
  updateOperationAct,
  updateDecimalAct,
  setLcmsIntegrationsExportAct
}) => {
  const onChangeSelect = (e) => selectOperation(e.target.value, operations, updateOperationAct);
  const onLcmsIntegrationsExport = (e) => setLcmsIntegrationsExportAct(e.target.value);
  if (!operations || operations.length === 0) return null;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.groupRightMost, children: [
    ascendSelect(
      classes,
      hideSwitch,
      isAscendSt,
      toggleIsAscendAct
    ),
    intensitySelect(
      classes,
      hideSwitch || !isEmWaveSt,
      isIntensitySt,
      toggleIsIntensityAct
    ),
    decimalSelect(
      classes,
      hideSwitch,
      decimalSt,
      updateDecimalAct
    ),
    lcmsIntegrationsExportSelect(
      classes,
      layoutSt,
      lcmsIntegrationsExportSt,
      onLcmsIntegrationsExport
    ),
    editorOnly ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      r06_predict_btn_default,
      {
        feature,
        forecast
      }
    ),
    operationSelect(
      classes,
      operations,
      operationSt,
      onChangeSelect
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      r05_submit_btn_default,
      {
        feature,
        isAscend: isAscendSt,
        isIntensity: isIntensitySt,
        operation: operationSt,
        disabled
      }
    )
  ] });
};
var mapStateToProps22 = (state) => ({
  layoutSt: state.layout,
  isEmWaveSt: format_default.isEmWaveLayout(state.layout),
  isAscendSt: state.submit.isAscend,
  isIntensitySt: state.submit.isIntensity,
  decimalSt: state.submit.decimal,
  operationSt: state.submit.operation,
  lcmsIntegrationsExportSt: _optionalChain([state, 'access', _447 => _447.hplcMs, 'optionalAccess', _448 => _448.lcmsIntegrationsExport]) || "percent"
});
var mapDispatchToProps20 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  toggleIsAscendAct: toggleIsAscend,
  toggleIsIntensityAct: toggleIsIntensity,
  updateOperationAct: updateOperation2,
  updateDecimalAct: updateDecimal,
  setLcmsIntegrationsExportAct: setLcmsIntegrationsExport
}, dispatch);
var r04_submit_default = _reactredux.connect.call(void 0, 
  mapStateToProps22,
  mapDispatchToProps20
)(with_styles_default(styles21)(Submit));

// src/components/cmd_bar/r07_wavelength_btn.tsx










// src/actions/wavelength.ts
var updateWaveLength = (payload) => ({
  type: XRD.UPDATE_WAVE_LENGTH,
  payload
});

// src/components/cmd_bar/r07_wavelength_btn.tsx

var styles22 = () => Object.assign(
  {
    fieldShift: {
      width: 160
    },
    fieldLayout: {
      width: 100
    }
  },
  commonStyle
);
var wavelengthSelect = (classes, waveLengthSt, layoutSt, updateWavelengthAct) => {
  if (!format_default.isXRDLayout(layoutSt)) {
    return null;
  }
  const onChange = (e) => updateWavelengthAct(e.target.value);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLayout),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-wavelength-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Wavelength (nm)" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-wavelength-label",
            label: "Wavelength",
            value: waveLengthSt,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
            children: LIST_WAVE_LENGTH.map((item, idx) => {
              const itemKey = `${item.label}-${item.value}-${item.unit}-${idx}`;
              return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: item, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: [
                item.label,
                " (",
                item.value,
                " ",
                item.unit,
                ")"
              ] }) }, itemKey);
            })
          }
        )
      ]
    }
  );
};
var Wavelength = ({
  classes,
  waveLengthSt,
  layoutSt,
  updateWavelengthAct
}) => {
  if (!format_default.isXRDLayout(layoutSt)) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.groupRight, children: wavelengthSelect(classes, waveLengthSt, layoutSt, updateWavelengthAct) });
};
var mapStateToProps23 = (state) => ({
  waveLengthSt: state.wavelength,
  layoutSt: state.layout
});
var mapDispatchToProps21 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateWavelengthAct: updateWaveLength
}, dispatch);
var r07_wavelength_btn_default = _reactredux.connect.call(void 0, 
  mapStateToProps23,
  mapDispatchToProps21
)(with_styles_default(styles22)(Wavelength));

// src/components/cmd_bar/07_pecker.tsx







var styles23 = () => Object.assign(
  {
    field: {
      width: 80
    },
    txtIcon: {}
  },
  commonStyle
);
var setRef4 = (classes, cyclicVotaSt, curveIdx, setCylicVoltaRefFactorAct) => {
  const { spectraList } = cyclicVotaSt;
  const spectra = spectraList[curveIdx];
  let refFactor = 0;
  let hasRefPeaks = false;
  if (spectra) {
    const { shift, hasRefPeak } = spectra;
    const { val } = shift;
    refFactor = val;
    hasRefPeaks = hasRefPeak;
  }
  const onFactorChanged = (e) => setCylicVoltaRefFactorAct({
    factor: e.target.value,
    curveIdx
  });
  const onEnterPress = (e) => {
    if (e.key === "Enter") {
      setCylicVoltaRefFactorAct({
        factor: e.target.value,
        curveIdx
      });
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _material.TextField,
    {
      className: classes.field,
      id: "intg-factor-name",
      type: "number",
      value: refFactor,
      margin: "none",
      InputProps: {
        className: _classnames2.default.call(void 0, classes.txtInput, "txtfield-sv-bar-input")
      },
      label: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtLabel, "txtfield-sv-bar-label"), children: hasRefPeaks ? "Ref Value (V)" : "Shift" }),
      variant: "outlined",
      onChange: onFactorChanged,
      onBlur: onFactorChanged,
      onKeyUp: onEnterPress
    }
  );
};
var Pecker = ({
  classes,
  layoutSt,
  isFocusAddPeckerSt,
  isFocusRmPeckerSt,
  setUiSweepTypeAct,
  curveSt,
  cyclicVotaSt,
  setCylicVoltaRefFactorAct,
  isFocusSetRefSt,
  setCylicVoltaRefAct
}) => {
  const { curveIdx } = curveSt;
  const onSweepPeckerAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER, curveIdx);
  const onSweepPeckerDELETE = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER, curveIdx);
  const onConfirmSetRef = () => setCylicVoltaRefAct({ jcampIdx: curveIdx });
  const { spectraList } = cyclicVotaSt;
  const spectra = spectraList[curveIdx];
  let hasRefPeaks = false;
  if (spectra) {
    const { hasRefPeak } = spectra;
    hasRefPeaks = hasRefPeak;
  }
  if (cfg_default.hidePanelCyclicVolta(layoutSt)) {
    return null;
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Pecker", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Add Pecker" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusAddPeckerSt, classes),
          "btn-sv-bar-addpecker"
        ),
        onClick: onSweepPeckerAdd,
        children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-addpeak"), children: [
          "I",
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sub", { children: "\u03BB0" }),
          "+"
        ] })
      }
    ) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Remove Pecker" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusRmPeckerSt, classes),
          "btn-sv-bar-rmpecker"
        ),
        onClick: onSweepPeckerDELETE,
        children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txt, "txt-sv-bar-rmpeak"), children: [
          "I",
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sub", { children: "\u03BB0" }),
          "-"
        ] })
      }
    ) }) }),
    setRef4(classes, cyclicVotaSt, curveIdx, setCylicVoltaRefFactorAct),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: hasRefPeaks ? "Set Reference" : "Set Shift" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isFocusSetRefSt, classes),
          "btn-sv-bar-setref"
        ),
        onClick: onConfirmSetRef,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _AddLocationOutlined2.default, { className: classes.icon })
      }
    ) }) })
  ] });
};
var mapStateToProps24 = (state) => ({
  layoutSt: state.layout,
  isFocusAddPeckerSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER,
  isFocusRmPeckerSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER,
  isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
  cyclicVotaSt: state.cyclicvolta,
  curveSt: state.curve
});
var mapDispatchToProps22 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType,
  setCylicVoltaRefFactorAct: setCylicVoltaRefFactor,
  setCylicVoltaRefAct: setCylicVoltaRef
}, dispatch);
var pecker_default = _reactredux.connect.call(void 0, 
  mapStateToProps24,
  mapDispatchToProps22
)(with_styles_default(styles23)(Pecker));

// src/components/cmd_bar/r08_change_axes.tsx











// src/constants/list_axes.ts
var optionsAxisX = {
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: ["", "Voltage in V", "Voltage vs Ref in V", "Potential in V", "Potential vs Ref in V"]
};
var optionsAxisY = {
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: ["", "Current in A", "Current in mA"]
};
var LIST_AXES = {
  x: optionsAxisX,
  y: optionsAxisY
};

// src/actions/axes.ts
var updateXAxis = (payload) => ({
  type: AXES.UPDATE_X_AXIS,
  payload
});
var updateYAxis = (payload) => ({
  type: AXES.UPDATE_Y_AXIS,
  payload
});

// src/components/cmd_bar/r08_change_axes.tsx

var listLayoutToShow = [LIST_LAYOUT.CYCLIC_VOLTAMMETRY];
var styles24 = () => Object.assign(
  {
    fieldShift: {
      width: 160
    },
    fieldLayout: {
      width: 100
    }
  },
  commonStyle
);
var axisX = (classes, layoutSt, axesUnitsSt, updateXAxisAct, curveSt) => {
  const optionsAxisX2 = LIST_AXES.x;
  const options2 = optionsAxisX2[layoutSt];
  const { curveIdx } = curveSt;
  const onChange = (e) => updateXAxisAct({ value: e.target.value, curveIndex: curveIdx });
  const { axes } = axesUnitsSt;
  let selectedAxes = axes[curveIdx];
  if (!selectedAxes) {
    selectedAxes = { xUnit: "", yUnit: "" };
  }
  const { xUnit } = selectedAxes;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLayout),
      variant: "outlined",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-x-axis-label",
            label: "x-Axis",
            value: xUnit,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
            children: options2.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: item, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: item === "" ? "Default" : item }) }, item))
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-x-axis-label", className: _classnames2.default.call(void 0, classes.txtLabelTopInput), children: "x-Axis" })
      ]
    }
  );
};
var axisY = (classes, layoutSt, axesUnitsSt, updateYAxisAct, curveSt) => {
  const optionsAxisX2 = LIST_AXES.y;
  const options2 = optionsAxisX2[layoutSt];
  const { curveIdx } = curveSt;
  const onChange = (e) => updateYAxisAct({ value: e.target.value, curveIndex: curveIdx });
  const { axes } = axesUnitsSt;
  let selectedAxes = axes[curveIdx];
  if (!selectedAxes) {
    selectedAxes = { xUnit: "", yUnit: "" };
  }
  const yUnit = "";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLayout),
      variant: "outlined",
      disabled: true,
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-y-axis-label",
            label: "y-Axis",
            value: yUnit,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
            disabled: true,
            children: options2.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: item, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: item === "" ? "Default" : item }) }, item))
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-y-axis-label", className: _classnames2.default.call(void 0, classes.txtLabelTopInput), children: "y-Axis" })
      ]
    }
  );
};
var showSelect = (classes, layoutSt, curveSt, axesUnitsSt, updateXAxisAct, updateYAxisAct) => {
  if (!listLayoutToShow.includes(layoutSt)) {
    return null;
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
    axisX(classes, layoutSt, axesUnitsSt, updateXAxisAct, curveSt),
    axisY(classes, layoutSt, axesUnitsSt, updateYAxisAct, curveSt)
  ] });
};
var ChangeAxes = ({
  classes,
  layoutSt,
  curveSt,
  axesUnitsSt,
  updateXAxisAct,
  updateYAxisAct
}) => {
  const { curveIdx } = curveSt;
  const selectedYUnit = _nullishCoalesce(_optionalChain([axesUnitsSt, 'optionalAccess', _449 => _449.axes, 'optionalAccess', _450 => _450[curveIdx], 'optionalAccess', _451 => _451.yUnit]), () => ( ""));
  _react.useEffect.call(void 0, () => {
    if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) return;
    if (selectedYUnit !== "") {
      updateYAxisAct({ value: "", curveIndex: curveIdx });
    }
  }, [layoutSt, selectedYUnit, curveIdx, updateYAxisAct]);
  if (!listLayoutToShow.includes(layoutSt)) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.groupRight, "data-testid": "ChangeAxes", children: showSelect(classes, layoutSt, curveSt, axesUnitsSt, updateXAxisAct, updateYAxisAct) });
};
var mapStateToProps25 = (state) => ({
  layoutSt: state.layout,
  curveSt: state.curve,
  axesUnitsSt: state.axesUnits
});
var mapDispatchToProps23 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateXAxisAct: updateXAxis,
  updateYAxisAct: updateYAxis
}, dispatch);
var r08_change_axes_default = _reactredux.connect.call(void 0, 
  mapStateToProps25,
  mapDispatchToProps23
)(with_styles_default(styles24)(ChangeAxes));

// src/components/cmd_bar/r09_detector.tsx










// src/actions/detector.ts
var updateDetector = (payload) => ({
  type: SEC.UPDATE_DETECTOR,
  payload
});

// src/constants/list_detectors.ts
var rI = {
  name: "Refractive index",
  label: "RI"
};
var uV = {
  name: "Ultraviolet",
  label: "UV"
};
var LIST_DETECTORS = [
  rI,
  uV
];

// src/components/cmd_bar/r09_detector.tsx

var styles25 = () => Object.assign(
  {
    fieldShift: {
      width: 160
    },
    fieldLayout: {
      width: 100
    }
  },
  commonStyle
);
var detectorSelect = (classes, detectorSt, curveSt, layoutSt, updateDetectorAct) => {
  if (!format_default.isSECLayout(layoutSt)) {
    return null;
  }
  const { curveIdx } = curveSt;
  const { curves } = detectorSt;
  const getSelectedDetectorForCurve = (targetCurveIdx) => {
    const targetCurve = curves.find((curve) => curve.curveIdx === targetCurveIdx);
    return targetCurve ? targetCurve.selectedDetector : "";
  };
  const selectedDetector = getSelectedDetectorForCurve(curveIdx);
  const onChange = (e) => updateDetectorAct({ curveIdx, selectedDetector: e.target.value });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldLayout),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-detector-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Detector" }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _material.Select,
          {
            labelId: "select-detector-label",
            label: "Detector",
            value: selectedDetector,
            onChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout") }) }, "detector-empty"),
              LIST_DETECTORS.map((item, idx) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _material.MenuItem,
                {
                  value: item,
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: item.name })
                },
                _optionalChain([item, 'optionalAccess', _452 => _452.name]) || _optionalChain([item, 'optionalAccess', _453 => _453.id]) || `detector-${idx}`
              ))
            ]
          }
        )
      ]
    }
  );
};
var Detector = ({
  classes,
  detectorSt,
  curveSt,
  layoutSt,
  updateDetectorAct
}) => {
  if (!format_default.isSECLayout(layoutSt)) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.groupRight, children: detectorSelect(classes, detectorSt, curveSt, layoutSt, updateDetectorAct) });
};
var mapStateToProps26 = (state) => ({
  detectorSt: state.detector,
  curveSt: state.curve,
  layoutSt: state.layout
});
var mapDispatchToProps24 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  updateDetectorAct: updateDetector
}, dispatch);
var r09_detector_default = _reactredux.connect.call(void 0, 
  mapStateToProps26,
  mapDispatchToProps24
)(with_styles_default(styles25)(Detector));

// src/components/cmd_bar/r10_cv_density.tsx













var styles26 = () => ({
  ...commonStyle,
  fieldArea: {
    width: 100
  },
  fieldUnit: {
    width: 75
  },
  toggleGroup: {
    height: 30,
    marginLeft: 8
  },
  toggleBtn: {
    fontSize: 10,
    padding: "0 6px",
    height: 30,
    minHeight: 30,
    lineHeight: "30px",
    textTransform: "none"
  }
});
var units = ["cm\xB2", "mm\xB2"];
var CvDensityControls = ({
  classes,
  layoutSt,
  areaValue,
  areaUnit,
  useCurrentDensity,
  setAreaValueAct,
  setAreaUnitAct,
  toggleDensityAct
}) => {
  if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) return null;
  const handleAreaChange = (e) => {
    const raw = e.target.value;
    if (raw === "") {
      setAreaValueAct("");
      return;
    }
    const val = parseFloat(raw);
    if (Number.isNaN(val)) return;
    if (val < 0) return;
    setAreaValueAct(val);
  };
  const handleAreaBlur = (e) => {
    const raw = e.target.value;
    const val = parseFloat(raw);
    if (raw === "" || Number.isNaN(val) || val <= 0) {
      setAreaValueAct(1);
    }
  };
  const handleUnitChange = (e) => {
    const newUnit = e.target.value;
    const currVal = areaValue;
    if (currVal !== "" && Number.isFinite(Number(currVal))) {
      const num = Number(currVal);
      const from = areaUnit;
      const to = newUnit;
      let converted = num;
      if (from === "cm\xB2" && to === "mm\xB2") converted = num * 100;
      if (from === "mm\xB2" && to === "cm\xB2") converted = num / 100;
      setAreaValueAct(converted);
    }
    setAreaUnitAct(newUnit);
  };
  const handleToggle = (_, val) => {
    if (val === null) return;
    const shouldBeDensity = val === "density";
    if (shouldBeDensity !== useCurrentDensity) {
      toggleDensityAct();
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.FormControl, { className: _classnames2.default.call(void 0, classes.fieldArea), variant: "outlined", disabled: !useCurrentDensity, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { htmlFor: "cv-area", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "WE-ECSA" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.OutlinedInput,
        {
          id: "cv-area",
          label: "WE-ECSA",
          type: "number",
          inputProps: { step: "0.0001", min: "0" },
          value: areaValue,
          onChange: handleAreaChange,
          onBlur: handleAreaBlur,
          className: _classnames2.default.call(void 0, classes.txtInput, "input-sv-bar-layout"),
          disabled: !useCurrentDensity
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.FormControl, { className: _classnames2.default.call(void 0, classes.fieldUnit), variant: "outlined", disabled: !useCurrentDensity, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "cv-area-unit", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Unit" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Select,
        {
          value: areaUnit,
          onChange: handleUnitChange,
          labelId: "cv-area-unit",
          label: "Unit",
          className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-layout"),
          disabled: !useCurrentDensity,
          children: units.map((u) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: u, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-layout"), children: u }) }, u))
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      _material.ToggleButtonGroup,
      {
        exclusive: true,
        size: "small",
        value: useCurrentDensity ? "density" : "current",
        onChange: handleToggle,
        className: _classnames2.default.call(void 0, classes.selectInput, classes.toggleGroup, "input-sv-bar-layout"),
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.ToggleButton, { value: "current", className: _classnames2.default.call(void 0, classes.txtOpt, classes.toggleBtn), children: "Current" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.ToggleButton, { value: "density", className: _classnames2.default.call(void 0, classes.txtOpt, classes.toggleBtn), children: "Current / Area" })
        ]
      }
    )
  ] });
};
var mapStateToProps27 = (state) => ({
  layoutSt: state.layout,
  areaValue: state.cyclicvolta.areaValue,
  areaUnit: state.cyclicvolta.areaUnit,
  useCurrentDensity: state.cyclicvolta.useCurrentDensity
});
var mapDispatchToProps25 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setAreaValueAct: setCyclicVoltaAreaValue,
  setAreaUnitAct: setCyclicVoltaAreaUnit,
  toggleDensityAct: toggleCyclicVoltaDensity
}, dispatch);
var r10_cv_density_default = _reactredux.connect.call(void 0, mapStateToProps27, mapDispatchToProps25)(with_styles_default(styles26)(CvDensityControls));

// src/components/cmd_bar/r11_normalize.tsx



var _HeightOutlined = require('@mui/icons-material/HeightOutlined'); var _HeightOutlined2 = _interopRequireDefault(_HeightOutlined);


var styles27 = () => Object.assign(
  {},
  commonStyle
);
var Normalize = ({
  classes,
  isNormalizedSt,
  setCurvesNormalizedAct
}) => {
  const onToggle = () => setCurvesNormalizedAct(!isNormalizedSt);
  const title = isNormalizedSt ? "Show original intensities" : "Normalize spectra (highest peaks = 100 %)";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.group, "data-testid": "Normalize", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: title }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MuButton,
    {
      className: _classnames2.default.call(void 0, 
        focusStyle(isNormalizedSt, classes),
        "btn-sv-bar-normalize"
      ),
      onClick: onToggle,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HeightOutlined2.default, { className: classes.icon })
    }
  ) }) }) });
};
var mapStateToProps28 = (state) => ({
  isNormalizedSt: !!state.curve.isNormalized
});
var mapDispatchToProps26 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setCurvesNormalizedAct: setCurvesNormalized
}, dispatch);
var r11_normalize_default = _reactredux.connect.call(void 0, 
  mapStateToProps28,
  mapDispatchToProps26
)(with_styles_default(styles27)(Normalize));

// src/components/cmd_bar/index.tsx

var styles28 = () => Object.assign(
  {},
  {
    cardFlex: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      columnGap: 8,
      rowGap: 4
    },
    lcMsToolbarLeft: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      columnGap: 4,
      rowGap: 4,
      flex: "1 1 auto",
      minWidth: 0
    },
    lcMsToolbarRight: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      flex: "0 1 auto",
      minWidth: 0
    },
    lcMsToolbarRightCluster: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      columnGap: 8,
      rowGap: 4
    },
    toolbarRow: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "flex-start",
      columnGap: 8,
      rowGap: 12
    },
    toolbarLeft: {
      flex: "1 1 auto",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      rowGap: 4
    },
    // A plain `row`, so the visual order is the DOM order (and the tab order) and
    // matches the LC/MS branch below. Controls start at Layout and are left-aligned;
    // Submit pins itself to the far right with `groupRightMost`'s auto margin.
    toolbarRight: {
      flex: "1 1 auto",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "flex-start",
      rowGap: 4
    }
  },
  commonStyle
);
var CmdBar = ({
  classes,
  feature,
  hasEdit,
  forecast,
  operations,
  editorOnly,
  jcampIdx,
  hideThreshold,
  hideMainEditTools,
  showNormalize = false,
  layoutSt,
  prependLcMsToolbar = null
}) => {
  const isCvLayout = format_default.isCyclicVoltaLayout(layoutSt);
  const hideIntegration = isCvLayout || cfg_default.btnCmdIntg(layoutSt);
  const hideMultiplicity = isCvLayout || cfg_default.btnCmdMpy(layoutSt);
  const rightCluster = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r01_layout_default, { feature, hasEdit }),
    hideThreshold ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r03_threshold_default, { feature, hasEdit }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r07_wavelength_btn_default, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r10_cv_density_default, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r08_change_axes_default, {}),
    showNormalize ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r11_normalize_default, {}) : null,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r09_detector_default, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      r04_submit_default,
      {
        operations,
        feature,
        forecast,
        editorOnly,
        hideSwitch: false,
        disabled: false
      }
    )
  ] });
  if (prependLcMsToolbar) {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `${LIST_HOST_HOOK_CLASS.CMD_BAR} ${classes.card} ${classes.cardFlex}`, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarLeft, children: prependLcMsToolbar }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarRight, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarRightCluster, children: rightCluster }) })
    ] });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `${LIST_HOST_HOOK_CLASS.CMD_BAR} ${classes.card} ${classes.toolbarRow}`, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.toolbarLeft, children: hideMainEditTools ? null : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, viewer_default, { editorOnly }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, zoom_default, {}),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, peak_default, { jcampIdx, feature }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, pecker_default, { jcampIdx }),
      hideIntegration ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, integration_default, {}),
      hideMultiplicity ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, multiplicity_default2, {}),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, undo_redo_default, {})
    ] }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.toolbarRight, children: rightCluster })
  ] });
};
var mapStateToProps29 = (state) => ({
  layoutSt: state.layout
});
var cmd_bar_default = _reactredux.connect.call(void 0, 
  mapStateToProps29
)(with_styles_default(styles28)(CmdBar));

// src/layer_content.tsx



// src/components/d3_line/index.tsx




// src/components/d3_line/line_focus.ts
var _d3 = require('d3'); var d36 = _interopRequireWildcard(_d3); var d3 = _interopRequireWildcard(_d3); var d33 = _interopRequireWildcard(_d3); var d32 = _interopRequireWildcard(_d3); var d34 = _interopRequireWildcard(_d3); var d35 = _interopRequireWildcard(_d3); var d37 = _interopRequireWildcard(_d3); var d38 = _interopRequireWildcard(_d3); var d39 = _interopRequireWildcard(_d3); var d314 = _interopRequireWildcard(_d3); var d311 = _interopRequireWildcard(_d3); var d310 = _interopRequireWildcard(_d3); var d312 = _interopRequireWildcard(_d3); var d313 = _interopRequireWildcard(_d3);

// src/helpers/init.ts
var _d3tip = require('d3-tip'); var _d3tip2 = _interopRequireDefault(_d3tip);

var InitScale = (target, reverse = true, reverseY = false) => {
  const xRange = reverse ? [target.w, 0] : [0, target.w];
  const x = d3.scaleLinear().range(xRange);
  const y = d3.scaleLinear().range(reverseY ? [0, target.h] : [target.h, 0]);
  return { x, y };
};
var InitAxisCall = (count) => {
  const yAxisFormat = d3.format(".2n");
  const axisBottom2 = d3.axisBottom;
  const axisLeft2 = d3.axisLeft;
  const xAxisCall = axisBottom2().ticks(10);
  const yAxisCall = axisLeft2().ticks(count).tickFormat(yAxisFormat);
  return { x: xAxisCall, y: yAxisCall };
};
var tpStyle = () => {
  const stBorder = " border: 2px solid #aaa;";
  const stBorderRadius = " border-radius: 5px;";
  const stBackground = " background: #555;";
  const stColor = " color: #fff;";
  const stPadding = " padding: 8px;";
  const stOpacity = " opacity: 0.9; ";
  const stZindex = " z-index: 1999;";
  const stFontFamily = " font-family: Helvetica;";
  const style = stBorder + stBorderRadius + stBackground + stColor + stPadding + stOpacity + stPadding + stZindex + stFontFamily;
  return style;
};
var tpDiv = (d, digits, yFactor = 1) => `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span> x: ${format_default.fixDigit(d.x, digits)}</span>
    <br/>
    <span> y: ${d3.format(".2~e")(d.y * (yFactor || 1))}</span>
  <div>
  `;
var msPeakTpDiv = (d, relInt, digits) => `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span>${format_default.fixDigit(d.x, digits)} (${relInt})</span>
  <div>
  `;
var resolveDigits = (layout, xDigits) => xDigits != null && xDigits !== "" ? format_default.clampDecimalPlaces(xDigits, format_default.spectraDigit(layout)) : format_default.spectraDigit(layout);
var peakTipHtml = ({
  d,
  layout,
  yFactor,
  xDigits,
  msMaxY
}) => {
  const digits = resolveDigits(layout, xDigits);
  if (format_default.isMsLayout(layout) && msMaxY && msMaxY > 0) {
    const relPct = 100 * d.y / msMaxY;
    const rel = parseInt(String(relPct), 10);
    return msPeakTpDiv(d, rel, digits);
  }
  return tpDiv(d, digits, yFactor || 1);
};
var InitTip = () => {
  d3.select(".peak-tp").remove();
  const tip = _d3tip2.default.call(void 0, ).attr("class", "d3-tip").html(peakTipHtml);
  return tip;
};

// src/helpers/compass.ts


// src/helpers/sweep.ts
var resolveVisibleYExtent = (focus) => {
  const { currentExtent, h, scales } = focus;
  if (currentExtent && currentExtent.yExtent) {
    return currentExtent.yExtent;
  }
  const yes = [h, 0].map(scales.y.invert).sort((a, b) => a - b);
  return { yL: yes[0], yU: yes[1] };
};
var buildSweepPayloadFromXBounds = (focus, xA, xB) => {
  const { data, dataPks } = focus;
  const xes = [xA, xB].map((x) => Number(x)).sort((a, b) => a - b);
  return {
    xExtent: { xL: xes[0], xU: xes[1] },
    yExtent: resolveVisibleYExtent(focus),
    data,
    dataPks
  };
};

// src/helpers/integration_split.ts

var SPLIT_PREVIEW_CLASS = "integration-split-preview-line";
var VISUAL_SPLIT_CLASS = "integration-visual-split-line";
var VISUAL_SPLIT_STROKE = "red";
var VISUAL_SPLIT_HOVER_STROKE = "blue";
var VISUAL_SPLIT_HIT_TOLERANCE_PX = 6;
var FIXED_SPLIT_PREVIEW_EXTENT = { y1: 38, y2: 55 };
var getIntegrationBounds = (target, shift = 0) => [target.xL - shift, target.xU - shift].sort((a, b) => a - b);
var getSplitXFromEvent = (event, focus) => {
  const rawMouseX = d32.pointer(event, focus.root.node())[0];
  return focus.scales.x.invert(rawMouseX);
};
var clearIntegrationSplitPreview = (focus) => {
  if (!focus || !focus.root) return;
  focus.root.select(`.${SPLIT_PREVIEW_CLASS}`).remove();
};
var isAlreadyVisuallySplit = (target) => {
  if (!target) return false;
  return !!target.visualSplitGroupId || target.isMerged === true;
};
var isMergedVisualSplitGroup = (target) => !!(target && target.isMerged === true);
var resolveBaselineContextBounds = (focus, target, shift) => {
  if (target && target.isMerged === true) {
    return getIntegrationBounds(target, shift);
  }
  const groupId = target && target.visualSplitGroupId;
  const stack = focus && focus.integrationSplitTargets && focus.integrationSplitTargets.stack;
  if (groupId && Array.isArray(stack)) {
    const siblings = stack.filter((item) => item && item.visualSplitGroupId === groupId);
    if (siblings.length > 1) {
      const lower = Math.min(...siblings.map((item) => item.xL)) - shift;
      const upper = Math.max(...siblings.map((item) => item.xU)) - shift;
      return [lower, upper].sort((a, b) => a - b);
    }
  }
  return getIntegrationBounds(target, shift);
};
var getIntegrationSplitTarget = (focus, splitX) => {
  const splitTargets = focus && focus.integrationSplitTargets;
  if (!splitTargets || !Number.isFinite(splitX)) return null;
  const { stack = [], shift = 0 } = splitTargets;
  return stack.find((target) => {
    const [xL, xU] = getIntegrationBounds(target, shift);
    return splitX > xL && splitX < xU;
  });
};
var getIntegrationSplitTargetFromEvent = (event, focus) => {
  const splitX = getSplitXFromEvent(event, focus);
  const target = getIntegrationSplitTarget(focus, splitX);
  return { splitX, target };
};
var getVisualSplitLines = (stack = [], shift = 0) => {
  if (!Array.isArray(stack)) return [];
  return getVisualSplitGroups(stack).filter((group) => group.isMerged).reduce((acc, group) => {
    getVisualSplitGroupBoundaries(group).forEach((boundary) => {
      const value = boundary - shift;
      if (Number.isFinite(value)) acc.push(value);
    });
    return acc;
  }, []);
};
var getVisualSplitLineAtX = (focus, stack, splitX, shift = 0, pixelTolerance = VISUAL_SPLIT_HIT_TOLERANCE_PX) => {
  if (!focus || !focus.scales || !focus.scales.x || !Number.isFinite(splitX)) return null;
  const xt = focus.scales.x;
  const splitXPx = xt(splitX);
  const nearest = getVisualSplitLines(stack, shift).reduce((acc, lineX) => {
    const distance = Math.abs(xt(lineX) - splitXPx);
    if (!acc || distance < acc.distance) {
      return { splitX: lineX, distance };
    }
    return acc;
  }, null);
  return nearest && nearest.distance <= pixelTolerance ? nearest.splitX : null;
};
var interpolateY = (points, x) => {
  if (!points || points.length === 0) return null;
  const sortedPoints = [...points].sort((a, b) => a.x - b.x);
  const upperIndex = sortedPoints.findIndex((point) => point.x >= x);
  if (upperIndex < 0) return sortedPoints[sortedPoints.length - 1].y;
  if (upperIndex === 0) return sortedPoints[0].y;
  const lowerPoint = sortedPoints[upperIndex - 1];
  const upperPoint = sortedPoints[upperIndex];
  const xDelta = upperPoint.x - lowerPoint.x;
  if (xDelta === 0) return lowerPoint.y;
  const ratio = (x - lowerPoint.x) / xDelta;
  return lowerPoint.y + ratio * (upperPoint.y - lowerPoint.y);
};
var resolveSplitPreviewExtent = (focus, target, splitX, shift, ignoreRef) => {
  if (!focus || !target || !focus.scales || !focus.scales.y) return null;
  const yt = focus.scales.y;
  const [xL, xU] = getIntegrationBounds(target, shift);
  if (!Number.isFinite(splitX) || splitX <= xL || splitX >= xU) return null;
  if (!ignoreRef) {
    return FIXED_SPLIT_PREVIEW_EXTENT;
  }
  const [contextXL, contextXU] = resolveBaselineContextBounds(focus, target, shift);
  const points = getIntegrationPoints(contextXL, contextXU, focus.data);
  if (points.length < 2) return null;
  const baselineY = getLinearBaseline(points);
  const curveY = interpolateY(points, splitX);
  const baseY = baselineY({ x: splitX });
  if (!Number.isFinite(curveY) || !Number.isFinite(baseY)) return null;
  return {
    y1: yt(baseY),
    y2: yt(curveY)
  };
};
var drawIntegrationSplitPreview = (focus, target, splitX, shift, ignoreRef) => {
  const extent6 = resolveSplitPreviewExtent(focus, target, splitX, shift, ignoreRef);
  if (!extent6) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  const xt = focus.scales.x;
  const x = xt(splitX);
  const preview = focus.root.select(".integration-preview");
  preview.raise();
  const line8 = preview.selectAll(`.${SPLIT_PREVIEW_CLASS}`).data([extent6]);
  line8.enter().append("line").attr("class", SPLIT_PREVIEW_CLASS).attr("stroke", "red").attr("stroke-width", 2).attr("stroke-dasharray", "4,3").style("pointer-events", "none").merge(line8).attr("x1", x).attr("x2", x).attr("y1", (d) => d.y1).attr("y2", (d) => d.y2);
};
var drawIntegrationVisualSplitLines = (focus, stack = [], shift = 0, ignoreRef = false, isInteractive = false, onClickLine = null) => {
  if (!focus || !focus.tags || !focus.tags.visualSplitPath) return;
  const groups = getVisualSplitGroups(stack).filter((group) => group.isMerged);
  const splitLines = groups.reduce((acc, group) => {
    const groupTarget = { xL: group.xL, xU: group.xU };
    getVisualSplitGroupBoundaries(group).forEach((boundary) => {
      const splitX = boundary - shift;
      const extent6 = resolveSplitPreviewExtent(focus, groupTarget, splitX, shift, ignoreRef);
      if (extent6) {
        acc.push({
          splitX,
          key: `${group.groupId || `${group.xL}-${group.xU}`}-${splitX}`,
          ...extent6
        });
      }
    });
    return acc;
  }, []);
  const xt = focus.scales.x;
  const lines = focus.tags.visualSplitPath.selectAll(`line.${VISUAL_SPLIT_CLASS}`).data(splitLines, (d) => d.key);
  lines.exit().attr("class", "exit").remove();
  const merged = lines.enter().append("line").attr("class", VISUAL_SPLIT_CLASS).merge(lines);
  merged.attr("stroke", VISUAL_SPLIT_STROKE).attr("stroke-width", 2).attr("x1", (d) => xt(d.splitX)).attr("x2", (d) => xt(d.splitX)).attr("y1", (d) => d.y1).attr("y2", (d) => d.y2).style("pointer-events", isInteractive ? "stroke" : "none").style("cursor", isInteractive ? "pointer" : null);
  if (isInteractive && onClickLine) {
    merged.on("click", (event, d) => onClickLine(event, d.splitX)).on("mouseover", function onVisualSplitLineOver() {
      d32.select(this).attr("stroke", VISUAL_SPLIT_HOVER_STROKE);
    }).on("mouseout", function onVisualSplitLineOut() {
      d32.select(this).attr("stroke", VISUAL_SPLIT_STROKE);
    });
  } else {
    merged.on("click", null).on("mouseover", null).on("mouseout", null);
  }
};
var resolveSplitTarget = (focus, data, splitX) => {
  if (!data) return null;
  if (Number.isFinite(splitX)) {
    const stackTarget = getIntegrationSplitTarget(focus, splitX);
    if (stackTarget) return stackTarget;
  }
  if (data.target) return data.target;
  if (data.isMerged) return null;
  return data;
};

// src/helpers/compass.ts
var TfRescale = (focus) => {
  const xt = focus.scales.x;
  const yt = focus.scales.y;
  return { xt, yt };
};
var fetchPt = (event, focus, xt) => {
  const rawMouseX = d33.pointer(event, focus.root.node())[0];
  const mouseX = xt.invert(rawMouseX);
  const bisectDate = d33.bisector((d) => +d.x).left;
  const dt = focus.data;
  const ls = dt.length;
  const sortData = ls > 0 && dt[0].x > dt[ls - 1].x ? [...dt].reverse() : dt;
  const idx = bisectDate(sortData, +mouseX);
  return sortData[Math.min(idx, ls - 1)];
};
var fetchFreePt = (event, focus, xt, yt) => {
  const rawMouseX = d33.pointer(event, focus.root.node())[0];
  const rawMouseY = d33.pointer(event, focus.root.node())[1];
  const mouseX = xt.invert(rawMouseX);
  const mouseY = yt.invert(rawMouseY);
  const distance2 = (x1, x2, y1, y2) => {
    const dx = x1 - x2;
    const dy = y1 - y2;
    return dx * dx + dy * dy;
  };
  let minDistance = Number.MAX_VALUE;
  const dt = focus.data;
  let selectPoint = null;
  dt.forEach((pt) => {
    const distance = distance2(pt.x, mouseX, pt.y, mouseY);
    if (minDistance > distance) {
      minDistance = distance;
      selectPoint = pt;
    }
  });
  return selectPoint;
};
var clearIntegrationPreview = (focus) => {
  if (!focus || !focus.root) return;
  focus.root.select(".integration-preview-line").remove();
};
var drawIntegrationPreview = (focus, firstPoint, nextPoint) => {
  if (!firstPoint || !nextPoint) return;
  const { xt, yt } = TfRescale(focus);
  const preview = focus.root.select(".integration-preview");
  const line8 = preview.selectAll(".integration-preview-line").data([{
    firstPoint,
    nextPoint
  }]);
  line8.enter().append("line").attr("class", "integration-preview-line").attr("stroke", "red").attr("stroke-width", 2).attr("stroke-dasharray", "4,3").style("pointer-events", "none").merge(line8).attr("x1", (d) => xt(d.firstPoint.x)).attr("y1", (d) => yt(d.firstPoint.y)).attr("x2", (d) => xt(d.nextPoint.x)).attr("y2", (d) => yt(d.nextPoint.y));
};
var getCurvePointFromEvent = (event, focus) => {
  const { xt, yt } = TfRescale(focus);
  if (format_default.isCyclicVoltaLayout(focus.layout)) {
    return fetchFreePt(event, focus, xt, yt);
  }
  return fetchPt(event, focus, xt);
};
var cancelIntegrationDraft = (focus) => {
  Object.assign(focus, { firstIntegrationPoint: null });
  clearIntegrationPreview(focus);
  forgetPendingIntegrationDraft();
};
var updateIntegrationPreview = (event, focus) => {
  if (!focus.isUiAddIntgSt || !focus.firstIntegrationPoint) return;
  if (!cfg_default.showIntegSplitTools(focus.layout)) return;
  const pt = getCurvePointFromEvent(event, focus);
  if (!pt) return;
  drawIntegrationPreview(focus, focus.firstIntegrationPoint, pt);
};
var updateIntegrationSplitPreview = (event, focus) => {
  if (!focus.isUiSplitIntgSt && !focus.isUiVisualSplitIntgSt) return;
  const { splitX, target } = getIntegrationSplitTargetFromEvent(event, focus);
  if (!target) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  if (focus.isUiVisualSplitIntgSt && isAlreadyVisuallySplit(target)) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  const { shift = 0, ignoreRef = false } = focus.integrationSplitTargets || {};
  drawIntegrationSplitPreview(focus, target, splitX, shift, ignoreRef);
};
var MouseMove = (event, focus) => {
  const { xt, yt } = TfRescale(focus);
  const { freq, layout, wavelength } = focus;
  if (format_default.isCyclicVoltaLayout(layout)) {
    const pt = fetchFreePt(event, focus, xt, yt);
    if (pt) {
      const tx = xt(pt.x);
      const ty = yt(pt.y);
      focus.root.select(".compass").attr("transform", `translate(${tx},${ty})`);
      focus.root.select(".x-hover-line").attr("y1", 0 - ty).attr("y2", focus.h - ty);
      focus.root.select(".cursor-txt").attr("transform", `translate(${tx},${10})`).text(pt.x.toFixed(3));
      if (freq) {
        focus.root.select(".cursor-txt-hz").attr("transform", `translate(${tx},${20})`).text(`${(pt.x * freq).toFixed(3)} Hz`);
      } else {
        focus.root.select(".cursor-txt-hz").text("");
      }
    }
  } else {
    const pt = fetchPt(event, focus, xt);
    if (pt) {
      const tx = xt(pt.x);
      const ty = yt(pt.y);
      focus.root.select(".compass").attr("transform", `translate(${tx},${ty})`);
      focus.root.select(".x-hover-line").attr("y1", 0 - ty).attr("y2", focus.h - ty);
      if (format_default.isXRDLayout(layout)) {
        let dValue = 0;
        if (wavelength) {
          dValue = Convert2DValue(pt.x, wavelength.value).toExponential(2);
        } else {
          dValue = Convert2DValue(pt.x).toExponential(2);
        }
        focus.root.select(".cursor-txt-hz").attr("transform", `translate(${tx},${ty - 30})`).text(`2Theta: ${pt.x.toExponential(2)}, d-value: ${dValue}`);
      } else if (format_default.isTGALayout(layout) || format_default.isDSCLayout(layout)) {
        focus.root.select(".cursor-txt").attr("transform", `translate(${tx},${10})`).text(`X: ${pt.x.toFixed(3)}, Y: ${pt.y.toFixed(3)}`);
      } else if (format_default.isMsLayout(layout)) {
        const maxY2 = d33.max(focus.data, (row) => row.y) || 0;
        const relPct = maxY2 > 0 ? 100 * pt.y / maxY2 : 0;
        const rel = maxY2 > 0 ? parseInt(String(relPct), 10) : 0;
        const xPrecision = format_default.clampDecimalPlaces(focus.decimal);
        focus.root.select(".cursor-txt").attr("transform", `translate(${tx},${10})`).text(`${pt.x.toFixed(xPrecision)} (${rel})`);
        focus.root.select(".cursor-txt-hz").text("");
      } else {
        focus.root.select(".cursor-txt").attr("transform", `translate(${tx},${10})`).text(pt.x.toFixed(3));
        if (freq) {
          focus.root.select(".cursor-txt-hz").attr("transform", `translate(${tx},${20})`).text(`${(pt.x * freq).toFixed(3)} Hz`);
        } else {
          focus.root.select(".cursor-txt-hz").text("");
        }
      }
    }
  }
  updateIntegrationPreview(event, focus);
  updateIntegrationSplitPreview(event, focus);
};
var clickIntegrationPoint = (event, focus) => {
  const pt = getCurvePointFromEvent(event, focus);
  if (!pt) return;
  const { firstIntegrationPoint, selectUiSweepAct } = focus;
  if (!firstIntegrationPoint) {
    const draftPoint = {
      x: pt.x,
      y: pt.y,
      jcampIdx: focus.jcampIdx,
      dataLength: focus.data.length
    };
    Object.assign(focus, { firstIntegrationPoint: draftPoint });
    setPendingIntegrationDraft({
      jcampIdx: focus.jcampIdx,
      dataLength: focus.data.length,
      cancel: () => cancelIntegrationDraft(focus)
    });
    drawIntegrationPreview(focus, draftPoint, draftPoint);
    return;
  }
  cancelIntegrationDraft(focus);
  if (firstIntegrationPoint.x === pt.x) {
    return;
  }
  selectUiSweepAct(buildSweepPayloadFromXBounds(
    focus,
    firstIntegrationPoint.x,
    pt.x
  ));
};
var ClickCompass = (event, focus) => {
  event.stopPropagation();
  event.preventDefault();
  if (focus.isUiAddIntgSt && cfg_default.showIntegSplitTools(focus.layout)) {
    clickIntegrationPoint(event, focus);
    return;
  }
  if (focus.isUiSplitIntgSt) {
    const { splitX, target } = getIntegrationSplitTargetFromEvent(event, focus);
    if (!target) return;
    clearIntegrationSplitPreview(focus);
    focus.splitIntegrationAct({
      curveIdx: focus.jcampIdx,
      target,
      splitX,
      data: focus.data
    });
    return;
  }
  if (focus.isUiVisualSplitIntgSt) {
    const { splitX, target } = getIntegrationSplitTargetFromEvent(event, focus);
    if (!target) return;
    const { stack = [], shift = 0 } = focus.integrationSplitTargets || {};
    const existingSplitX = getVisualSplitLineAtX(focus, stack, splitX, shift);
    clearIntegrationSplitPreview(focus);
    if (Number.isFinite(existingSplitX)) {
      if (typeof focus.removeVisualSplitLineAct !== "function") return;
      focus.removeVisualSplitLineAct({
        curveIdx: focus.jcampIdx,
        splitX: existingSplitX,
        data: focus.data
      });
      return;
    }
    if (isAlreadyVisuallySplit(target)) return;
    if (typeof focus.addVisualSplitLineAct !== "function") return;
    focus.addVisualSplitLineAct({
      curveIdx: focus.jcampIdx,
      target,
      splitX,
      data: focus.data
    });
    return;
  }
  const { layout, cyclicvoltaSt, jcampIdx } = focus;
  const isPeakGroupSelect = _optionalChain([focus, 'access', _454 => _454.uiSt, 'optionalAccess', _455 => _455.sweepType]) === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT;
  const isMsGraph = focus.graphIndex === 2;
  const isUvvisGraph = focus.graphIndex === 0;
  const isLcmsTicGraph = format_default.isLCMsLayout(layout) && focus.graphIndex === 1;
  if (isPeakGroupSelect && isMsGraph) return;
  if (isPeakGroupSelect && format_default.isLCMsLayout(layout) && isUvvisGraph) return;
  const { xt, yt } = TfRescale(focus);
  let pt = fetchPt(event, focus, xt);
  if (format_default.isCyclicVoltaLayout(layout)) {
    pt = _nullishCoalesce(fetchFreePt(event, focus, xt, yt), () => ( void 0));
    const onPeak = false;
    if (cyclicvoltaSt) {
      const { spectraList } = cyclicvoltaSt;
      const spectra = spectraList[jcampIdx];
      const voltammetryPeakIdx = spectra.selectedIdx;
      focus.clickUiTargetAct(pt, onPeak, voltammetryPeakIdx, jcampIdx);
    } else {
      focus.clickUiTargetAct(pt, onPeak);
    }
  } else if (isLcmsTicGraph) {
    focus.clickUiTargetAct(pt, false, false, jcampIdx, false, "lcms_tic");
  } else {
    focus.clickUiTargetAct(pt, false, 0, focus.jcampIdx);
  }
};
var MountCompass = (focus) => {
  const { root, w, h } = focus;
  const compass = root.append("g").attr("class", "compass");
  const cursor = root.append("g").attr("class", "cursor");
  const preview = root.append("g").attr("class", "integration-preview").attr("clip-path", "url(#clip)");
  const overlay = root.append("rect").attr("class", "overlay-focus").attr("width", w).attr("height", h).attr("opacity", 0);
  compass.append("line").attr("class", "x-hover-line hover-line").attr("stroke", "#777").attr("stroke-width", 1).attr("stroke-dasharray", 2, 2);
  compass.append("circle").attr("r", 4).attr("fill", "none").attr("stroke", "#777").attr("stroke-width", 2);
  cursor.append("text").attr("class", "cursor-txt").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle");
  cursor.append("text").attr("class", "cursor-txt-hz").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle").style("fill", "#D68910");
  preview.selectAll("*").remove();
  overlay.on("mousemove", (event) => MouseMove(event, focus)).on("click", (event) => ClickCompass(event, focus));
};

// src/helpers/mount.ts
var MountTags = (target) => {
  const igbPath = target.root.append("g").attr("class", "igbPath-clip").attr("clip-path", "url(#clip)");
  const igcPath = target.root.append("g").attr("class", "igcPath-clip").attr("clip-path", "url(#clip)");
  const igtPath = target.root.append("g").attr("class", "igtPath-clip").attr("clip-path", "url(#clip)");
  const pPath = target.root.append("g").attr("class", "pPath-clip").attr("clip-path", "url(#clip)");
  const bpPath = target.root.append("g").attr("class", "bpPath-clip").attr("clip-path", "url(#clip)");
  const bpTxt = target.root.append("g").attr("class", "bpTxt-clip").attr("clip-path", "url(#clip)");
  const mpybPath = target.root.append("g").attr("class", "mpybPath-clip").attr("clip-path", "url(#clip)");
  const mpyt1Path = target.root.append("g").attr("class", "mpyt1Path-clip").attr("clip-path", "url(#clip)");
  const mpyt2Path = target.root.append("g").attr("class", "mpyt2Path-clip").attr("clip-path", "url(#clip)");
  const mpypPath = target.root.append("g").attr("class", "mpypPath-clip").attr("clip-path", "url(#clip)");
  const aucPath = target.root.append("g").attr("class", "aucPath-clip").attr("clip-path", "url(#clip)");
  const visualSplitPath = target.root.append("g").attr("class", "integration-visual-splits").attr("clip-path", "url(#clip)");
  const peckerPath = target.root.append("g").attr("class", "peckerPath-clip").attr("clip-path", "url(#clip)");
  return {
    pPath,
    bpPath,
    bpTxt,
    igbPath,
    igcPath,
    igtPath,
    mpybPath,
    mpyt1Path,
    mpyt2Path,
    mpypPath,
    aucPath,
    visualSplitPath,
    peckerPath
    // eslint-disable-line
  };
};
var MountBars = (target) => {
  const bars = target.root.append("g").attr("class", "bars-clip").attr("clip-path", "url(#clip)");
  return bars;
};
var MountRef = (target) => {
  const ref = target.root.append("g").attr("class", "ref-clip").attr("clip-path", "url(#ref-clip)");
  return ref;
};
var MountPath = (target, color) => {
  const path = target.root.append("g").attr("class", "line-clip").attr("clip-path", "url(#clip)").append("path").attr("class", "line").style("fill", "none").style("stroke", color).style("stroke-width", 1).on("click", (event) => ClickCompass(event, target));
  return path;
};
var MountComparePath = (target, color, id, alpha = 1) => {
  const path = target.root.append("g").attr("class", "line-clip-compare").attr("id", id).attr("clip-path", "url(#clip)").append("path").attr("class", "line").style("fill", "none").style("stroke", color).style("stroke-opacity", alpha).style("stroke-width", 1).style("stroke-dasharray", "30, 3").on("click", (event) => ClickCompass(event, target));
  return path;
};
var MountThresLine = (target, color) => {
  const thresLineUp = target.root.append("g").attr("class", "line-clip").attr("clip-path", "url(#clip)").append("path").attr("class", "thresholdUp").style("stroke-dasharray", "3, 3").style("fill", "none").style("stroke", color).style("stroke-width", 1);
  const thresLineDw = target.root.append("g").attr("class", "line-clip").attr("clip-path", "url(#clip)").append("path").attr("class", "thresholdDw").style("stroke-dasharray", "3, 3").style("fill", "none").style("stroke", color).style("stroke-width", 1);
  return [thresLineUp, thresLineDw];
};
var MountGrid = (target) => {
  const gridTrans = `translate(0, ${target.h})`;
  const xGrid = target.root.append("g").attr("class", "x-grid").attr("transform", gridTrans);
  const yGrid = target.root.append("g").attr("class", "y-grid");
  return { x: xGrid, y: yGrid };
};
var MountAxis = (target) => {
  const xAxisTrans = `translate(0, ${target.h})`;
  const xAxis = target.root.append("g").attr("class", "x-axis").attr("transform", xAxisTrans);
  const yAxis = target.root.append("g").attr("class", "y-axis");
  return { x: xAxis, y: yAxis };
};
var MountAxisLabelX = (target) => {
  const xTrans = `translate(${target.w / 2}, ${target.h + 30})`;
  target.root.append("text").attr("text-anchor", "middle").attr("transform", xTrans).attr("class", "xLabel").attr("font-family", "Helvetica").style("font-size", "12px");
};
var MountAxisLabelY = (target) => {
  const yR = "rotate(-90)";
  const yTrans = `translate(${16 - target.margin.l}, ${target.h / 2}) ${yR}`;
  target.root.append("text").attr("text-anchor", "middle").attr("transform", yTrans).attr("class", "yLabel").attr("font-family", "Helvetica").style("font-size", "12px");
};
var MountGraphLabel = (target) => {
  const xTrans = `translate(${target.w / 2}, ${20})`;
  target.root.append("text").attr("text-anchor", "middle").attr("transform", xTrans).attr("class", "mark-text").attr("font-family", "Helvetica").style("font-size", "12px");
};
var MountClip = (target) => {
  target.svg.append("defs").append("clipPath").attr("id", "clip").append("rect").attr("width", target.w).attr("height", target.h).attr("x", 0).attr("y", 0);
};
var MountMainFrame = (target, name) => {
  const transFrame = `translate(${target.margin.l}, ${target.margin.t})`;
  const clsName = `${name}-main`;
  target.svg.append("g").attr("class", clsName).attr("transform", transFrame);
};

// src/helpers/brush.ts

var wheeled = (focus, event) => {
  const { currentExtent, scrollUiWheelAct, brushClass } = focus;
  const wheelEvent = focus.isFirefox ? -event.deltaY : event.wheelDelta;
  const direction = wheelEvent > 0;
  scrollUiWheelAct(Object.assign({}, currentExtent, { direction, brushClass }));
};
var usesTwoClickIntegAdd = (focus, isUiAddIntgSt) => isUiAddIntgSt && cfg_default.showIntegSplitTools(focus.layout);
var brushed = (focus, xOnly, event, brushedClass = ".d3Svg") => {
  const {
    selectUiSweepAct,
    data,
    dataPks,
    brush: brush7,
    brushX: brushX6,
    w,
    h,
    scales
  } = focus;
  const selection = event.selection && event.selection.reverse();
  if (!selection) return;
  let xes = [w, 0].map(scales.x.invert).sort((a, b) => a - b);
  let yes = [h, 0].map(scales.y.invert).sort((a, b) => a - b);
  let xExtent = { xL: xes[0], xU: xes[1] };
  let yExtent = { yL: yes[0], yU: yes[1] };
  if (xOnly) {
    if (focus.isUiAddIntgSt) {
      const payload = buildSweepPayloadFromXBounds(
        focus,
        scales.x.invert(selection[0]),
        scales.x.invert(selection[1])
      );
      selectUiSweepAct(payload);
      if (brushX6) {
        focus.svg.selectAll(".brushX").call(brushX6.move, null);
      }
      return;
    }
    xes = selection.map(scales.x.invert).sort((a, b) => a - b);
    xExtent = { xL: xes[0], xU: xes[1] };
  } else {
    const [begPt, endPt] = selection;
    xes = [begPt[0], endPt[0]].map(scales.x.invert).sort((a, b) => a - b);
    yes = [begPt[1], endPt[1]].map(scales.y.invert).sort((a, b) => a - b);
    xExtent = { xL: xes[0], xU: xes[1] };
    yExtent = { yL: yes[0], yU: yes[1] };
  }
  selectUiSweepAct({
    xExtent,
    yExtent,
    data,
    dataPks
  });
  let svgSel = null;
  if (_optionalChain([focus, 'optionalAccess', _456 => _456.svg]) && typeof focus.svg.selectAll === "function") {
    svgSel = focus.svg;
  } else if (typeof brushedClass === "string") {
    svgSel = d34.select(brushedClass);
  }
  if (svgSel && typeof svgSel.selectAll === "function" && !svgSel.empty()) {
    const brushSelection = xOnly ? svgSel.selectAll(".brushX") : svgSel.selectAll(".brush");
    if (!brushSelection.empty()) {
      if (xOnly && brushX6) {
        brushSelection.call(brushX6.move, null);
      } else if (brush7) {
        brushSelection.call(brush7.move, null);
      }
    }
  }
};
var MountBrush = (focus, isUiAddIntgSt, isUiNoBrushSt, brushedClass = ".d3Svg") => {
  const {
    root,
    svg,
    brush: brush7,
    brushX: brushX6,
    w,
    h,
    uiSt,
    graphIndex
  } = focus;
  Object.assign(focus, { isUiAddIntgSt });
  const twoClickIntegAdd = usesTwoClickIntegAdd(focus, isUiAddIntgSt);
  const { firstIntegrationPoint, data, jcampIdx } = focus;
  const isSameIntegrationDraft = firstIntegrationPoint && firstIntegrationPoint.jcampIdx === jcampIdx && firstIntegrationPoint.dataLength === data.length;
  if (!isUiAddIntgSt || firstIntegrationPoint && !isSameIntegrationDraft) {
    clearPendingIntegrationDraft();
    Object.assign(focus, { firstIntegrationPoint: null });
    clearIntegrationPreview(focus);
  }
  if (!root || !svg || typeof svg.selectAll !== "function") return;
  svg.selectAll(".brush, .brushX").remove();
  const isZoomInSubview = _optionalChain([uiSt, 'optionalAccess', _457 => _457.zoom, 'optionalAccess', _458 => _458.sweepTypes, 'optionalAccess', _459 => _459[graphIndex]]) === LIST_UI_SWEEP_TYPE.ZOOMIN;
  const isZoomInGlobal = _optionalChain([uiSt, 'optionalAccess', _460 => _460.sweepType]) === LIST_UI_SWEEP_TYPE.ZOOMIN;
  const isIntegrationAdd = _optionalChain([uiSt, 'optionalAccess', _461 => _461.sweepType]) === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD;
  const isMultiplicitySweepAdd = _optionalChain([uiSt, 'optionalAccess', _462 => _462.sweepType]) === LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD;
  const isZoomIn = isZoomInSubview || isZoomInGlobal;
  if (graphIndex !== void 0 && !(graphIndex === 0 && isIntegrationAdd) && !isZoomIn && !isMultiplicitySweepAdd) return;
  const isXAxisOnly = _optionalChain([focus, 'optionalAccess', _463 => _463.xOnlyBrush]) === true;
  const xOnly = isUiAddIntgSt || isXAxisOnly && !isZoomIn;
  const brushedCb = (event) => brushed(focus, xOnly, event, brushedClass);
  const wheeledCb = (event) => wheeled(focus, event);
  if (isUiNoBrushSt && !twoClickIntegAdd) {
    const target = isUiAddIntgSt ? brushX6 : brush7;
    target.handleSize(10).extent([[0, 0], [w, h]]).on("end", brushedCb);
    const klass = isUiAddIntgSt ? "brushX" : "brush";
    root.append("g").attr("class", klass).on("mousemove", (event) => MouseMove(event, focus)).call(target);
  }
  svg.on("wheel", wheeledCb);
};
var brush_default = MountBrush;

// src/helpers/integration_focus.ts


// src/helpers/focus.ts
var itgIdTag = (d) => `${Math.round(1e3 * d.xL)}-${Math.round(1e3 * d.xU)}`;
var mpyIdTag = (d) => `${Math.round(1e3 * d.xExtent.xL)}-${Math.round(1e3 * d.xExtent.xU)}`;

// src/helpers/integration_focus.ts
var buildIntegrationGroups = (stack = []) => getVisualSplitGroups(stack).map((group) => ({
  xL: group.xL,
  xU: group.xU,
  isMerged: group.isMerged,
  groupId: group.groupId,
  target: group.items[0]
}));
var buildIntegrationBarData = (layout, stack = []) => {
  const showIntegSplit = cfg_default.showIntegSplitTools(layout);
  const igGroups = buildIntegrationGroups(stack);
  return {
    showIntegSplit,
    igGroups,
    igBarData: showIntegSplit ? igGroups : stack
  };
};
var handleIntegrationMouseMove = (focus, event, data, shift, ignoreRef) => {
  if (!focus.isUiSplitIntgSt && !focus.isUiVisualSplitIntgSt) return;
  if (focus.isUiVisualSplitIntgSt && isAlreadyVisuallySplit(data)) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  if (focus.isUiSplitIntgSt && isMergedVisualSplitGroup(data)) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  const splitX = getSplitXFromEvent(event, focus);
  const previewTarget = resolveSplitTarget(focus, data, splitX) || data;
  drawIntegrationSplitPreview(focus, previewTarget, splitX, shift, ignoreRef);
};
var handleIntegrationClick = (focus, event, data, fallbackClick) => {
  if (!focus.isUiSplitIntgSt && !focus.isUiVisualSplitIntgSt) {
    if (typeof fallbackClick === "function") fallbackClick(event, data);
    return;
  }
  event.stopPropagation();
  event.preventDefault();
  const splitX = getSplitXFromEvent(event, focus);
  clearIntegrationSplitPreview(focus);
  const target = resolveSplitTarget(focus, data, splitX);
  if (!target) return;
  if (focus.isUiVisualSplitIntgSt) {
    const { stack = [], shift = 0 } = focus.integrationSplitTargets || {};
    const existingSplitX = getVisualSplitLineAtX(focus, stack, splitX, shift);
    if (Number.isFinite(existingSplitX)) {
      if (typeof focus.removeVisualSplitLineAct !== "function") return;
      focus.removeVisualSplitLineAct({
        curveIdx: focus.jcampIdx,
        splitX: existingSplitX,
        data: focus.data
      });
      return;
    }
    if (isAlreadyVisuallySplit(target)) return;
    if (typeof focus.addVisualSplitLineAct !== "function") return;
    focus.addVisualSplitLineAct({
      curveIdx: focus.jcampIdx,
      target,
      splitX,
      data: focus.data
    });
    return;
  }
  if (isMergedVisualSplitGroup(data)) return;
  if (typeof focus.splitIntegrationAct !== "function") return;
  focus.splitIntegrationAct({
    curveIdx: focus.jcampIdx,
    target,
    splitX,
    data: focus.data
  });
};
var handleVisualSplitLineClick = (focus, event, splitX) => {
  event.stopPropagation();
  event.preventDefault();
  clearIntegrationSplitPreview(focus);
  if (typeof focus.removeVisualSplitLineAct !== "function") return;
  focus.removeVisualSplitLineAct({
    curveIdx: focus.jcampIdx,
    splitX,
    data: focus.data
  });
};
var drawVisualSplitLinesForFocus = (focus, stack, shift, ignoreRef) => {
  drawIntegrationVisualSplitLines(
    focus,
    stack,
    shift,
    ignoreRef,
    focus.isUiVisualSplitIntgSt,
    (event, splitX) => handleVisualSplitLineClick(focus, event, splitX)
  );
};
var drawIntegrationAUC = (focus, stack, shift = 0) => {
  const { xt, yt } = TfRescale(focus);
  const groups = buildIntegrationGroups(stack);
  const auc = focus.tags.aucPath.selectAll("path").data(groups);
  auc.exit().attr("class", "exit").remove();
  const integCurve = (border) => {
    const { xL, xU } = border;
    const ps = getIntegrationPoints(xL - shift, xU - shift, focus.data);
    if (!ps[0]) return null;
    const baselineY = getLinearBaseline(ps);
    return d35.area().x((d) => xt(d.x)).y0((d) => yt(baselineY(d))).y1((d) => yt(d.y))(ps);
  };
  const showIntegSplit = cfg_default.showIntegSplitTools(focus.layout);
  auc.enter().append("path").attr("class", "auc").attr("fill", "red").attr("stroke", "none").attr("fill-opacity", 0.2).attr("stroke-width", 2).merge(auc).attr("d", (d) => integCurve(d)).attr("id", (d) => `auc${itgIdTag(d)}`).on("mouseover", (event, d) => {
    d35.select(`#auc${itgIdTag(d)}`).attr("stroke", "blue");
    d35.select(`#auc${itgIdTag(d)}`).style("fill", "blue");
  }).on("mouseout", (event, d) => {
    d35.select(`#auc${itgIdTag(d)}`).attr("stroke", "none");
    d35.select(`#auc${itgIdTag(d)}`).style("fill", "red");
    d35.select(`#auc${itgIdTag(d)}`).style("fill-opacity", 0.2);
    if (showIntegSplit) clearIntegrationSplitPreview(focus);
  }).on("mousemove", showIntegSplit ? (event, d) => handleIntegrationMouseMove(focus, event, d, shift, true) : null).on("click", (event, d) => handleIntegrationClick(
    focus,
    event,
    d,
    (clickEvent, clickData) => focus.onClickTarget(clickEvent, clickData)
  ));
};

// src/components/d3_line/line_focus.ts
var LineFocus = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      uiSt,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = props;
    this.jcampIdx = 0;
    this.rootKlass = ".d3Line";
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.uiSt = uiSt;
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _464 => _464.zoom, 'optionalAccess', _465 => _465.graphIndex]);
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.splitIntegrationAct = splitIntegrationAct;
    this.addVisualSplitLineAct = addVisualSplitLineAct;
    this.removeVisualSplitLineAct = removeVisualSplitLineAct;
    this.brush = d36.brush();
    this.brushX = d36.brushX();
    this.axis = null;
    this.path = null;
    this.thresLineUp = null;
    this.thresLineDw = null;
    this.grid = null;
    this.tags = null;
    this.ref = null;
    this.ccPattern = null;
    this.data = [];
    this.dataPks = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.freq = false;
    this.layout = LIST_LAYOUT.H1;
    this.isUiAddIntgSt = false;
    this.isUiSplitIntgSt = false;
    this.isUiVisualSplitIntgSt = false;
    this.integrationSplitTargets = null;
    this.firstIntegrationPoint = null;
    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.drawAUC = this.drawAUC.bind(this);
    this.drawPeaks = this.drawPeaks.bind(this);
    this.drawRef = this.drawRef.bind(this);
    this.drawInteg = this.drawInteg.bind(this);
    this.drawMtply = this.drawMtply.bind(this);
    this.drawComparisons = this.drawComparisons.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.onClickIntegrationTarget = this.onClickIntegrationTarget.bind(this);
    this.onIntegrationMouseMove = this.onIntegrationMouseMove.bind(this);
    this.clearSplitPreview = this.clearSplitPreview.bind(this);
    this.drawVisualSplitLines = this.drawVisualSplitLines.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
    this.wavelength = null;
  }
  getShouldUpdate(nextEpSt, nextItSt, nextMySt) {
    const {
      prevXt,
      prevYt,
      prevEpSt,
      prevLySt,
      prevItSt,
      prevMySt,
      prevTePt,
      prevDtPk,
      prevSfPk,
      prevData
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameEpSt = prevEpSt === nextEpSt;
    const sameLySt = prevLySt === this.layout;
    const sameItSt = prevItSt === nextItSt;
    const sameMySt = prevMySt === nextMySt;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameDtPk = prevDtPk === this.dataPks.length;
    const sameSfPk = prevSfPk === this.tSfPeaks || Array.isArray(prevSfPk) && Array.isArray(this.tSfPeaks) && prevSfPk.length === this.tSfPeaks.length && prevSfPk.every((peak, idx) => peak === this.tSfPeaks[idx]);
    const sameData = prevData === this.data.length;
    const sameRef = prevEpSt.prevOffset === nextEpSt.prevOffset;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY,
        sameEpSt,
        sameLySt,
        sameItSt,
        sameMySt,
        // eslint-disable-line
        sameTePt,
        sameDtPk,
        sameSfPk,
        sameData,
        sameRef
        // eslint-disable-line
      }
    );
  }
  resetShouldUpdate(prevEpSt, prevItSt, prevMySt) {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevDtPk = this.dataPks.length;
    const prevSfPk = this.tSfPeaks;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt,
        prevYt,
        prevEpSt,
        prevLySt,
        prevItSt,
        prevMySt,
        // eslint-disable-line
        prevTePt,
        prevDtPk,
        prevSfPk,
        prevData
        // eslint-disable-line
      }
    );
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  setDataParams(data, peaks, tTrEndPts, tSfPeaks, freq, layout, wavelength) {
    this.data = [...data];
    this.dataPks = [...peaks];
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    this.freq = freq;
    this.layout = layout;
    this.wavelength = wavelength;
  }
  updatePathCall(xt, yt) {
    this.pathCall = d36.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    if (!xExtent || !yExtent) {
      const xes = d36.extent(this.data, (d) => d.x).sort((a, b) => a - b);
      xExtent = { xL: xes[0], xU: xes[1] };
      const btm = d36.min(this.data, (d) => d.y);
      const top = d36.max(this.data, (d) => d.y);
      const height = top - btm;
      yExtent = {
        yL: btm - this.factor * height,
        yU: top + this.factor * height
      };
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = { xExtent, yExtent };
  }
  drawLine() {
    const { sameXY, sameRef, sameSfPk } = this.shouldUpdate;
    if (sameXY && sameRef && sameSfPk) return;
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    _optionalChain([this, 'access', _466 => _466.path, 'optionalAccess', _467 => _467.attr, 'call', _468 => _468("d", this.pathCall(this.data))]);
  }
  drawThres() {
    if (this.tTrEndPts && this.tTrEndPts.length > 0) {
      _optionalChain([this, 'access', _469 => _469.thresLineUp, 'optionalAccess', _470 => _470.attr, 'call', _471 => _471("d", this.pathCall(this.tTrEndPts))]);
      _optionalChain([this, 'access', _472 => _472.thresLineUp, 'optionalAccess', _473 => _473.attr, 'call', _474 => _474("visibility", "visible")]);
      const [left, right] = this.tTrEndPts;
      const dwMirrorEndPts = [
        Object.assign({}, left, { y: -left.y }),
        Object.assign({}, right, { y: -right.y })
      ];
      _optionalChain([this, 'access', _475 => _475.thresLineDw, 'optionalAccess', _476 => _476.attr, 'call', _477 => _477("d", this.pathCall(dwMirrorEndPts))]);
      _optionalChain([this, 'access', _478 => _478.thresLineDw, 'optionalAccess', _479 => _479.attr, 'call', _480 => _480("visibility", "visible")]);
    } else {
      _optionalChain([this, 'access', _481 => _481.thresLineUp, 'optionalAccess', _482 => _482.attr, 'call', _483 => _483("visibility", "hidden")]);
      _optionalChain([this, 'access', _484 => _484.thresLineDw, 'optionalAccess', _485 => _485.attr, 'call', _486 => _486("visibility", "hidden")]);
    }
  }
  drawGrid() {
    const { sameXY, sameSfPk } = this.shouldUpdate;
    if (sameXY && sameSfPk) return;
    this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
  }
  onClickTarget(event, data) {
    event.stopPropagation();
    event.preventDefault();
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak);
  }
  clearSplitPreview() {
    clearIntegrationSplitPreview(this);
  }
  onIntegrationMouseMove(event, data, shift, ignoreRef) {
    handleIntegrationMouseMove(this, event, data, shift, ignoreRef);
  }
  onClickIntegrationTarget(event, data) {
    handleIntegrationClick(this, event, data, (clickEvent, clickData) => {
      this.onClickTarget(clickEvent, clickData);
    });
  }
  drawVisualSplitLines(stack, shift, ignoreRef) {
    drawVisualSplitLinesForFocus(this, stack, shift, ignoreRef);
  }
  drawAUC(stack, shift = 0) {
    drawIntegrationAUC(this, stack, shift);
  }
  mergedPeaks(editPeakSt) {
    if (!editPeakSt) return this.dataPks;
    this.dataPks = PksEdit(this.dataPks, editPeakSt);
    return this.dataPks;
  }
  drawPeaks(editPeakSt) {
    const {
      sameXY,
      sameEpSt,
      sameDtPk,
      sameSfPk
    } = this.shouldUpdate;
    if (!format_default.isCyclicVoltaLayout(this.layout) && sameXY && sameEpSt && sameDtPk && sameSfPk) return;
    const { xt, yt } = TfRescale(this);
    const dPks = this.mergedPeaks(editPeakSt);
    const mpp = this.tags.pPath.selectAll("path").data(dPks);
    mpp.exit().attr("class", "exit").remove();
    const clearPeakLabels = () => {
      const bpTxt = this.tags.bpTxt.selectAll("text").data([]);
      bpTxt.exit().attr("class", "exit").remove();
    };
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const lineSymbol = d36.line().x((d) => d.x).y((d) => d.y)(linePath);
    mpp.enter().append("path").attr("d", lineSymbol).attr("class", "enter-peak").attr("fill", "red").attr("stroke", "pink").attr("stroke-width", 3).attr("stroke-opacity", 0).merge(mpp).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d36.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d36.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "blue");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _487 => _487.tip, 'optionalAccess', _488 => _488.show, 'call', _489 => _489(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d36.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "0.0");
      d36.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "red");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _490 => _490.tip, 'optionalAccess', _491 => _491.hide, 'call', _492 => _492(tipParams, event.target)]);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    const ignoreRef = format_default.isHplcUvVisLayout(this.layout);
    if (ignoreRef) {
      const bpTxt = this.tags.bpTxt.selectAll("text").data(dPks);
      bpTxt.exit().attr("class", "exit").remove();
      bpTxt.enter().append("text").attr("class", "peak-text").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(bpTxt).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).text((d) => d.x.toFixed(2)).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y) - 25})`).on("click", (event, d) => this.onClickTarget(event, d));
    } else {
      clearPeakLabels();
    }
  }
  drawInteg(integrationState) {
    const {
      sameXY,
      sameLySt,
      sameItSt,
      sameData
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameItSt && sameData) return;
    const clearIntegralPaths = () => {
      const empty = [];
      const igbp2 = this.tags.igbPath.selectAll("path").data(empty);
      igbp2.exit().attr("class", "exit").remove();
      const igcp2 = this.tags.igcPath.selectAll("path").data(empty);
      igcp2.exit().attr("class", "exit").remove();
      const igtp2 = this.tags.igtPath.selectAll("text").data(empty);
      igtp2.exit().attr("class", "exit").remove();
    };
    const clearAUC = () => {
      const auc = this.tags.aucPath.selectAll("path").data([]);
      auc.exit().attr("class", "exit").remove();
    };
    const { selectedIdx, integrations } = integrationState;
    const selectedIntegration = integrations[selectedIdx];
    if (selectedIntegration === false || selectedIntegration === void 0) {
      clearIntegralPaths();
      clearAUC();
      return;
    }
    const {
      stack,
      refArea,
      refFactor,
      shift
    } = selectedIntegration;
    const isDisable = cfg_default.btnCmdIntg(this.layout);
    const ignoreRef = format_default.isHplcUvVisLayout(this.layout);
    const itgs = isDisable ? [] : stack;
    const { showIntegSplit, igBarData } = buildIntegrationBarData(this.layout, itgs);
    Object.assign(this, {
      integrationSplitTargets: { stack: itgs, shift, ignoreRef }
    });
    const igbp = this.tags.igbPath.selectAll("path").data(igBarData);
    igbp.exit().attr("class", "exit").remove();
    const igcp = this.tags.igcPath.selectAll("path").data(igBarData);
    igcp.exit().attr("class", "exit").remove();
    const igtp = this.tags.igtPath.selectAll("text").data(itgs);
    igtp.exit().attr("class", "exit").remove();
    if (itgs.length === 0 || isDisable) {
      clearIntegralPaths();
      clearAUC();
      this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
      return;
    }
    if (ignoreRef) {
      clearIntegralPaths();
      this.drawAUC(stack, shift);
    } else {
      clearAUC();
      const { xt } = TfRescale(this);
      const dh = 50;
      const integBar = (data) => d36.line()([
        [xt(data.xL - shift), dh],
        [xt(data.xL - shift), dh - 10],
        [xt(data.xL - shift), dh - 5],
        [xt(data.xU - shift), dh - 5],
        [xt(data.xU - shift), dh - 10],
        [xt(data.xU - shift), dh]
      ]);
      igbp.enter().append("path").attr("class", "igbp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igbp).attr("id", (d) => `igbp${itgIdTag(d)}`).attr("d", (d) => integBar(d)).on("mouseover", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
      const integCurve = (border) => {
        const { xL, xU } = border;
        const [nXL, nXU] = [xL - shift, xU - shift];
        const ps = this.data.filter((d) => d.x > nXL && d.x < nXU);
        const kMax = this.data[this.data.length - 1].k;
        if (!ps[0]) return null;
        const kRef = ps[0].k;
        if (!this.reverseXAxis(this.layout)) {
          return d36.line().x((d) => xt(d.x)).y((d) => 100 - (kRef - d.k) * 400 / kMax)(ps);
        }
        return d36.line().x((d) => xt(d.x)).y((d) => 300 - (d.k - kRef) * 400 / kMax)(ps);
      };
      igcp.enter().append("path").attr("class", "igcp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igcp).attr("id", (d) => `igbc${itgIdTag(d)}`).attr("d", (d) => integCurve(d)).on("mouseover", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
      igtp.enter().append("text").attr("class", "igtp").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(igtp).attr("id", (d) => `igtp${itgIdTag(d)}`).text((d) => calcArea(d, refArea, refFactor, ignoreRef)).attr("transform", (d) => `translate(${xt((d.xL + d.xU) / 2 - shift)}, ${dh - 12})`).on("mouseover", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d36.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d36.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
    }
    this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
  }
  clearMtply() {
    this.tags.mpybPath.selectAll("path").remove();
    this.tags.mpyt1Path.selectAll("text").remove();
    this.tags.mpyt2Path.selectAll("text").remove();
    this.tags.mpypPath.selectAll("path").remove();
  }
  drawMtply(mtplySt) {
    const { sameXY, sameLySt, sameMySt } = this.shouldUpdate;
    if (sameXY && sameLySt && sameMySt) return;
    const { selectedIdx, multiplicities = [] } = mtplySt || {};
    const selectedMulti = multiplicities[selectedIdx] || {};
    const isDisable = cfg_default.btnCmdMpy(this.layout);
    const hasMpy = !isDisable && _optionalChain([selectedMulti, 'optionalAccess', _493 => _493.stack, 'optionalAccess', _494 => _494.length]) > 0;
    const stack = hasMpy ? selectedMulti.stack : [];
    const smExtext = hasMpy ? selectedMulti.smExtext : false;
    const shift = hasMpy ? selectedMulti.shift : 0;
    const hasValidExtent = (extent6) => !!extent6 && Number.isFinite(extent6.xL) && Number.isFinite(extent6.xU);
    const mpys = stack.filter((m) => hasValidExtent(_optionalChain([m, 'optionalAccess', _495 => _495.xExtent])));
    if (mpys.length === 0 || isDisable) {
      this.clearMtply();
      return;
    }
    const activeExtent = hasValidExtent(smExtext) ? smExtext : mpys[0].xExtent;
    const { xt } = TfRescale(this);
    const mpyb = this.tags.mpybPath.selectAll("path").data(mpys);
    mpyb.exit().attr("class", "exit").remove();
    const mpyt1 = this.tags.mpyt1Path.selectAll("text").data(mpys);
    mpyt1.exit().attr("class", "exit").remove();
    const mpyt2 = this.tags.mpyt2Path.selectAll("text").data(mpys);
    mpyt2.exit().attr("class", "exit").remove();
    const nestedPeaks = mpys.map((m) => {
      const { peaks, xExtent } = m;
      const safePeaks = Array.isArray(peaks) ? peaks : [];
      return safePeaks.filter((p) => Number.isFinite(_optionalChain([p, 'optionalAccess', _496 => _496.x])) && Number.isFinite(_optionalChain([p, 'optionalAccess', _497 => _497.y]))).map((p) => Object.assign({}, p, { xExtent }));
    });
    const mPeaks = [].concat(...nestedPeaks);
    const mpyp = this.tags.mpypPath.selectAll("path").data(mPeaks);
    mpyp.exit().attr("class", "exit").remove();
    const height = this.h;
    const dh = Math.abs(0.06 * height);
    const mpyBar = (data) => d36.line()([
      [xt(data.xExtent.xL - shift), height - dh],
      [xt(data.xExtent.xL - shift), height - dh - 10],
      [xt(data.xExtent.xL - shift), height - dh - 5],
      [xt(data.xExtent.xU - shift), height - dh - 5],
      [xt(data.xExtent.xU - shift), height - dh - 10],
      [xt(data.xExtent.xU - shift), height - dh]
    ]);
    const mpyColor = (d) => {
      const { xL, xU } = d.xExtent;
      return activeExtent.xL === xL && activeExtent.xU === xU ? "purple" : "#DA70D6";
    };
    mpyb.enter().append("path").attr("class", "mpyb").attr("fill", "none").attr("stroke-width", 2).merge(mpyb).attr("stroke", (d) => mpyColor(d)).attr("id", (d) => `mpyb${mpyIdTag(d)}`).attr("d", (d) => mpyBar(d)).on("mouseover", (event, d) => {
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    mpyt1.enter().append("text").attr("class", "mpyt1").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle").merge(mpyt1).attr("fill", (d) => mpyColor(d)).attr("id", (d) => `mpyt1${mpyIdTag(d)}`).text((d) => `${calcMpyCenter(d.peaks, shift, d.mpyType).toFixed(3)}`).attr("transform", (d) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 12})`).on("mouseover", (event, d) => {
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    mpyt2.enter().append("text").attr("class", "mpyt2").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle").merge(mpyt2).attr("fill", (d) => mpyColor(d)).attr("id", (d) => `mpyt2${mpyIdTag(d)}`).text((d) => `(${d.mpyType})`).attr("transform", (d) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 24})`).on("mouseover", (event, d) => {
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    const mpypH = height - dh;
    const mpypPath = (pk) => [
      { x: xt(pk.x - shift) - 0.5, y: mpypH - 5 },
      { x: xt(pk.x - shift) - 0.5, y: mpypH - 20 },
      { x: xt(pk.x - shift) + 0.5, y: mpypH - 20 },
      { x: xt(pk.x - shift) + 0.5, y: mpypH - 5 }
    ];
    const lineSymbol = d36.line().x((d) => d.x).y((d) => d.y);
    mpyp.enter().append("path").attr("class", "mpyp").attr("fill", "none").merge(mpyp).attr("stroke", (d) => mpyColor(d)).attr("d", (d) => lineSymbol(mpypPath(d))).attr("id", (d) => `mpyp${mpyIdTag(d)}`).on("mouseover", (event, d) => {
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d36.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d36.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d36.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
  }
  drawRef() {
    const { xt, yt } = TfRescale(this);
    const ccp = this.ref.selectAll("path").data(this.tSfPeaks || []);
    ccp.exit().attr("class", "exit").remove();
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -4, y: -20 },
      { x: 4, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const faktor2 = format_default.isIrLayout(this.layout) ? -1 : 1;
    const lineSymbol = d36.line().x((d) => d.x).y((d) => faktor2 * d.y)(linePath);
    ccp.enter().append("path").attr("d", lineSymbol).attr("class", "enter-ref").attr("fill", "green").attr("fill-opacity", 0.8).merge(ccp).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`);
  }
  drawComparisons(comparisons) {
    d36.selectAll(".line-clip-compare").remove();
    if (!comparisons) return null;
    comparisons.forEach((c, idx) => {
      if (!c.show) return;
      const path = MountComparePath(this, format_default.compareColors(idx), String(idx));
      path.attr("d", this.pathCall(c.data));
    });
    return null;
  }
  reverseXAxis(layoutSt) {
    return !format_default.isNonReversedXLayout(layoutSt);
  }
  create({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    freq,
    comparisons,
    editPeakSt,
    layoutSt,
    integrationSt,
    mtplySt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiSplitIntgSt,
    isUiVisualSplitIntgSt,
    isUiNoBrushSt,
    wavelength,
    uiSt,
    yInvertedSt = false
  }) {
    this.uiSt = uiSt;
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _498 => _498.zoom, 'optionalAccess', _499 => _499.graphIndex]);
    this.svg = d36.select(".d3Svg");
    MountMainFrame(this, "focus");
    MountClip(this);
    this.root = d36.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, layoutSt, wavelength);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();
    MountCompass(this);
    this.axis = MountAxis(this);
    this.path = MountPath(this, "steelblue");
    [this.thresLineUp, this.thresLineDw] = MountThresLine(this, "green");
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    this.ref = MountRef(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawRef();
      this.drawPeaks(editPeakSt);
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
      this.drawComparisons(comparisons);
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(editPeakSt, integrationSt, mtplySt);
  }
  update({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    freq,
    comparisons,
    editPeakSt,
    layoutSt,
    integrationSt,
    mtplySt,
    uiSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiSplitIntgSt,
    isUiVisualSplitIntgSt,
    isUiNoBrushSt,
    wavelength,
    yInvertedSt = false
  }) {
    this.uiSt = uiSt;
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _500 => _500.zoom, 'optionalAccess', _501 => _501.graphIndex]);
    this.root = d36.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, layoutSt, wavelength);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate(editPeakSt, integrationSt, mtplySt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawRef();
      this.drawPeaks(editPeakSt);
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
      this.drawComparisons(comparisons);
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(editPeakSt, integrationSt, mtplySt);
  }
};
var line_focus_default = LineFocus;

// src/helpers/container_size.ts
var ContainerSize = class {
  
  
  
  
  
  
  
  // `getNode` returns the chart's root element (or null before mount); `fallback` is the
  // { width, height } drawn at before anything can be measured, and whose aspect an
  // unbounded container keeps; `onResize` is called when the container's box changes.
  constructor(getNode, fallback, onResize) {
    this.getNode = getNode;
    this.fallback = fallback;
    this.onResize = onResize;
    this.current = null;
    this.isHeightBounded = false;
    this.observer = null;
    this.frame = null;
    this.schedule = this.schedule.bind(this);
  }
  // Call before the chart is removed.
  measureWidth() {
    const node = this.getNode();
    return node ? node.clientWidth : 0;
  }
  // Call after the chart is removed; the size to draw at, remembered for hasChanged.
  target(width) {
    const node = this.getNode();
    const boundedHeight = node ? node.clientHeight : 0;
    this.isHeightBounded = boundedHeight > 0;
    const { width: fbWidth, height: fbHeight } = this.fallback;
    this.current = width ? {
      width,
      height: this.isHeightBounded ? boundedHeight : Math.round(width * fbHeight / fbWidth)
    } : { width: fbWidth, height: fbHeight };
    return this.current;
  }
  // Whether the container's box no longer matches the size last drawn at.
  hasChanged() {
    const node = this.getNode();
    if (!node || !this.current) return false;
    const { clientWidth, clientHeight } = node;
    if (!clientWidth) return false;
    return clientWidth !== this.current.width || this.isHeightBounded && clientHeight !== this.current.height;
  }
  observe() {
    if (typeof ResizeObserver === "undefined") return;
    const node = this.getNode();
    if (!node || this.observer) return;
    this.observer = new ResizeObserver(this.schedule);
    this.observer.observe(node);
  }
  // A bounded container's size does not depend on the chart, so redraw at once, before
  // the next paint. An unbounded one does: remounting inside the observer callback resizes
  // what it observes in the same frame, which the browser reports as a "ResizeObserver
  // loop" error - wait for the next frame instead.
  schedule() {
    if (this.isHeightBounded) {
      this.onResize();
      return;
    }
    if (this.frame) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = null;
      this.onResize();
    });
  }
  disconnect() {
    if (this.frame) {
      window.cancelAnimationFrame(this.frame);
      this.frame = null;
    }
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
};
var container_size_default = ContainerSize;

// src/components/common/draw.ts

var drawMain = (klass, w, h, d3svgClass = LIST_BRUSH_SVG_GRAPH.LINE) => {
  d37.select(klass).append("svg").attr("class", d3svgClass).attr("preserveAspectRatio", "xMinYMin meet").attr("viewBox", `0 0 ${w} ${h}`);
};
var drawLabel = (klass, cLabel, xLabel, yLabel) => {
  d37.select(klass).selectAll(".xLabel").text(xLabel);
  d37.select(klass).selectAll(".yLabel").text(yLabel);
  d37.select(klass).selectAll(".mark-text").text(cLabel || "");
};
var drawDisplay = (klass, isHidden) => {
  if (isHidden) {
    d37.select(klass).selectAll("svg").style("width", 0);
  } else {
    d37.select(klass).selectAll("svg").style("width", "100%");
  }
};
var drawDestroy = (klass) => d37.select(klass).selectAll("*").remove();
var drawArrowOnCurve = (klass, isHidden) => {
  if (isHidden) {
    d37.select(klass).selectAll("marker").remove();
  } else {
    d37.select(klass).selectAll("marker").remove();
    const arrowLeft = d37.select(klass).selectAll("defs").append("marker").attr("id", "arrow-left").attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto").attr("fill", "#00AA0099");
    arrowLeft.append("path").attr("d", "M 0 0 L 10 5 L 0 10 z");
  }
};

// src/components/d3_line/index.tsx

var W = Math.round(window.innerWidth * 0.9 * 9 / 12);
var H = Math.round(window.innerHeight * 0.9 * 0.85);
var ViewerLine = class extends _react2.default.Component {
  
  
  
  
  constructor(props) {
    super(props);
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.containerRef = _react2.default.createRef();
    this.focus = this.createFocus({ width: W, height: H });
    this.normChange = this.normChange.bind(this);
    this.syncFocusActions = this.syncFocusActions.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.size = new container_size_default(
      () => this.containerRef.current,
      { width: W, height: H },
      this.handleResize
    );
  }
  componentDidMount() {
    this.size.observe();
    this.mountChart(true);
  }
  componentDidUpdate(prevProps) {
    const {
      seed,
      peak,
      cLabel,
      xLabel,
      yLabel,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      isHidden,
      wavelength,
      axesUnitsSt,
      uiSt,
      yInvertedSt
    } = this.props;
    this.syncFocusActions();
    this.normChange(prevProps);
    this.handleResize();
    let xxLabel = xLabel;
    let yyLabel = yLabel;
    if (axesUnitsSt) {
      const { axes } = axesUnitsSt;
      const { xUnit, yUnit } = axes[0];
      xxLabel = xUnit === "" ? xLabel : xUnit;
      yyLabel = yUnit === "" ? yLabel : yUnit;
    }
    const filterSeed = seed;
    const filterPeak = peak;
    this.focus.update({
      filterSeed,
      filterPeak,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      wavelength,
      uiSt,
      yInvertedSt
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
  }
  componentWillUnmount() {
    drawDestroy(this.rootKlass);
    this.size.disconnect();
  }
  handleResize() {
    if (this.size.hasChanged()) this.mountChart(false);
  }
  // The focus lays its scales out once, from the size it is built with: a new size needs a
  // new focus.
  createFocus(size) {
    const {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = this.props;
    return new line_focus_default({
      W: size.width,
      H: size.height,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    });
  }
  // Draws the chart from scratch at its container's size: on mount (resetting the feature's
  // edit state, as the first draw always has) and whenever the container is resized.
  mountChart(shouldReset) {
    const {
      seed,
      peak,
      cLabel,
      xLabel,
      yLabel,
      feature,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      isHidden,
      wavelength,
      axesUnitsSt,
      resetAllAct,
      uiSt,
      yInvertedSt
    } = this.props;
    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);
    if (shouldReset) resetAllAct(feature);
    this.focus = this.createFocus(size);
    this.syncFocusActions();
    let xxLabel = xLabel;
    let yyLabel = yLabel;
    if (axesUnitsSt) {
      const { axes } = axesUnitsSt;
      const { xUnit, yUnit } = axes[0];
      xxLabel = xUnit === "" ? xLabel : xUnit;
      yyLabel = yUnit === "" ? yLabel : yUnit;
    }
    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      filterSeed: seed,
      filterPeak: peak,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      wavelength,
      uiSt,
      yInvertedSt
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
  }
  syncFocusActions() {
    if (!this.focus) return;
    const {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = this.props;
    Object.assign(this.focus, {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    });
  }
  normChange(prevProps) {
    const { feature, resetAllAct } = this.props;
    const oldFeature = prevProps.feature;
    if (oldFeature !== feature) {
      resetAllAct(feature);
    }
  }
  render() {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_ROOT_SVG_GRAPH.LINE, ref: this.containerRef });
  }
};
var mapStateToProps30 = (state, props) => ({
  seed: Topic2Seed(state, props),
  peak: Feature2Peak(state, props),
  freq: ToFrequency(state, props),
  comparisons: GetComparisons(state, props),
  tTrEndPts: ToThresEndPts(state, props),
  tSfPeaks: ToShiftPeaks(state, props),
  editPeakSt: state.editPeak.present,
  layoutSt: state.layout,
  yInvertedSt: cfg_default.showInvertY(state.layout) && state.yInverted,
  integrationSt: state.integration.present,
  mtplySt: state.multiplicity.present,
  sweepExtentSt: state.ui.sweepExtent,
  isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  isUiSplitIntgSt: cfg_default.showIntegSplitTools(state.layout) && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
  isUiVisualSplitIntgSt: cfg_default.showIntegSplitTools(state.layout) && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
  isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
  wavelength: state.wavelength,
  axesUnitsSt: state.axesUnits,
  uiSt: state.ui
});
var mapDispatchToProps27 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  resetAllAct: resetAll5,
  clickUiTargetAct: clickUiTarget2,
  selectUiSweepAct: selectUiSweep2,
  scrollUiWheelAct: scrollUiWheel2,
  splitIntegrationAct: splitIntegration,
  addVisualSplitLineAct: addVisualSplitLine2,
  removeVisualSplitLineAct: removeVisualSplitLine2,
  addNewCylicVoltaPairPeakAct: addNewCylicVoltaPairPeak,
  addCylicVoltaMaxPeakAct: addCylicVoltaMaxPeak,
  addCylicVoltaMinPeakAct: addCylicVoltaMinPeak
}, dispatch);
var d3_line_default = _reactredux.connect.call(void 0, mapStateToProps30, mapDispatchToProps27)(ViewerLine);

// src/components/d3_rect/index.tsx




// src/components/d3_rect/rect_focus.ts

var RectFocus = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct
    } = props;
    this.rootKlass = ".d3Rect";
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.brush = d38.brush();
    this.axis = null;
    this.thresLine = null;
    this.grid = null;
    this.ref = null;
    this.ccPattern = null;
    this.data = [];
    this.dataPks = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.bars = null;
    this.scales = InitScale(this, false);
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.layout = LIST_LAYOUT.MS;
    this.decimal = 3;
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawBar = this.drawBar.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  setDataParams(data, peaks, tTrEndPts, tSfPeaks, decimal) {
    this.data = [...data];
    this.dataPks = [...peaks];
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    if (decimal !== void 0) {
      this.decimal = format_default.clampDecimalPlaces(decimal);
    }
  }
  updatePathCall(xt, yt) {
    this.pathCall = d38.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    if (!xExtent || !yExtent) {
      const xes = d38.extent(this.data, (d) => d.x).sort((a, b) => a - b);
      xExtent = { xL: xes[0] - 10, xU: xes[1] + 10 };
      const btm = 0;
      const top = d38.max(this.data, (d) => d.y);
      const height = top - btm;
      yExtent = {
        yL: btm - this.factor * height,
        yU: top + this.factor * height
      };
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = { xExtent, yExtent };
  }
  posHeight(gnd, val) {
    const h = gnd - val;
    return h >= 0 ? h : 0;
  }
  barColor(y, yRef) {
    return y >= yRef ? "steelblue" : "#aaa";
  }
  drawBar() {
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    const tTrEndPts = this.tTrEndPts || [];
    const yRef = tTrEndPts.length ? tTrEndPts[0].y : -Infinity;
    const msMaxY = d38.max(this.data, (row) => row.y) || 0;
    const bars = this.bars.selectAll("rect").data(this.data);
    bars.exit().attr("class", "exit").remove();
    const gnd = yt(0);
    bars.enter().append("rect").attr("class", "enter-bar").attr("width", 1.5).merge(bars).attr("fill", (d) => this.barColor(d.y, yRef)).attr("height", (d) => this.posHeight(gnd, yt(d.y))).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d38.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d38.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "blue");
      const tipParams = {
        d,
        layout: this.layout,
        msMaxY,
        xDigits: this.decimal
      };
      _optionalChain([this, 'access', _502 => _502.tip, 'optionalAccess', _503 => _503.show, 'call', _504 => _504(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d38.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d38.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "red");
      const tipParams = {
        d,
        layout: this.layout,
        msMaxY,
        xDigits: this.decimal
      };
      _optionalChain([this, 'access', _505 => _505.tip, 'optionalAccess', _506 => _506.hide, 'call', _507 => _507(tipParams, event.target)]);
    });
  }
  drawThres() {
    if (this.tTrEndPts && this.tTrEndPts.length > 0) {
      _optionalChain([this, 'access', _508 => _508.thresLine, 'optionalAccess', _509 => _509.attr, 'call', _510 => _510("d", this.pathCall(this.tTrEndPts))]);
      _optionalChain([this, 'access', _511 => _511.thresLine, 'optionalAccess', _512 => _512.attr, 'call', _513 => _513("visibility", "visible")]);
    } else {
      _optionalChain([this, 'access', _514 => _514.thresLine, 'optionalAccess', _515 => _515.attr, 'call', _516 => _516("visibility", "hidden")]);
    }
  }
  drawGrid() {
    this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
  }
  mergedPeaks(editPeakSt) {
    if (!editPeakSt) return this.dataPks;
    this.dataPks = PksEdit(this.dataPks, editPeakSt);
    return this.dataPks;
  }
  create({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    decimal,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt
  }) {
    this.svg = d38.select(".d3Svg");
    MountMainFrame(this, "focus");
    MountClip(this);
    this.root = d38.select(this.rootKlass).selectAll(".focus-main");
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal);
    MountCompass(this);
    this.axis = MountAxis(this);
    [this.thresLine] = MountThresLine(this, "green");
    this.grid = MountGrid(this);
    this.ref = MountRef(this);
    this.bars = MountBars(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
  }
  update({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    decimal,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt
  }) {
    this.root = d38.select(this.rootKlass).selectAll(".focus-main");
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
  }
};
var rect_focus_default = RectFocus;

// src/components/d3_rect/index.tsx

var W2 = Math.round(window.innerWidth * 0.9 * 9 / 12);
var H2 = Math.round(window.innerHeight * 0.9 * 0.85);
var ViewerRect = class extends _react2.default.Component {
  
  
  
  
  constructor(props) {
    super(props);
    this.rootKlass = ".d3Rect";
    this.containerRef = _react2.default.createRef();
    this.focus = this.createFocus({ width: W2, height: H2 });
    this.normChange = this.normChange.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.size = new container_size_default(
      () => this.containerRef.current,
      { width: W2, height: H2 },
      this.handleResize
    );
  }
  componentDidMount() {
    this.size.observe();
    this.mountChart(true);
  }
  componentDidUpdate(prevProps) {
    const {
      seed,
      peak,
      tTrEndPts,
      tSfPeaks,
      isHidden,
      decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt
    } = this.props;
    this.normChange(prevProps);
    this.handleResize();
    const filterSeed = seed;
    const filterPeak = peak;
    this.focus.update({
      filterSeed,
      filterPeak,
      tTrEndPts,
      tSfPeaks,
      decimal: decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt
    });
    drawDisplay(this.rootKlass, isHidden);
  }
  componentWillUnmount() {
    drawDestroy(this.rootKlass);
    this.size.disconnect();
  }
  handleResize() {
    if (this.size.hasChanged()) this.mountChart(false);
  }
  // The focus lays its scales out once, from the size it is built with: a new size needs a
  // new focus.
  createFocus(size) {
    const { clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct } = this.props;
    return new rect_focus_default({
      W: size.width,
      H: size.height,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct
    });
  }
  // Draws the chart from scratch at its container's size: on mount (resetting the feature's
  // edit state, as the first draw always has) and whenever the container is resized.
  mountChart(shouldReset) {
    const {
      seed,
      peak,
      cLabel,
      xLabel,
      yLabel,
      feature,
      tTrEndPts,
      tSfPeaks,
      isHidden,
      decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt,
      resetAllAct
    } = this.props;
    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);
    if (shouldReset) resetAllAct(feature);
    this.focus = this.createFocus(size);
    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      decimal: decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt
    });
    drawLabel(this.rootKlass, cLabel, xLabel, yLabel);
    drawDisplay(this.rootKlass, isHidden);
  }
  normChange(prevProps) {
    const { feature, resetAllAct } = this.props;
    const oldFeature = prevProps.feature;
    if (oldFeature !== feature) {
      resetAllAct(feature);
    }
  }
  render() {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "d3Rect", ref: this.containerRef });
  }
};
var mapStateToProps31 = (state, props) => ({
  seed: Topic2Seed(state, props),
  peak: Feature2Peak(state, props),
  decimalSt: state.submit.decimal,
  tTrEndPts: ToThresEndPts(state, props),
  tSfPeaks: ToShiftPeaks(state, props),
  sweepExtentSt: state.ui.sweepExtent,
  isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0
});
var mapDispatchToProps28 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  resetAllAct: resetAll5,
  clickUiTargetAct: clickUiTarget2,
  selectUiSweepAct: selectUiSweep2,
  scrollUiWheelAct: scrollUiWheel2
}, dispatch);
var d3_rect_default = _reactredux.connect.call(void 0, mapStateToProps31, mapDispatchToProps28)(ViewerRect);

// src/components/forecast_viewer.tsx




// src/components/d3_multi/index.tsx




// src/components/d3_multi/multi_focus.ts


// src/helpers/normalize.ts
var maxY = (data) => {
  if (!Array.isArray(data) || data.length === 0) return null;
  let max7 = -Infinity;
  data.forEach((d) => {
    if (d && Number.isFinite(d.y) && d.y > max7) max7 = d.y;
  });
  return Number.isFinite(max7) ? max7 : null;
};
var scaleToReference = (data, refMax) => {
  const curMax = maxY(data);
  if (!(refMax > 0) || !(curMax != null && curMax > 0)) return data;
  const factor = refMax / curMax;
  return data.map((d) => ({ ...d, y: d.y * factor }));
};
var toPercent = (y, refMax) => refMax > 0 ? y / refMax * 100 : y;

// src/components/d3_multi/multi_focus.ts
var MultiFocus = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      entities,
      uiSt,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = props;
    this.uiSt = uiSt;
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _517 => _517.zoom, 'optionalAccess', _518 => _518.graphIndex]);
    this.entities = entities;
    this.jcampIdx = 0;
    this.isShowAllCurves = false;
    this.isNormalized = false;
    this.normRefMax = null;
    this.rootKlass = ".d3Line";
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.splitIntegrationAct = splitIntegrationAct;
    this.addVisualSplitLineAct = addVisualSplitLineAct;
    this.removeVisualSplitLineAct = removeVisualSplitLineAct;
    this.brush = d39.brush();
    this.brushX = d39.brushX();
    this.axis = null;
    this.path = null;
    this.thresLineUp = null;
    this.thresLineDw = null;
    this.grid = null;
    this.tags = null;
    this.ref = null;
    this.data = [];
    this.otherLineData = [];
    this.pathColor = "steelblue";
    this.dataPks = [];
    this.dataPeckers = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = LIST_LAYOUT.CYCLIC_VOLTAMMETRY;
    this.isUiAddIntgSt = false;
    this.isUiSplitIntgSt = false;
    this.isUiVisualSplitIntgSt = false;
    this.integrationSplitTargets = null;
    this.firstIntegrationPoint = null;
    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawOtherLines = this.drawOtherLines.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.drawPeaks = this.drawPeaks.bind(this);
    this.drawRef = this.drawRef.bind(this);
    this.drawInteg = this.drawInteg.bind(this);
    this.drawMtply = this.drawMtply.bind(this);
    this.drawAUC = this.drawAUC.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.onClickIntegrationTarget = this.onClickIntegrationTarget.bind(this);
    this.onIntegrationMouseMove = this.onIntegrationMouseMove.bind(this);
    this.clearSplitPreview = this.clearSplitPreview.bind(this);
    this.drawVisualSplitLines = this.drawVisualSplitLines.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.setDataPecker = this.setDataPecker.bind(this);
    this.drawPeckers = this.drawPeckers.bind(this);
    this.onClickPecker = this.onClickPecker.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
    this.cyclicvoltaSt = null;
    this.yTransformFactor = 1;
  }
  getShouldUpdate(nextEpSt) {
    const {
      prevXt,
      prevYt,
      prevEpSt,
      prevLySt,
      prevTePt,
      prevDtPk,
      prevSfPk,
      prevData,
      prevYFactor,
      prevJcampIdx,
      prevNormRefMax
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameEpSt = prevEpSt === nextEpSt;
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameDtPk = prevDtPk === this.dataPks.length;
    const sameSfPk = prevSfPk === this.tSfPeaks || Array.isArray(prevSfPk) && Array.isArray(this.tSfPeaks) && prevSfPk.length === this.tSfPeaks.length && prevSfPk.every((peak, idx) => peak === this.tSfPeaks[idx]);
    const sameData = prevData === this.data.length;
    const sameYFactor = prevYFactor === this.yTransformFactor && prevNormRefMax === this.normRefMax;
    const sameJcampIdx = prevJcampIdx === this.jcampIdx;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY,
        sameEpSt,
        sameLySt,
        // eslint-disable-line
        sameTePt,
        sameDtPk,
        sameSfPk,
        sameData,
        sameYFactor,
        sameJcampIdx
        // eslint-disable-line
      }
    );
  }
  resetShouldUpdate(prevEpSt) {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevDtPk = this.dataPks.length;
    const prevSfPk = this.tSfPeaks;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    const prevYFactor = this.yTransformFactor;
    const prevJcampIdx = this.jcampIdx;
    const prevNormRefMax = this.normRefMax;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt,
        prevYt,
        prevEpSt,
        prevLySt,
        // eslint-disable-line
        prevTePt,
        prevDtPk,
        prevSfPk,
        prevData,
        prevYFactor,
        prevJcampIdx,
        prevNormRefMax
        // eslint-disable-line
      }
    );
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  computeYTransformFactor(layout, cyclicvoltaSt, feature) {
    let factor = 1;
    if (layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY && cyclicvoltaSt && cyclicvoltaSt.useCurrentDensity) {
      const rawArea = (cyclicvoltaSt.areaValue === "" ? 1 : cyclicvoltaSt.areaValue) || 1;
      const areaUnit = cyclicvoltaSt.areaUnit || "cm\xB2";
      const safeArea = rawArea > 0 ? rawArea : 1;
      const areaInCm2 = areaUnit === "mm\xB2" ? safeArea / 100 : safeArea;
      factor = 1 / areaInCm2;
      const baseY = feature && feature.yUnit ? String(feature.yUnit) : "A";
      if (/mA/i.test(baseY)) {
        factor *= 1e3;
      }
    }
    return factor;
  }
  transformYValue(y) {
    return y * this.yTransformFactor;
  }
  setDataParams(filterSeed, peaks, tTrEndPts, tSfPeaks, layout, cyclicvoltaSt, shiftSt, jcampIdx = 0) {
    this.data = [];
    this.otherLineData = [];
    let filterSubLayoutValue = null;
    const currFeature = this.entities && this.entities[0] ? this.entities[0].feature : null;
    this.yTransformFactor = this.computeYTransformFactor(layout, cyclicvoltaSt, currFeature);
    this.entities.forEach((entry, idx) => {
      const { topic, feature, color } = entry;
      const offset = format_default.isCyclicVoltaLayout(layout) ? GetCyclicVoltaPreviousShift(cyclicvoltaSt, idx) : shiftOffsetAtIndex(shiftSt, idx);
      let currData = convertTopic(topic, layout, feature, offset);
      if (idx === jcampIdx) {
        if (!format_default.isCyclicVoltaLayout(layout)) {
          currData = filterSeed;
        }
        this.data = [...currData];
        this.pathColor = color;
        filterSubLayoutValue = format_default.isSECLayout(layout) ? feature.xUnit : feature.yUnit;
      } else {
        const filterValue = format_default.isSECLayout(layout) ? feature.xUnit : feature.yUnit;
        this.otherLineData.push({ data: currData, color, filterSublayout: filterValue });
      }
    });
    if (format_default.isSECLayout(layout) || format_default.isGCLayout(layout)) {
      this.otherLineData = this.otherLineData.filter((data) => {
        return data.filterSublayout === filterSubLayoutValue;
      });
    }
    this.applyNormalization(layout);
    if (this.jcampIdx === jcampIdx) {
      this.dataPks = [...peaks];
    } else {
      this.dataPks = peaks;
    }
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    this.layout = layout;
    this.cyclicvoltaSt = cyclicvoltaSt;
    this.jcampIdx = jcampIdx;
  }
  applyNormalization(layout) {
    this.normRefMax = null;
    if (!this.isNormalized || format_default.isCyclicVoltaLayout(layout)) return;
    const refMax = maxY(this.data);
    if (refMax === null || !(refMax > 0)) return;
    this.normRefMax = refMax;
    this.otherLineData = this.otherLineData.map((entry) => Object.assign({}, entry, { data: scaleToReference(entry.data, refMax) }));
  }
  updatePathCall(xt, yt) {
    this.pathCall = d39.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setYAxisTickFormat() {
    const f = this.yTransformFactor || 1;
    const format3 = d39.format(".2n");
    this.axisCall.y.tickFormat((v) => format3(v * f));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    if (!xExtent || !yExtent) {
      let allData = [...this.data];
      if (this.otherLineData) {
        this.otherLineData.forEach((lineData) => {
          allData = [...allData, ...lineData.data];
        });
      }
      const xes = d39.extent(allData, (d) => d.x).sort((a, b) => a - b);
      xExtent = { xL: xes[0], xU: xes[1] };
      const btm = d39.min(allData, (d) => d.y);
      const top = d39.max(allData, (d) => d.y);
      const height = top - btm;
      yExtent = {
        yL: btm - this.factor * height,
        yU: top + this.factor * height
      };
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    if (this.layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY) {
      this.setYAxisTickFormat();
    } else if (this.normRefMax) {
      const refMax = this.normRefMax;
      const format3 = d39.format(".3~r");
      this.axisCall.y.tickFormat((v) => format3(toPercent(v, refMax)));
    } else {
      this.axisCall.y.tickFormat(d39.format(".2n"));
    }
    this.currentExtent = { xExtent, yExtent };
  }
  drawLine() {
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    _optionalChain([this, 'access', _519 => _519.path, 'optionalAccess', _520 => _520.attr, 'call', _521 => _521("d", this.pathCall(this.data))]);
    _optionalChain([this, 'access', _522 => _522.path, 'optionalAccess', _523 => _523.style, 'call', _524 => _524("stroke", this.pathColor)]);
    if (this.layout === LIST_LAYOUT.AIF) {
      _optionalChain([this, 'access', _525 => _525.path, 'optionalAccess', _526 => _526.attr, 'call', _527 => _527("marker-mid", "url(#arrow-left)")]);
    } else {
      _optionalChain([this, 'access', _528 => _528.path, 'optionalAccess', _529 => _529.attr, 'call', _530 => _530("marker-mid", null)]);
    }
  }
  drawThres() {
    if (this.tTrEndPts && this.tTrEndPts.length > 0) {
      _optionalChain([this, 'access', _531 => _531.thresLineUp, 'optionalAccess', _532 => _532.attr, 'call', _533 => _533("d", this.pathCall(this.tTrEndPts))]);
      _optionalChain([this, 'access', _534 => _534.thresLineUp, 'optionalAccess', _535 => _535.attr, 'call', _536 => _536("visibility", "visible")]);
      const [left, right] = this.tTrEndPts;
      const dwMirrorEndPts = [
        Object.assign({}, left, { y: -left.y }),
        Object.assign({}, right, { y: -right.y })
      ];
      _optionalChain([this, 'access', _537 => _537.thresLineDw, 'optionalAccess', _538 => _538.attr, 'call', _539 => _539("d", this.pathCall(dwMirrorEndPts))]);
      _optionalChain([this, 'access', _540 => _540.thresLineDw, 'optionalAccess', _541 => _541.attr, 'call', _542 => _542("visibility", "visible")]);
    } else {
      _optionalChain([this, 'access', _543 => _543.thresLineUp, 'optionalAccess', _544 => _544.attr, 'call', _545 => _545("visibility", "hidden")]);
      _optionalChain([this, 'access', _546 => _546.thresLineDw, 'optionalAccess', _547 => _547.attr, 'call', _548 => _548("visibility", "hidden")]);
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  drawOtherLines(layout) {
    d39.selectAll(".line-clip-compare").remove();
    if (!this.otherLineData) return null;
    this.otherLineData.forEach((entry, idx) => {
      const { data, color } = entry;
      const pathColor = color ? color : format_default.mutiEntitiesColors(idx);
      const path = MountComparePath(this, pathColor, String(idx), 0.4);
      path.attr("d", this.pathCall(data));
      if (this.layout === LIST_LAYOUT.AIF && this.isShowAllCurves === true) {
        path.attr("marker-mid", "url(#arrow-left)");
      } else {
        path.attr("marker-mid", null);
      }
    });
    return null;
  }
  drawGrid() {
    const { sameXY, sameYFactor } = this.shouldUpdate;
    if (sameXY && sameYFactor) return;
    this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
  }
  onClickTarget(event, data) {
    event.stopPropagation();
    event.preventDefault();
    const onPeak = true;
    if (this.layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY) {
      const { spectraList } = this.cyclicvoltaSt;
      const spectra = spectraList[this.jcampIdx];
      const voltammetryPeakIdx = spectra.selectedIdx;
      this.clickUiTargetAct(data, onPeak, voltammetryPeakIdx, this.jcampIdx);
    } else {
      this.clickUiTargetAct(data, onPeak, false, this.jcampIdx);
    }
  }
  clearSplitPreview() {
    clearIntegrationSplitPreview(this);
  }
  onIntegrationMouseMove(event, data, shift, ignoreRef) {
    handleIntegrationMouseMove(this, event, data, shift, ignoreRef);
  }
  onClickIntegrationTarget(event, data) {
    handleIntegrationClick(this, event, data, (clickEvent, clickData) => {
      this.onClickTarget(clickEvent, clickData);
    });
  }
  drawVisualSplitLines(stack, shift, ignoreRef) {
    drawVisualSplitLinesForFocus(this, stack, shift, ignoreRef);
  }
  drawAUC(stack, shift = 0) {
    drawIntegrationAUC(this, stack, shift);
  }
  onClickPecker(event, data) {
    event.stopPropagation();
    event.preventDefault();
    const onPecker = true;
    const { spectraList } = this.cyclicvoltaSt;
    const spectra = spectraList[this.jcampIdx];
    const voltammetryPeakIdx = spectra.selectedIdx;
    this.clickUiTargetAct(data, false, voltammetryPeakIdx, this.jcampIdx, onPecker);
  }
  mergedPeaks(editPeakSt) {
    if (!editPeakSt) return this.dataPks;
    const { spectraList } = this.cyclicvoltaSt;
    const spectra = spectraList[this.jcampIdx];
    if (spectra) {
      this.dataPks = [];
      this.dataPks = PksEdit(this.dataPks, editPeakSt, spectra.list);
    } else {
      const newEditPeaks = Object.assign({}, editPeakSt, { selectedIdx: this.jcampIdx });
      this.dataPks = PksEdit(this.dataPks, newEditPeaks, []);
    }
    return this.dataPks;
  }
  setDataPecker() {
    const { spectraList } = this.cyclicvoltaSt;
    const spectra = spectraList[this.jcampIdx];
    if (spectra) {
      this.dataPeckers = PeckersEdit(spectra.list);
    }
    return this.dataPeckers;
  }
  drawPeaks(editPeakSt) {
    const {
      sameXY,
      sameEpSt,
      sameDtPk,
      sameSfPk,
      sameJcampIdx
    } = this.shouldUpdate;
    if (!format_default.isCyclicVoltaLayout(this.layout) && sameXY && sameEpSt && sameDtPk && sameSfPk && sameJcampIdx) return;
    const { xt, yt } = TfRescale(this);
    const dPks = this.mergedPeaks(editPeakSt);
    const { spectraList } = this.cyclicvoltaSt;
    const spectra = spectraList[this.jcampIdx];
    let indexOfCVRefPeaks = [];
    if (spectra) {
      const { shift, hasRefPeak } = spectra;
      const { ref } = shift;
      if (ref && hasRefPeak) {
        const { min: min4, max: max7 } = ref;
        indexOfCVRefPeaks = dPks.map((p, index) => {
          return p === min4 || p === max7 ? -1 : index;
        });
      }
    }
    const mpp = this.tags.pPath.selectAll("path").data(dPks);
    mpp.exit().attr("class", "exit").remove();
    const clearPeakLabels = () => {
      const bpTxt = this.tags.bpTxt.selectAll("text").data([]);
      bpTxt.exit().attr("class", "exit").remove();
    };
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const lineSymbol = d39.line().x((d) => d.x).y((d) => d.y)(linePath);
    const lineRefPath = [
      { x: -0.5, y: 10 },
      { x: -4, y: -20 },
      { x: 4, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const lineSymbolRef = d39.line().x((d) => d.x).y((d) => d.y)(lineRefPath);
    mpp.enter().append("path").attr("d", (_, index) => {
      return indexOfCVRefPeaks[index] === -1 ? lineSymbolRef : lineSymbol;
    }).attr("class", "enter-peak").attr("fill", (_, index) => {
      return indexOfCVRefPeaks[index] === -1 ? "blue" : "red";
    }).attr("stroke", "pink").attr("stroke-width", 3).attr("stroke-opacity", 0).merge(mpp).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d39.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d39.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "blue");
      const tipParams = { d, layout: this.layout, yFactor: this.yTransformFactor };
      _optionalChain([this, 'access', _549 => _549.tip, 'optionalAccess', _550 => _550.show, 'call', _551 => _551(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d39.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "0.0");
      d39.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "red");
      const tipParams = { d, layout: this.layout, yFactor: this.yTransformFactor };
      _optionalChain([this, 'access', _552 => _552.tip, 'optionalAccess', _553 => _553.hide, 'call', _554 => _554(tipParams, event.target)]);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    const ignoreRef = format_default.isHplcUvVisLayout(this.layout);
    if (ignoreRef) {
      const bpTxt = this.tags.bpTxt.selectAll("text").data(dPks);
      bpTxt.exit().attr("class", "exit").remove();
      bpTxt.enter().append("text").attr("class", "peak-text").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(bpTxt).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).text((d) => d.x.toFixed(2)).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y) - 25})`).on("click", (event, d) => this.onClickTarget(event, d));
    } else {
      clearPeakLabels();
    }
    mpp.attr("fill", (_, index) => {
      return indexOfCVRefPeaks[index] === -1 ? "blue" : "red";
    });
    mpp.attr("d", (_, index) => {
      return indexOfCVRefPeaks[index] === -1 ? lineSymbolRef : lineSymbol;
    });
  }
  drawPeckers() {
    const {
      sameXY,
      sameEpSt,
      sameDtPk,
      sameSfPk,
      sameJcampIdx
    } = this.shouldUpdate;
    if (!format_default.isCyclicVoltaLayout(this.layout) && sameXY && sameEpSt && sameDtPk && sameSfPk && sameJcampIdx) return;
    const { xt, yt } = TfRescale(this);
    const dPks = this.setDataPecker();
    const mpp = this.tags.peckerPath.selectAll("path").data(dPks);
    mpp.exit().attr("class", "exit").remove();
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const lineSymbol = d39.line().x((d) => d.x).y((d) => d.y)(linePath);
    mpp.enter().append("path").attr("d", lineSymbol).attr("class", "enter-peak").attr("fill", "#228B22").attr("stroke", "pink").attr("stroke-width", 3).attr("stroke-opacity", 0).merge(mpp).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d39.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d39.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "blue");
      const tipParams = { d, layout: this.layout, yFactor: this.yTransformFactor };
      _optionalChain([this, 'access', _555 => _555.tip, 'optionalAccess', _556 => _556.show, 'call', _557 => _557(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d39.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "0.0");
      d39.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "#228B22");
      const tipParams = { d, layout: this.layout, yFactor: this.yTransformFactor };
      _optionalChain([this, 'access', _558 => _558.tip, 'optionalAccess', _559 => _559.hide, 'call', _560 => _560(tipParams, event.target)]);
    }).on("click", (event, d) => this.onClickPecker(event, d));
  }
  drawInteg(integrationState) {
    const {
      sameXY,
      sameLySt,
      sameItSt,
      sameData,
      sameJcampIdx
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameItSt && sameData && sameJcampIdx) return;
    const clearIntegralPaths = () => {
      const empty = [];
      const igbp2 = this.tags.igbPath.selectAll("path").data(empty);
      igbp2.exit().attr("class", "exit").remove();
      const igcp2 = this.tags.igcPath.selectAll("path").data(empty);
      igcp2.exit().attr("class", "exit").remove();
      const igtp2 = this.tags.igtPath.selectAll("text").data(empty);
      igtp2.exit().attr("class", "exit").remove();
    };
    const clearAUC = () => {
      const auc = this.tags.aucPath.selectAll("path").data([]);
      auc.exit().attr("class", "exit").remove();
    };
    const { integrations } = integrationState;
    const selectedIntegration = integrations[this.jcampIdx];
    if (selectedIntegration === false || selectedIntegration === void 0) {
      clearIntegralPaths();
      clearAUC();
      return;
    }
    const {
      stack,
      refArea,
      refFactor,
      shift
    } = selectedIntegration;
    const isDisable = cfg_default.btnCmdIntg(this.layout);
    const ignoreRef = format_default.isHplcUvVisLayout(this.layout);
    const itgs = isDisable ? [] : stack;
    const { showIntegSplit, igBarData } = buildIntegrationBarData(this.layout, itgs);
    Object.assign(this, {
      integrationSplitTargets: { stack: itgs, shift, ignoreRef }
    });
    const igbp = this.tags.igbPath.selectAll("path").data(igBarData);
    igbp.exit().attr("class", "exit").remove();
    const igcp = this.tags.igcPath.selectAll("path").data(igBarData);
    igcp.exit().attr("class", "exit").remove();
    const igtp = this.tags.igtPath.selectAll("text").data(itgs);
    igtp.exit().attr("class", "exit").remove();
    if (itgs.length === 0 || isDisable) {
      clearIntegralPaths();
      clearAUC();
      this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
      return;
    }
    if (ignoreRef) {
      clearIntegralPaths();
      this.drawAUC(stack, shift);
    } else {
      clearAUC();
      const { xt } = TfRescale(this);
      const dh = 50;
      const integBar = (data) => d39.line()([
        [xt(data.xL - shift), dh],
        [xt(data.xL - shift), dh - 10],
        [xt(data.xL - shift), dh - 5],
        [xt(data.xU - shift), dh - 5],
        [xt(data.xU - shift), dh - 10],
        [xt(data.xU - shift), dh]
      ]);
      igbp.enter().append("path").attr("class", "igbp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igbp).attr("id", (d) => `igbp${itgIdTag(d)}`).attr("d", (d) => integBar(d)).on("mouseover", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
      const integCurve = (border) => {
        const { xL, xU } = border;
        const [nXL, nXU] = [xL - shift, xU - shift];
        const ps = this.data.filter((d) => d.x > nXL && d.x < nXU);
        const kMax = this.data[this.data.length - 1].k;
        if (!ps[0]) return null;
        const kRef = ps[0].k;
        if (!this.reverseXAxis(this.layout)) {
          return d39.line().x((d) => xt(d.x)).y((d) => 100 - (kRef - d.k) * 400 / kMax)(ps);
        }
        return d39.line().x((d) => xt(d.x)).y((d) => 300 - (d.k - kRef) * 400 / kMax)(ps);
      };
      igcp.enter().append("path").attr("class", "igcp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igcp).attr("id", (d) => `igbc${itgIdTag(d)}`).attr("d", (d) => integCurve(d)).on("mouseover", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
      igtp.enter().append("text").attr("class", "igtp").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(igtp).attr("id", (d) => `igtp${itgIdTag(d)}`).text((d) => calcArea(d, refArea, refFactor, ignoreRef)).attr("transform", (d) => `translate(${xt((d.xL + d.xU) / 2 - shift)}, ${dh - 12})`).on("mouseover", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d39.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d39.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
        if (showIntegSplit) this.clearSplitPreview();
      }).on("mousemove", showIntegSplit ? (event, d) => this.onIntegrationMouseMove(event, d, shift, ignoreRef) : null).on("click", (event, d) => this.onClickIntegrationTarget(event, d));
    }
    this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
  }
  clearMtply() {
    this.tags.mpybPath.selectAll("path").remove();
    this.tags.mpyt1Path.selectAll("text").remove();
    this.tags.mpyt2Path.selectAll("text").remove();
    this.tags.mpypPath.selectAll("path").remove();
  }
  drawMtply(mtplySt) {
    const {
      sameXY,
      sameLySt,
      sameMySt,
      sameJcampIdx
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameMySt && sameJcampIdx) return;
    const { multiplicities } = mtplySt;
    const selectedMulti = multiplicities[this.jcampIdx];
    const isDisable = cfg_default.btnCmdMpy(this.layout);
    const hasMpy = !isDisable && _optionalChain([selectedMulti, 'optionalAccess', _561 => _561.stack, 'optionalAccess', _562 => _562.length]) > 0;
    const stack = hasMpy ? selectedMulti.stack : [];
    const smExtext = hasMpy ? selectedMulti.smExtext : false;
    const shift = hasMpy ? selectedMulti.shift : 0;
    const hasValidExtent = (extent6) => !!extent6 && Number.isFinite(extent6.xL) && Number.isFinite(extent6.xU);
    const mpys = stack.filter((m) => hasValidExtent(_optionalChain([m, 'optionalAccess', _563 => _563.xExtent])));
    if (mpys.length === 0 || isDisable) {
      this.clearMtply();
      return;
    }
    const activeExtent = hasValidExtent(smExtext) ? smExtext : mpys[0].xExtent;
    const { xt } = TfRescale(this);
    const mpyb = this.tags.mpybPath.selectAll("path").data(mpys);
    mpyb.exit().attr("class", "exit").remove();
    const mpyt1 = this.tags.mpyt1Path.selectAll("text").data(mpys);
    mpyt1.exit().attr("class", "exit").remove();
    const mpyt2 = this.tags.mpyt2Path.selectAll("text").data(mpys);
    mpyt2.exit().attr("class", "exit").remove();
    const nestedPeaks = mpys.map((m) => {
      const { peaks, xExtent } = m;
      const safePeaks = Array.isArray(peaks) ? peaks : [];
      return safePeaks.filter((p) => Number.isFinite(_optionalChain([p, 'optionalAccess', _564 => _564.x])) && Number.isFinite(_optionalChain([p, 'optionalAccess', _565 => _565.y]))).map((p) => Object.assign({}, p, { xExtent }));
    });
    const mPeaks = [].concat(...nestedPeaks);
    const mpyp = this.tags.mpypPath.selectAll("path").data(mPeaks);
    mpyp.exit().attr("class", "exit").remove();
    const height = this.h;
    const dh = Math.abs(0.06 * height);
    const mpyBar = (data) => d39.line()([
      [xt(data.xExtent.xL - shift), height - dh],
      [xt(data.xExtent.xL - shift), height - dh - 10],
      [xt(data.xExtent.xL - shift), height - dh - 5],
      [xt(data.xExtent.xU - shift), height - dh - 5],
      [xt(data.xExtent.xU - shift), height - dh - 10],
      [xt(data.xExtent.xU - shift), height - dh]
    ]);
    const mpyColor = (d) => {
      const { xL, xU } = d.xExtent;
      return activeExtent.xL === xL && activeExtent.xU === xU ? "purple" : "#DA70D6";
    };
    mpyb.enter().append("path").attr("class", "mpyb").attr("fill", "none").attr("stroke-width", 2).merge(mpyb).attr("stroke", (d) => mpyColor(d)).attr("id", (d) => `mpyb${mpyIdTag(d)}`).attr("d", (d) => mpyBar(d)).on("mouseover", (event, d) => {
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    mpyt1.enter().append("text").attr("class", "mpyt1").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle").merge(mpyt1).attr("fill", (d) => mpyColor(d)).attr("id", (d) => `mpyt1${mpyIdTag(d)}`).text((d) => `${calcMpyCenter(d.peaks, shift, d.mpyType).toFixed(3)}`).attr("transform", (d) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 12})`).on("mouseover", (event, d) => {
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    mpyt2.enter().append("text").attr("class", "mpyt2").attr("font-family", "Helvetica").style("font-size", "12px").style("text-anchor", "middle").merge(mpyt2).attr("fill", (d) => mpyColor(d)).attr("id", (d) => `mpyt2${mpyIdTag(d)}`).text((d) => `(${d.mpyType})`).attr("transform", (d) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 24})`).on("mouseover", (event, d) => {
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    const mpypH = height - dh;
    const mpypPath = (pk) => [
      { x: xt(pk.x - shift) - 0.5, y: mpypH - 5 },
      { x: xt(pk.x - shift) - 0.5, y: mpypH - 20 },
      { x: xt(pk.x - shift) + 0.5, y: mpypH - 20 },
      { x: xt(pk.x - shift) + 0.5, y: mpypH - 5 }
    ];
    const lineSymbol = d39.line().x((d) => d.x).y((d) => d.y);
    mpyp.enter().append("path").attr("class", "mpyp").attr("fill", "none").merge(mpyp).attr("stroke", (d) => mpyColor(d)).attr("d", (d) => lineSymbol(mpypPath(d))).attr("id", (d) => `mpyp${mpyIdTag(d)}`).on("mouseover", (event, d) => {
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", "blue");
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", "blue");
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", "blue");
    }).on("mouseout", (event, d) => {
      const dColor = mpyColor(d);
      d39.selectAll(`#mpyb${mpyIdTag(d)}`).attr("stroke", dColor);
      d39.selectAll(`#mpyt1${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyt2${mpyIdTag(d)}`).style("fill", dColor);
      d39.selectAll(`#mpyp${mpyIdTag(d)}`).attr("stroke", dColor);
    }).on("click", (event, d) => this.onClickTarget(event, d));
  }
  drawRef() {
    const { xt, yt } = TfRescale(this);
    const ccp = this.ref.selectAll("path").data(this.tSfPeaks || []);
    ccp.exit().attr("class", "exit").remove();
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -4, y: -20 },
      { x: 4, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const faktor2 = format_default.isIrLayout(this.layout) ? -1 : 1;
    const lineSymbol = d39.line().x((d) => d.x).y((d) => faktor2 * d.y)(linePath);
    ccp.enter().append("path").attr("d", lineSymbol).attr("class", "enter-ref").attr("fill", "green").attr("fill-opacity", 0.8).merge(ccp).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`);
  }
  reverseXAxis(layoutSt) {
    return !format_default.isNonReversedXLayout(layoutSt);
  }
  create({
    curveSt,
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    editPeakSt,
    layoutSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiSplitIntgSt,
    isUiVisualSplitIntgSt,
    isUiNoBrushSt,
    cyclicvoltaSt,
    shiftSt,
    integrationSt,
    mtplySt,
    uiSt,
    yInvertedSt = false
  }) {
    this.uiSt = uiSt;
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _566 => _566.zoom, 'optionalAccess', _567 => _567.graphIndex]);
    this.svg = d39.select(this.rootKlass).select(".d3Svg");
    MountMainFrame(this, "focus");
    MountClip(this);
    const { curveIdx, isShowAllCurve, isNormalized } = curveSt;
    const jcampIdx = curveIdx;
    this.isShowAllCurves = isShowAllCurve;
    this.isNormalized = !!isNormalized;
    this.root = d39.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, layoutSt, cyclicvoltaSt, shiftSt, jcampIdx);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();
    MountCompass(this);
    this.axis = MountAxis(this);
    this.path = MountPath(this, this.pathColor);
    [this.thresLineUp, this.thresLineDw] = MountThresLine(this, "green");
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    this.ref = MountRef(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawOtherLines(layoutSt);
      this.drawPeaks(editPeakSt);
      this.drawRef();
      this.drawPeckers();
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(editPeakSt);
  }
  update({
    entities,
    curveSt,
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    editPeakSt,
    layoutSt,
    sweepExtentSt,
    isUiSplitIntgSt,
    isUiVisualSplitIntgSt,
    isUiNoBrushSt,
    cyclicvoltaSt,
    shiftSt,
    integrationSt,
    mtplySt,
    uiSt,
    yInvertedSt = false
  }) {
    this.uiSt = uiSt;
    this.root = d39.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.graphIndex = _optionalChain([uiSt, 'optionalAccess', _568 => _568.zoom, 'optionalAccess', _569 => _569.graphIndex]);
    const { curveIdx, isShowAllCurve, isNormalized } = curveSt;
    const jcampIdx = curveIdx;
    this.isShowAllCurves = isShowAllCurve;
    this.isNormalized = !!isNormalized;
    this.entities = entities;
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, layoutSt, cyclicvoltaSt, shiftSt, jcampIdx);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate(editPeakSt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawOtherLines(layoutSt);
      this.drawPeaks(editPeakSt);
      this.drawRef();
      this.drawPeckers();
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
    }
    brush_default(this, false, isUiNoBrushSt, this.uiSt, this.graphIndex);
    this.resetShouldUpdate(editPeakSt);
  }
};
var multi_focus_default = MultiFocus;

// src/components/d3_multi/index.tsx

var W3 = Math.round(window.innerWidth * 0.9 * 9 / 12);
var H3 = Math.round(window.innerHeight * 0.9 * 0.85);
var hasActiveZoom = (sweepExtentSt) => {
  if (!sweepExtentSt) return false;
  return !!(sweepExtentSt.xExtent || sweepExtentSt.yExtent);
};
var canSkipReset = (sweepExtentSt, layoutSt, feature) => hasActiveZoom(sweepExtentSt) && layoutSt === _optionalChain([feature, 'optionalAccess', _570 => _570.operation, 'optionalAccess', _571 => _571.layout]);
var ViewerMulti = class extends _react2.default.Component {
  
  
  
  
  constructor(props) {
    super(props);
    const {
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = this.props;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.containerRef = _react2.default.createRef();
    this.focus = new multi_focus_default({
      W: W3,
      H: H3,
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    });
    this.normChange = this.normChange.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.syncFocusActions = this.syncFocusActions.bind(this);
    this.size = new container_size_default(
      () => this.containerRef.current,
      { width: W3, height: H3 },
      this.handleResize
    );
  }
  componentDidMount() {
    this.size.observe();
    this.mountChart(this.props, true);
  }
  componentDidUpdate(prevProps) {
    const {
      entities,
      curveSt,
      seed,
      peak,
      cLabel,
      xLabel,
      yLabel,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      isHidden,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      axesUnitsSt,
      uiSt,
      yInvertedSt
    } = this.props;
    this.syncFocusActions();
    this.normChange(prevProps);
    this.handleResize();
    const hasRelevantChange = prevProps.entities !== entities || prevProps.curveSt !== curveSt || prevProps.seed !== seed || prevProps.peak !== peak || prevProps.tTrEndPts !== tTrEndPts || prevProps.tSfPeaks !== tSfPeaks || prevProps.editPeakSt !== editPeakSt || prevProps.layoutSt !== layoutSt || prevProps.sweepExtentSt !== sweepExtentSt || prevProps.isUiNoBrushSt !== isUiNoBrushSt || prevProps.isHidden !== isHidden || prevProps.cyclicvoltaSt !== cyclicvoltaSt || prevProps.integrationSt !== integrationSt || prevProps.mtplySt !== mtplySt || prevProps.axesUnitsSt !== axesUnitsSt || prevProps.uiSt !== uiSt || prevProps.yInvertedSt !== yInvertedSt || prevProps.cLabel !== cLabel || prevProps.xLabel !== xLabel || prevProps.yLabel !== yLabel;
    if (!hasRelevantChange) return;
    const { xxLabel, yyLabel } = this.resolveAxisLabels(this.props);
    this.focus.update({
      entities,
      curveSt,
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      uiSt,
      yInvertedSt
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
    drawArrowOnCurve(this.rootKlass, isHidden || !format_default.isAIFLayout(layoutSt));
  }
  componentWillUnmount() {
    drawDestroy(this.rootKlass);
    this.size.disconnect();
  }
  handleResize() {
    if (this.size.hasChanged()) this.mountChart(this.props, false);
  }
  syncFocusActions() {
    if (!this.focus) return;
    const {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = this.props;
    Object.assign(this.focus, {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    });
  }
  resolveAxisLabels(props) {
    const {
      curveSt,
      xLabel,
      yLabel,
      axesUnitsSt,
      cyclicvoltaSt
    } = props;
    let xxLabel = xLabel;
    let yyLabel = yLabel;
    if (axesUnitsSt) {
      const { curveIdx } = curveSt;
      const { axes } = axesUnitsSt;
      const selectedAxes = axes[curveIdx] || { xUnit: "", yUnit: "" };
      const { xUnit, yUnit } = selectedAxes;
      xxLabel = xUnit === "" ? xLabel : xUnit;
      yyLabel = yUnit === "" ? yLabel : yUnit;
    }
    if (cyclicvoltaSt && cyclicvoltaSt.useCurrentDensity) {
      const areaUnit = cyclicvoltaSt.areaUnit || "cm\xB2";
      const baseUnit = /mA/i.test(String(yyLabel)) ? "mA" : "A";
      yyLabel = `Current density in ${baseUnit}/${areaUnit}`;
    }
    if (curveSt && curveSt.isNormalized && !format_default.isCyclicVoltaLayout(props.layoutSt) && (_nullishCoalesce(maxY(props.seed), () => ( 0))) > 0) {
      yyLabel = "Normalized intensity in %";
    }
    return { xxLabel, yyLabel };
  }
  normChange(prevProps) {
    const { feature, resetAllAct, entities } = this.props;
    const oldEntities = prevProps.entities;
    if (oldEntities !== entities) {
      resetAllAct(feature);
    }
  }
  createMultiFocus(size, props) {
    const {
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    } = props;
    return new multi_focus_default({
      W: size.width,
      H: size.height,
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct
    });
  }
  mountChart(props, shouldReset = false) {
    const {
      curveSt,
      seed,
      peak,
      cLabel,
      feature,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      isHidden,
      resetAllAct,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      uiSt,
      yInvertedSt
    } = props;
    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);
    if (shouldReset && !canSkipReset(sweepExtentSt, layoutSt, feature)) {
      resetAllAct(feature);
    }
    const { xxLabel, yyLabel } = this.resolveAxisLabels(props);
    this.focus = this.createMultiFocus(size, props);
    this.syncFocusActions();
    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      curveSt,
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      uiSt,
      yInvertedSt
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
    drawArrowOnCurve(this.rootKlass, isHidden || !format_default.isAIFLayout(layoutSt));
  }
  render() {
    const { layoutSt } = this.props;
    const isCyclicVolta = format_default.isCyclicVoltaLayout(layoutSt);
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        className: LIST_ROOT_SVG_GRAPH.LINE,
        ref: this.containerRef,
        style: isCyclicVolta ? { height: "100%" } : void 0
      }
    );
  }
};
var mapStateToProps32 = (state, props) => ({
  curveSt: state.curve,
  uiSt: state.ui,
  seed: Topic2Seed(state, props),
  peak: Feature2Peak(state, props),
  tTrEndPts: ToThresEndPts(state, props),
  tSfPeaks: ToShiftPeaks(state, props),
  editPeakSt: state.editPeak.present,
  layoutSt: state.layout,
  yInvertedSt: cfg_default.showInvertY(state.layout) && state.yInverted,
  sweepExtentSt: state.ui.sweepExtent,
  isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  isUiSplitIntgSt: cfg_default.showIntegSplitTools(state.layout) && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
  isUiVisualSplitIntgSt: cfg_default.showIntegSplitTools(state.layout) && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
  isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
  cyclicvoltaSt: state.cyclicvolta,
  shiftSt: state.shift,
  maxminPeakSt: Feature2MaxMinPeak(state, props),
  integrationSt: state.integration.present,
  mtplySt: state.multiplicity.present,
  axesUnitsSt: state.axesUnits
});
var mapDispatchToProps29 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  resetAllAct: resetAll5,
  clickUiTargetAct: clickUiTarget2,
  selectUiSweepAct: selectUiSweep2,
  scrollUiWheelAct: scrollUiWheel2,
  splitIntegrationAct: splitIntegration,
  addVisualSplitLineAct: addVisualSplitLine2,
  removeVisualSplitLineAct: removeVisualSplitLine2,
  addNewCylicVoltaPairPeakAct: addNewCylicVoltaPairPeak,
  addCylicVoltaMaxPeakAct: addCylicVoltaMaxPeak,
  addCylicVoltaMinPeakAct: addCylicVoltaMinPeak
}, dispatch);
var d3_multi_default = _reactredux.connect.call(void 0, mapStateToProps32, mapDispatchToProps29)(ViewerMulti);

// src/components/forecast/nmr_viewer.tsx










// src/components/forecast/comps.tsx


var _CheckCircleOutline = require('@mui/icons-material/CheckCircleOutline'); var _CheckCircleOutline2 = _interopRequireDefault(_CheckCircleOutline);
var _ErrorOutline = require('@mui/icons-material/ErrorOutline'); var _ErrorOutline2 = _interopRequireDefault(_ErrorOutline);

var _HelpOutline = require('@mui/icons-material/HelpOutline'); var _HelpOutline2 = _interopRequireDefault(_HelpOutline);







var _CloudOff = require('@mui/icons-material/CloudOff'); var _CloudOff2 = _interopRequireDefault(_CloudOff);

// src/components/forecast/section_loading.tsx

var _CircularProgress = require('@mui/material/CircularProgress'); var _CircularProgress2 = _interopRequireDefault(_CircularProgress);


var styleLoading = {
  alignItems: "center",
  display: "flex",
  height: "100%",
  justifyContent: "center"
};
var SectionLoading = (_class = class extends _react2.default.Component {
  __init() {this.timeoutId = null}
  constructor(props) {
    super(props);_class.prototype.__init.call(this);;
    this.state = {
      loading: true
    };
  }
  componentDidMount() {
    this.timeoutId = setTimeout(() => this.setState({ loading: false }), 5e3);
  }
  componentWillUnmount() {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
  renderLoading() {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { style: styleLoading, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CircularProgress2.default, { style: { color: "blue", fontSize: 50 } }) });
  }
  renderNotFound() {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { style: styleLoading, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ErrorOutline2.default, { style: { color: "#ffc107", fontSize: 50, margin: 20 } }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h3", { children: "Structure Not Found" })
    ] });
  }
  render() {
    const { loading } = this.state;
    return loading ? this.renderLoading() : this.renderNotFound();
  }
}, _class);
var section_loading_default = SectionLoading;

// src/components/forecast/comps.tsx

var titleStyle = {
  backgroundColor: "#f5f5f5",
  border: "2px solid #e3e3e3",
  borderRadius: "10px",
  lineHeight: "200px",
  marginBottom: 10,
  marginTop: 10,
  marginLeft: 40,
  textAlign: "center",
  width: "70%"
};
var txtStyle = {
  lineHeight: "20px"
};
var TxtLabel = (classes, label, extClsName = "txt-label") => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  "span",
  {
    className: _classnames2.default.call(void 0, classes.txtLabel, extClsName),
    children: label
  }
);
var StatusIcon = (status) => {
  switch (status) {
    case "accept":
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Tooltip,
        {
          title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Accept" }),
          placement: "left",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CheckCircleOutline2.default, { style: { color: "#4caf50" } })
        }
      );
    case "warning":
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Tooltip,
        {
          title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Warning" }),
          placement: "left",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ErrorOutline2.default, { style: { color: "#ffc107" } })
        }
      );
    case "reject":
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Tooltip,
        {
          title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Reject" }),
          placement: "left",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { style: { color: "#e91e63" } })
        }
      );
    case "missing":
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Tooltip,
        {
          title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Missing" }),
          placement: "left",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HelpOutline2.default, { style: { color: "#5d4037" } })
        }
      );
    case "unknown":
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.Tooltip,
        {
          title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Not Support" }),
          placement: "left",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Help2.default, { style: { color: "#5d4037" } })
        }
      );
    default:
      return null;
  }
};
var ConfidenceLabel = (classes, confidence, extClsName = "txt-label") => {
  if (!confidence) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: " - - " });
  const confidenceDp = parseFloat(
    String(Math.round(confidence * 100) / 100)
  ).toFixed(2);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      className: _classnames2.default.call(void 0, classes.txtLabel, extClsName),
      children: `${confidenceDp} %`
    }
  );
};
var sectionInput = (classes, molecule, inputFuncCb) => {
  if (!inputFuncCb) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      className: _classnames2.default.call(void 0, classes.inputRoot),
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { container: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 6, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.TextField,
        {
          fullWidth: true,
          label: TxtLabel(classes, "Molfile", "txt-mol-label"),
          margin: "normal",
          multiline: true,
          onChange: inputFuncCb,
          rows: "2",
          variant: "outlined",
          value: molecule
        }
      ) }) })
    }
  );
};
var SectionRunning = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { style: titleStyle, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "h2", { style: txtStyle, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.CircularProgress, { style: { color: "blue", fontSize: 50 } }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "br", {}),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { children: "The server is making predictions..." })
] }) });
var SectionMissMatch = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { style: titleStyle, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "h2", { style: txtStyle, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ErrorOutline2.default, { style: { color: "red", fontSize: 50 } }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "txt-predict-fail", children: "Peak & Element count mismatch!" }),
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { className: "txt-predict-fail", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "1" }),
    "H multiplicity count should not be more than the proton group count. Multiplicity must be assigned manulally before predictions."
  ] }),
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { className: "txt-predict-fail", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "sup", { children: "13" }),
    "C peak count should not be more than the carbon count, and solvent peaks should be excluded."
  ] })
] }) });
var SectionNoService = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { style: titleStyle, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "h2", { style: txtStyle, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CloudOff2.default, { style: { color: "red", fontSize: 50 } }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { children: "Service is not available." }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { children: "Please try it again later." })
] }) });
var SectionUnknown = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { style: titleStyle, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "h2", { style: txtStyle, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HelpOutline2.default, { style: { color: "purple", fontSize: 50 } }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { children: "Unknown state." })
] }) });
var notToRenderAnalysis = (pds) => {
  if (!pds) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
  if (pds.running) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SectionRunning, {});
  if (!pds.outline || !pds.outline.code) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
  if (pds.outline.code >= 500) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SectionNoService, {});
  if (pds.outline.code === 400) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SectionMissMatch, {});
  if (pds.outline.code >= 300) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SectionUnknown, {});
  return false;
};
var sectionSvg = (classes, predictions) => {
  const renderMsg = notToRenderAnalysis(predictions);
  if (renderMsg) return null;
  if (!predictions || !predictions.output) return null;
  const { result } = predictions.output;
  const firstResult = result && result[0];
  const targetSvg = firstResult && firstResult.svgs && firstResult.svgs[0];
  if (!targetSvg) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, section_loading_default, {});
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _reactsvgfilezoompan2.default,
    {
      svg: targetSvg,
      duration: 300,
      resize: true
    }
  );
};

// src/components/forecast/nmr_comps.tsx














// src/actions/forecast.ts
var initForecastStatus = (payload) => ({
  type: FORECAST.INIT_STATUS,
  payload
});
var setIrStatus = (payload) => ({
  type: FORECAST.SET_IR_STATUS,
  payload
});
var setNmrStatus = (payload) => ({
  type: FORECAST.SET_NMR_STATUS,
  payload
});

// src/components/forecast/nmr_comps.tsx

var baseSelectNmrStatus = ({
  idx,
  atom,
  status = "",
  identity,
  curveIdx,
  setNmrStatusAct
}) => {
  const theStatus = ["accept", "reject"].includes(status) ? status : "";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.FormControl, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Select,
    {
      value: theStatus,
      onChange: (e) => {
        setNmrStatusAct({
          predictions: {
            idx,
            atom,
            identity,
            value: e.target.value
          },
          svgs: [],
          curveIdx
        });
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "accept", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CheckCircleOutline2.default, { style: { color: "#4caf50" } }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "reject", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { style: { color: "#e91e63" } }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {}) })
      ]
    }
  ) });
};
var bssMapStateToProps = (state) => ({
  curveIdx: state.curve.curveIdx
});
var bssMapDispatchToProps = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setNmrStatusAct: setNmrStatus
}, dispatch);
var SelectNmrStatus = _reactredux.connect.call(void 0, bssMapStateToProps, bssMapDispatchToProps)(baseSelectNmrStatus);
var numFormat = (input) => parseFloat(String(input)).toFixed(2);
var realFormat = (val, status) => {
  if (status === "missing") {
    return "- - -";
  }
  return numFormat(val);
};
var NmrTableHeader = (classes) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableHead, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { children: TxtLabel(classes, "Atom", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Prediction (ppm)", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Real (ppm)", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Diff (ppm)", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Machine", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Owner", "txt-prd-table-title") })
] }) });
var NmrTableBodyRow = (classes, row, idx) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { component: "th", scope: "row", children: TxtLabel(classes, row.atom, "txt-prd-table-content") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, numFormat(row.prediction), "txt-prd-table-content") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(
    classes,
    realFormat(row.real, row.status),
    "txt-prd-table-content"
  ) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(
    classes,
    realFormat(row.diff, row.status),
    "txt-prd-table-content"
  ) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: StatusIcon(row.status) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    SelectNmrStatus,
    {
      idx,
      atom: row.atom,
      status: row.statusOwner,
      identity: "Owner"
    }
  ) })
] }, `${idx}-${row.atom}`);
var SectionReference = (classes) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.reference), children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: "NMR prediction source: " }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "a",
    {
      href: "https://www.ncbi.nlm.nih.gov/pubmed/15464159",
      target: "_blank",
      rel: "noopener noreferrer",
      children: "nmrshiftdb"
    }
  )
] }) });

// src/components/forecast/nmr_viewer.tsx

var Styles2 = () => ({
  root: {
    overflowX: "hidden",
    overflowY: "auto"
  },
  container: {
    minHeight: "400px"
  },
  svgRoot: {
    margin: "10px 40px 0px 40px",
    height: "calc(70vh)",
    overflowY: "hidden"
  },
  tableRoot: {
    margin: "10px 40px 0px 40px",
    maxHeight: "calc(70vh)",
    overflowY: "scroll"
  },
  title: {
    textAlign: "left"
  },
  btn: {
    marginLeft: 40
  },
  reference: {
    borderTop: "1px solid #cfd8dc",
    margin: "10px 40px 0px 40px",
    padding: 5
  },
  inputRoot: {
    margin: "10px 40px 0px 40px"
  },
  txtLabel: {
    fontSize: "12px"
  },
  submit: {
    margin: "0 0 0 30px",
    width: 300
  }
});
var sectionTable = (classes, pds) => {
  const renderMsg = notToRenderAnalysis(pds);
  if (renderMsg) return renderMsg;
  const dict = _optionalChain([pds, 'optionalAccess', _572 => _572.output]) && pds.output.result && pds.output.result[0];
  if (!dict) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Paper, { className: classes.tableRoot, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Table, { className: classes.table, size: "small", children: [
    NmrTableHeader(classes),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: dict.shifts.sort((a, b) => a.atom - b.atom).map((row, idx) => NmrTableBodyRow(classes, row, idx)) })
  ] }) });
};
var NmrViewer = ({
  classes,
  molecule,
  inputCb = false,
  forecastSt,
  curveIdx
}) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.root, "card-forecast-viewer"), children: [
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Grid, { className: _classnames2.default.call(void 0, classes.container), container: true, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 4, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Paper, { className: classes.svgRoot, children: sectionSvg(classes, curvePredictions(forecastSt, curveIdx)) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 8, children: sectionTable(classes, curvePredictions(forecastSt, curveIdx)) })
  ] }),
  sectionInput(classes, molecule, inputCb),
  SectionReference(classes)
] });
var mapStateToProps33 = (state) => ({
  forecastSt: state.forecast,
  curveIdx: state.curve.curveIdx
});
var mapDispatchToProps30 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
var nmr_viewer_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps33, mapDispatchToProps30),
  with_styles_default(Styles2)
)(NmrViewer);

// src/components/forecast/ir_viewer.tsx










// src/components/forecast/ir_comps.tsx














var baseSelectIrStatus = ({
  sma,
  status = "",
  identity,
  curveIdx,
  setIrStatusAct
}) => {
  const theStatus = ["accept", "reject"].includes(status) ? status : "";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.FormControl, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.Select,
    {
      value: theStatus,
      onChange: (e) => {
        setIrStatusAct({
          predictions: {
            sma,
            identity,
            value: e.target.value
          },
          svgs: [],
          curveIdx
        });
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "accept", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _CheckCircleOutline2.default, { style: { color: "#4caf50" } }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "reject", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _HighlightOff2.default, { style: { color: "#e91e63" } }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: "", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {}) })
      ]
    }
  ) });
};
var bssMapStateToProps2 = (state) => ({
  curveIdx: state.curve.curveIdx
});
var bssMapDispatchToProps2 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setIrStatusAct: setIrStatus
}, dispatch);
var SelectIrStatus = _reactredux.connect.call(void 0, 
  bssMapStateToProps2,
  bssMapDispatchToProps2
)(baseSelectIrStatus);
var IrTableHeader = (classes) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableHead, { children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, {}),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "left", children: TxtLabel(classes, "FG SMARTS", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Machine Confidence", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Machine", "txt-prd-table-title") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: TxtLabel(classes, "Owner", "txt-prd-table-title") })
] }) });
var colorStyles = [
  { backgroundColor: "#FFFF00" },
  { backgroundColor: "#87CEFA" },
  { backgroundColor: "#FFB6C1" },
  { backgroundColor: "#00FF00" },
  { backgroundColor: "#E6E6FA" },
  { backgroundColor: "#FFD700" },
  { backgroundColor: "#F0FFFF" },
  { backgroundColor: "#F5F5DC" }
];
var colorLabel = (classes, idx, extClsName = "txt-label") => {
  const style = {
    ...colorStyles[idx % 8],
    width: 20,
    borderRadius: 20,
    textAlign: "center"
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      style,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "span",
        {
          className: _classnames2.default.call(void 0, classes.txtLabel, extClsName),
          children: idx + 1
        }
      )
    }
  );
};
var IrTableBodyRow = (classes, idx, fg) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.TableRow, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { component: "th", scope: "row", children: colorLabel(classes, idx) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "left", children: TxtLabel(classes, fg.sma, "txt-prd-table-content") }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: ConfidenceLabel(
    classes,
    fg.confidence,
    "txt-prd-table-content"
  ) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: StatusIcon(fg.status) }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableCell, { align: "right", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    SelectIrStatus,
    {
      sma: fg.sma,
      status: fg.statusOwner,
      identity: "Owner"
    }
  ) })
] }, `${idx}-${fg.name}`);

// src/components/forecast/ir_viewer.tsx

var Styles3 = () => ({
  root: {
    overflowX: "hidden",
    overflowY: "auto"
  },
  container: {
    minHeight: "400px"
  },
  svgRoot: {
    margin: "10px 40px 0px 40px",
    height: "calc(70vh)",
    overflowY: "hidden"
  },
  tableRoot: {
    margin: "10px 40px 0px 40px",
    maxHeight: "calc(70vh)",
    overflowY: "scroll"
  },
  title: {
    textAlign: "left"
  },
  btn: {
    marginLeft: 40
  },
  reference: {
    borderTop: "1px solid #cfd8dc",
    margin: "10px 40px 0px 40px",
    padding: 5
  },
  inputRoot: {
    margin: "10px 40px 0px 40px"
  },
  txtLabel: {
    fontSize: "12px"
  },
  submit: {
    margin: "0 0 0 30px",
    width: 300
  }
});
var sectionTable2 = (classes, pds) => {
  const renderMsg = notToRenderAnalysis(pds);
  if (renderMsg) return renderMsg;
  if (!pds || !pds.output || !pds.output.result || !pds.output.result[0]) return null;
  const { fgs } = pds.output.result[0];
  if (!fgs) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Paper, { className: classes.tableRoot, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Table, { className: classes.table, size: "small", children: [
    IrTableHeader(classes),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.TableBody, { children: fgs.sort((a, b) => (_nullishCoalesce(b.confidence, () => ( 0))) - (_nullishCoalesce(a.confidence, () => ( 0)))).map((fg, idx) => IrTableBodyRow(classes, idx, fg)) })
  ] }) });
};
var IrViewer = ({
  classes,
  molecule,
  inputCb = false,
  forecastSt,
  curveIdx
}) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _classnames2.default.call(void 0, classes.root, "card-forecast-viewer"), children: [
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Grid, { className: _classnames2.default.call(void 0, classes.container), container: true, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 4, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Paper, { className: classes.svgRoot, children: sectionSvg(classes, curvePredictions(forecastSt, curveIdx)) }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 8, children: sectionTable2(classes, curvePredictions(forecastSt, curveIdx)) })
  ] }),
  sectionInput(classes, molecule, inputCb)
] });
var mapStateToProps34 = (state) => ({
  forecastSt: state.forecast,
  curveIdx: state.curve.curveIdx
});
var mapDispatchToProps31 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
var ir_viewer_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps34, mapDispatchToProps31),
  with_styles_default(Styles3)
)(IrViewer);

// src/components/forecast_viewer.tsx

var forecastSignature = (forecast) => {
  if (!forecast || typeof forecast !== "object") return "none";
  const { predictions, molecule } = forecast;
  try {
    return JSON.stringify({ predictions, molecule });
  } catch (e7) {
    return null;
  }
};
var styles29 = () => ({
  root: {
    flexGrow: 1
  },
  appBar: {
    backgroundColor: "#fff",
    boxShadow: "none"
  },
  tabLabel: {
    fontSize: "14px"
  }
});
var ForecastViewer = class extends _react2.default.Component {
  
  constructor(props) {
    super(props);
    this.initForecastReducer = this.initForecastReducer.bind(this);
  }
  componentDidMount() {
    this.initForecastReducer();
  }
  componentDidUpdate(prevProps) {
    const { forecast } = this.props;
    const prevSig = forecastSignature(prevProps.forecast);
    const nextSig = forecastSignature(forecast);
    if (prevSig === null || nextSig === null || prevSig !== nextSig) {
      this.initForecastReducer();
    }
  }
  initForecastReducer() {
    const { forecast, initForecastStatusAct, setUiViewerTypeAct } = this.props;
    initForecastStatusAct(forecast);
    if (forecast && forecast.predictions) {
      const { running, refreshed } = forecast.predictions;
      if (running || refreshed) setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.ANALYSIS);
    }
  }
  render() {
    const {
      classes = {},
      topic,
      feature,
      cLabel,
      xLabel,
      yLabel,
      forecast,
      isNmr,
      isIr,
      uiSt,
      isXRD,
      wavelength,
      curveSt,
      jcampSt,
      entities
    } = this.props;
    const { viewer } = uiSt;
    const {
      inputCb,
      molecule
    } = forecast;
    const isHidden = viewer !== LIST_UI_VIEWER_TYPE.SPECTRUM;
    let chart;
    if (entities) {
      chart = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        d3_multi_default,
        {
          entities,
          topic,
          xLabel,
          yLabel,
          feature,
          isHidden
        }
      );
    } else {
      const { curveIdx } = curveSt;
      const { jcamps } = jcampSt;
      const comparisons = jcamps[curveIdx] && jcamps[curveIdx].others;
      chart = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        d3_line_default,
        {
          topic,
          feature,
          cLabel,
          xLabel: isXRD && wavelength ? `${xLabel}, WL=${wavelength.value} ${wavelength.unit}` : xLabel,
          yLabel,
          comparisons,
          isHidden
        }
      );
    }
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.root, children: [
      chart,
      viewer === LIST_UI_VIEWER_TYPE.ANALYSIS && isNmr && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        nmr_viewer_default,
        {
          molecule,
          inputCb
        }
      ),
      viewer === LIST_UI_VIEWER_TYPE.ANALYSIS && isIr && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        ir_viewer_default,
        {
          molecule,
          inputCb
        }
      )
    ] });
  }
};
ForecastViewer.defaultProps = {
  entities: null
};
var mapStateToProps35 = (state) => ({
  uiSt: state.ui,
  jcampSt: state.jcamp,
  wavelength: state.wavelength,
  curveSt: state.curve
});
var mapDispatchToProps32 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  initForecastStatusAct: initForecastStatus,
  setUiViewerTypeAct: setUiViewerType
}, dispatch);
var forecast_viewer_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps35, mapDispatchToProps32),
  with_styles_default(styles29)
)(ForecastViewer);

// src/layer_content.tsx

var extractLayout = (forecast, layoutSt) => {
  const safeForecast = forecast && typeof forecast === "object" ? forecast : {};
  const isEmpty = Object.keys(safeForecast).length === 0 && safeForecast.constructor === Object;
  const isNmr = format_default.isNmrLayout(layoutSt);
  const isMs = format_default.isMsLayout(layoutSt);
  const isLCMs = format_default.isLCMsLayout(layoutSt);
  const isIr = format_default.isIrLayout(layoutSt);
  const isUvvis = format_default.isUvVisLayout(layoutSt) || format_default.isHplcUvVisLayout(layoutSt);
  const isXRD = format_default.isXRDLayout(layoutSt);
  const showForecast = !isEmpty && (isNmr || isIr || isUvvis || isXRD);
  return {
    showForecast,
    isNmr,
    isIr,
    isMs,
    isUvvis,
    isXRD,
    isLCMs
  };
};
var Content = ({
  topic,
  feature,
  cLabel,
  xLabel,
  yLabel,
  forecast,
  operations,
  layoutSt
}) => {
  const {
    showForecast,
    isNmr,
    isIr,
    isMs,
    isUvvis,
    isXRD,
    isLCMs
  } = extractLayout(forecast, layoutSt);
  if (showForecast) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      forecast_viewer_default,
      {
        topic,
        cLabel,
        xLabel,
        yLabel,
        feature,
        forecast,
        isNmr,
        isIr,
        isUvvis,
        isXRD,
        operations
      }
    );
  }
  if (isMs) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      d3_rect_default,
      {
        topic,
        cLabel,
        xLabel,
        yLabel,
        feature,
        isHidden: false
      }
    );
  }
  if (isLCMs) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      d3_rect_default,
      {
        topic,
        cLabel,
        xLabel,
        yLabel,
        feature,
        isHidden: false
      }
    );
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    d3_line_default,
    {
      topic,
      cLabel,
      xLabel,
      yLabel,
      feature,
      isHidden: false
    }
  );
};
var mapStateToProps36 = (state) => ({
  layoutSt: state.layout
});
var mapDispatchToProps33 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
var layer_content_default = _reactredux.connect.call(void 0, mapStateToProps36, mapDispatchToProps33)(Content);

// src/helpers/entity_signature.ts
var dataBlockDigest = (data0) => {
  if (!data0) return "none";
  const xs = Array.isArray(data0.x) ? data0.x : [];
  const ys = Array.isArray(data0.y) ? data0.y : [];
  return `${xs.length}:${xs[0]}:${xs[xs.length - 1]}:${ys.length}:${ys[0]}:${ys[ys.length - 1]}`;
};
var entitySignature = (e) => {
  if (!e) return "none";
  const id = _nullishCoalesce(_nullishCoalesce(e.idDt, () => ( e.id)), () => ( e.datasetId));
  const spectraDigest = Array.isArray(e.spectra) ? e.spectra.map((s) => dataBlockDigest(_optionalChain([s, 'optionalAccess', _573 => _573.data, 'optionalAccess', _574 => _574[0]]))).join(";") : "none";
  const features = e.features && typeof e.features === "object" && !Array.isArray(e.features) ? e.features : {};
  const autoDigest = dataBlockDigest(_optionalChain([features, 'access', _575 => _575.autoPeak, 'optionalAccess', _576 => _576.data, 'optionalAccess', _577 => _577[0]]));
  const editDigest = dataBlockDigest(_optionalChain([features, 'access', _578 => _578.editPeak, 'optionalAccess', _579 => _579.data, 'optionalAccess', _580 => _580[0]]));
  const simPeaks = _optionalChain([features, 'access', _581 => _581.simulation, 'optionalAccess', _582 => _582.nmrSimPeaks]);
  const simDigest = Array.isArray(simPeaks) ? `${simPeaks.length}:${simPeaks.join(",")}` : "none";
  return `${e.layout || ""}|${e.title || ""}|id:${_nullishCoalesce(id, () => ( ""))}|sp:${spectraDigest}|auto:${autoDigest}|edit:${editDigest}|sim:${simDigest}`;
};
var multiEntitiesSignature = (entities) => {
  if (!Array.isArray(entities)) return "none";
  return `len:${entities.length}|${entities.map((e) => entitySignature(e)).join("||")}`;
};

// src/layer_prism.tsx

var ConnectedPanelViewer = panel_default;
var styles30 = () => ({});
var getThresholdState = (state) => {
  const curveIdx = _optionalChain([state, 'optionalAccess', _583 => _583.curve, 'optionalAccess', _584 => _584.curveIdx]);
  const thresholdList = _optionalChain([state, 'optionalAccess', _585 => _585.threshold, 'optionalAccess', _586 => _586.list]);
  if (!Array.isArray(thresholdList)) return {};
  if (!Number.isInteger(curveIdx)) return thresholdList[0] || {};
  return thresholdList[curveIdx] || thresholdList[0] || {};
};
var useExtractedParams = (entity, thresSt, scanSt) => {
  const signature = `${entitySignature(entity)}|${JSON.stringify(thresSt)}|${JSON.stringify(scanSt)}`;
  const cacheRef = _react.useRef.call(void 0, null);
  if (!cacheRef.current || cacheRef.current.signature !== signature) {
    cacheRef.current = { signature, result: extractParams(entity, thresSt, scanSt) };
  }
  return cacheRef.current.result;
};
var LayerPrism = ({
  entity,
  cLabel,
  xLabel,
  yLabel,
  forecast,
  operations,
  descriptions,
  molSvg,
  editorOnly,
  exactMass,
  thresSt,
  scanSt,
  uiSt,
  curveSt,
  integrationSt,
  canChangeDescription,
  onDescriptionChanged,
  entityFileNames,
  userManualLink
}) => {
  const {
    topic,
    feature,
    hasEdit,
    integration: initialIntegration,
    features
  } = useExtractedParams(entity, thresSt, scanSt);
  if (!topic) return null;
  const curveIdx = curveSt && Number.isFinite(curveSt.curveIdx) ? curveSt.curveIdx : 0;
  const liveIntegrations = integrationSt && Array.isArray(integrationSt.integrations) ? integrationSt.integrations : null;
  const liveIntegration = liveIntegrations ? liveIntegrations[curveIdx] : null;
  const integration = liveIntegration || initialIntegration;
  const { viewer } = uiSt;
  if (viewer === LIST_UI_VIEWER_TYPE.ANALYSIS) {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        cmd_bar_default,
        {
          feature,
          hasEdit,
          forecast,
          operations,
          editorOnly
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_HOST_HOOK_CLASS.EDITOR_ROOT, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Grid2.default, { container: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Grid2.default, { item: true, xs: 12, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        layer_content_default,
        {
          topic,
          feature,
          features: features || [],
          cLabel,
          xLabel,
          yLabel,
          forecast,
          operations
        }
      ) }) }) })
    ] });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      cmd_bar_default,
      {
        feature,
        hasEdit,
        forecast,
        operations,
        editorOnly
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_HOST_HOOK_CLASS.EDITOR_ROOT, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _Grid2.default, { container: true, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Grid2.default, { item: true, xs: 9, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        layer_content_default,
        {
          topic,
          feature,
          features: features || [],
          cLabel,
          xLabel,
          yLabel,
          forecast,
          operations
        }
      ) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Grid2.default, { item: true, xs: 3, ...{ align: "center" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        ConnectedPanelViewer,
        {
          feature,
          integration,
          editorOnly,
          molSvg,
          exactMass,
          entityFileNames,
          userManualLink,
          descriptions,
          canChangeDescription,
          onDescriptionChanged
        }
      ) })
    ] }) })
  ] });
};
var mapStateToProps37 = (state) => ({
  scanSt: state.scan,
  thresSt: getThresholdState(state),
  uiSt: state.ui,
  curveSt: state.curve,
  integrationSt: state.integration.present
});
var mapDispatchToProps34 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
var layer_prism_default = _reactredux.connect.call(void 0, mapStateToProps37, mapDispatchToProps34)(with_styles_default(styles30)(LayerPrism));

// src/features/lc-ms/entities/timeAxis.ts
var SECONDS_PER_MINUTE = 60;
var MIN_SECONDS_RATIO = 30;
var MAX_SECONDS_RATIO = 120;
var finite = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};
var maxTimeOf = (entity) => {
  const blocks = [].concat(Array.isArray(_optionalChain([entity, 'optionalAccess', _587 => _587.features])) ? entity.features : []).concat(Array.isArray(_optionalChain([entity, 'optionalAccess', _588 => _588.spectra])) ? entity.spectra : []);
  let max7 = null;
  blocks.forEach((block) => {
    const xs = _optionalChain([block, 'optionalAccess', _589 => _589.data, 'optionalAccess', _590 => _590[0], 'optionalAccess', _591 => _591.x]);
    if (!Array.isArray(xs)) return;
    xs.forEach((value) => {
      const num = finite(value);
      if (num !== null && (max7 === null || num > max7)) max7 = num;
    });
  });
  return max7;
};
var scaleBlock = (block, factor) => {
  if (!block) return block;
  const scale = (value) => {
    const num = finite(value);
    return num === null ? value : num * factor;
  };
  const next = { ...block };
  if (Array.isArray(block.data)) {
    next.data = block.data.map((d) => Array.isArray(_optionalChain([d, 'optionalAccess', _592 => _592.x])) ? { ...d, x: d.x.map(scale) } : d);
  }
  if (Array.isArray(block.peaks)) {
    next.peaks = block.peaks.map((p) => ({ ...p, x: scale(p.x) }));
  }
  if (Array.isArray(block.integrations)) {
    next.integrations = block.integrations.map((integ) => ({
      ...integ,
      xL: scale(integ.xL),
      xU: scale(integ.xU),
      xExtent: integ.xExtent ? { ...integ.xExtent, xL: scale(integ.xExtent.xL), xU: scale(integ.xExtent.xU) } : integ.xExtent
    }));
  }
  if (block.maxX !== void 0) next.maxX = scale(block.maxX);
  if (block.minX !== void 0) next.minX = scale(block.minX);
  if (typeof block.xUnit === "string" && /SECOND|MINUTE|TIME/i.test(block.xUnit)) {
    next.xUnit = "MINUTES";
  }
  return next;
};
var scaleEntityTime = (entity, factor) => {
  const next = { ...entity };
  if (Array.isArray(entity.features)) {
    next.features = entity.features.map((f) => scaleBlock(f, factor));
  }
  if (Array.isArray(entity.spectra)) {
    next.spectra = entity.spectra.map((s) => scaleBlock(s, factor));
  }
  return next;
};
var reconcileLcMsTimeAxes = (entities = []) => {
  if (!Array.isArray(entities) || entities.length < 2) return entities;
  const kinds = entities.map((e) => getLcMsInfo(e).kind);
  const ticMax = entities.filter((_, i) => kinds[i] === "tic").map(maxTimeOf).filter((v) => v !== null && v > 0).reduce((acc, v) => acc === null || v > acc ? v : acc, null);
  if (ticMax === null) return entities;
  let changed = false;
  const next = entities.map((entity, i) => {
    if (kinds[i] !== "uvvis") return entity;
    const uvvisMax = maxTimeOf(entity);
    if (uvvisMax === null || uvvisMax <= 0) return entity;
    const ratio = uvvisMax / ticMax;
    if (ratio < MIN_SECONDS_RATIO || ratio > MAX_SECONDS_RATIO) return entity;
    changed = true;
    return scaleEntityTime(entity, 1 / SECONDS_PER_MINUTE);
  });
  return changed ? next : entities;
};

// src/components/multi_jcamps_viewer.tsx






var styles31 = () => ({
  root: {
    flexGrow: 1
  },
  appBar: {
    backgroundColor: "#fff",
    boxShadow: "none"
  },
  tabLabel: {
    fontSize: "14px"
  },
  cvEditor: {
    // 230, not 220: `commonStyle.card` reserves 10px above the toolbar for the
    // outlined selects' floating labels, and this constant is the budget left
    // over after it. Keep the two in step.
    height: "calc(90vh - 230px)",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    overflow: "hidden"
  },
  cvTopRow: {
    flex: "1 1 auto",
    minHeight: 0,
    overflow: "hidden"
  },
  cvViewerCol: {
    height: "100%",
    minHeight: 0,
    display: "flex",
    flexDirection: "column"
  },
  cvViewerWrap: {
    flex: "1 1 auto",
    minHeight: 0
  },
  // Natural height only: the chart above sizes itself to cvViewerWrap, so any share of the
  // column this panel grows into is height the chart never gets back - see ContainerSize.
  cvPanelBelow: {
    flex: "0 0 auto",
    marginTop: 16,
    width: "100%"
  }
});
var seperatingSubLayout = (entities, featureCondition, layoutSt) => {
  if (!format_default.isSECLayout(layoutSt) && !format_default.isGCLayout(layoutSt)) {
    return null;
  }
  const storedDict = {};
  entities.forEach((entity) => {
    const { feature } = entity;
    const keyValue = feature[featureCondition];
    if (keyValue in storedDict) {
      storedDict[keyValue].push(entity);
    } else {
      storedDict[keyValue] = [entity];
    }
  });
  return Object.assign({}, storedDict);
};
var TypedPanelViewer = panel_default;
var MultiJcampsViewer = class extends _react2.default.Component {
  // eslint-disable-line
  
  render() {
    const {
      classes = {},
      curveSt,
      operations,
      entityFileNames,
      entities,
      userManualLink,
      molSvg = "",
      exactMass,
      layoutSt,
      integrationSt,
      descriptions = [],
      canChangeDescription = false,
      onDescriptionChanged,
      forecast,
      editorOnly = false
    } = this.props;
    if (!entities || entities.length === 0) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
    const separateCondition = format_default.isGCLayout(layoutSt) ? "yUnit" : "xUnit";
    const seperatedSubLayouts = seperatingSubLayout(entities, separateCondition, layoutSt);
    const { curveIdx } = curveSt;
    const entity = entities[curveIdx];
    const { feature, topic } = entity;
    const { integrations } = integrationSt;
    const currentIntegration = integrations[curveIdx];
    const hasEdit = !!_optionalChain([feature, 'optionalAccess', _593 => _593.data, 'optionalAccess', _594 => _594[0], 'optionalAccess', _595 => _595.x, 'optionalAccess', _596 => _596.length]);
    const xLabel = _optionalChain([feature, 'optionalAccess', _597 => _597.xUnit]) || "";
    const yLabel = _optionalChain([feature, 'optionalAccess', _598 => _598.yUnit]) || "";
    const isCyclicVolta = format_default.isCyclicVoltaLayout(layoutSt);
    const isNmr = format_default.isNmrLayout(layoutSt);
    const isIr = format_default.isIrLayout(layoutSt);
    const showForecast = !!forecast && Object.keys(forecast).length > 0 && (isNmr || isIr);
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.root, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        cmd_bar_default,
        {
          feature,
          hasEdit,
          forecast: forecast || {},
          operations,
          editorOnly,
          hideThreshold: !format_default.isNmrLayout(layoutSt),
          showNormalize: !isCyclicVolta && entities.length > 1
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          className: _classnames2.default.call(void 0, 
            LIST_HOST_HOOK_CLASS.EDITOR_ROOT,
            isCyclicVolta && classes.cvEditor
          ),
          children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _Grid2.default, { container: true, className: isCyclicVolta ? classes.cvTopRow : void 0, children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _Grid2.default, { item: true, xs: 9, className: isCyclicVolta ? classes.cvViewerCol : void 0, children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: isCyclicVolta ? classes.cvViewerWrap : void 0, children: showForecast ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                forecast_viewer_default,
                {
                  entities,
                  topic,
                  cLabel: "",
                  xLabel,
                  yLabel,
                  feature,
                  forecast: forecast || {},
                  isNmr,
                  isIr,
                  isUvvis: false,
                  isXRD: false
                }
              ) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                d3_multi_default,
                {
                  entities,
                  topic,
                  xLabel,
                  yLabel,
                  feature
                }
              ) }),
              isCyclicVolta ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.cvPanelBelow, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                cyclic_voltamery_data_default,
                {
                  jcampIdx: curveIdx,
                  feature,
                  userManualLink: userManualLink ? userManualLink.cv : void 0
                }
              ) }) : null
            ] }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Grid2.default, { item: true, xs: 3, ...{ align: "center" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              TypedPanelViewer,
              {
                jcampIdx: curveIdx,
                entityFileNames,
                userManualLink,
                feature,
                molSvg,
                exactMass,
                subLayoutsInfo: seperatedSubLayouts,
                integration: currentIntegration,
                descriptions,
                editorOnly,
                canChangeDescription,
                onDescriptionChanged,
                hideCyclicVolta: isCyclicVolta
              }
            ) })
          ] })
        }
      )
    ] });
  }
};
MultiJcampsViewer.defaultProps = {
  multiEntities: [],
  entityFileNames: [],
  molSvg: "",
  cLabel: "",
  xLabel: "",
  yLabel: "",
  entities: [],
  forecast: {},
  editorOnly: false,
  descriptions: [],
  canChangeDescription: false
};
var mapStateToProps38 = (state) => ({
  curveSt: state.curve,
  cyclicVoltaSt: state.cyclicvolta,
  entities: state.curve.listCurves,
  layoutSt: state.layout,
  integrationSt: state.integration.present
});
var mapDispatchToProps35 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setAllCurvesAct: setAllCurves2,
  addNewCylicVoltaPairPeakAct: addNewCylicVoltaPairPeak,
  addCylicVoltaMaxPeakAct: addCylicVoltaMaxPeak,
  addCylicVoltaMinPeakAct: addCylicVoltaMinPeak,
  addCylicVoltaPeckerAct: addCylicVoltaPecker
}, dispatch);
var multi_jcamps_viewer_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps38, mapDispatchToProps35),
  with_styles_default(styles31)
)(MultiJcampsViewer);

// src/components/hplc_viewer.tsx







// src/components/d3_line_rect/index.tsx















var _Undo = require('@mui/icons-material/Undo'); var _Undo2 = _interopRequireDefault(_Undo);
var _Redo = require('@mui/icons-material/Redo'); var _Redo2 = _interopRequireDefault(_Redo);

// src/components/d3_line_rect/rect_focus.ts


// src/helpers/resolve_extent.ts

var resolveXExtent = (data, accessor) => {
  const [xL, xU] = d310.extent(data, accessor);
  return xL === void 0 || xU === void 0 ? { xL: 0, xU: 1 } : { xL, xU };
};
var resolveYExtent = (data, accessor, factor) => {
  const btm = d310.min(data, accessor);
  const top = d310.max(data, accessor);
  if (btm === void 0 || top === void 0) return { yL: 0, yU: 1 };
  const height = top - btm;
  return { yL: btm - factor * height, yU: top + factor * height };
};

// src/components/d3_line_rect/rect_focus.ts
var RectFocus2 = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      graphIndex,
      uiSt
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.RECT}`;
    this.brushClass = `.${LIST_BRUSH_SVG_GRAPH.RECT}`;
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.brush = d311.brush();
    this.brushX = d311.brushX();
    this.axis = null;
    this.thresLine = null;
    this.grid = null;
    this.ref = null;
    this.ccPattern = null;
    this.data = [];
    this.dataPks = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.bars = null;
    this.scales = InitScale(this, false);
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.layout = LIST_LAYOUT.MS;
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawBar = this.drawBar.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  setDataParams(data, peaks, tTrEndPts, tSfPeaks, layout = null) {
    this.data = [...data];
    this.dataPks = [...peaks];
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    if (layout) {
      this.layout = layout;
    }
    this.xOnlyBrush = this.layout === LIST_LAYOUT.LC_MS;
    const { xL, xU } = resolveXExtent(this.data, (d) => d.x);
    this.scales.x.domain([xL, xU]);
  }
  updatePathCall(xt, yt) {
    this.pathCall = d311.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    if (!xExtent || !yExtent) {
      const { xL: fitXL, xU: fitXU } = resolveXExtent(this.data, (d) => d.x);
      const padding = (fitXU - fitXL) * 5e-3;
      xExtent = { xL: Math.max(0, fitXL - padding), xU: fitXU + padding };
      const btm = 0;
      const rawTop = d311.max(this.data, (d) => d.y);
      const top = Number.isFinite(rawTop) ? rawTop : 1;
      const height = top - btm;
      yExtent = {
        yL: btm - this.factor * height,
        yU: top + this.factor * height
      };
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = { xExtent, yExtent };
  }
  posHeight(gnd, val) {
    const h = gnd - val;
    return h >= 0 ? h : 0;
  }
  barColor(y, yRef) {
    return y >= yRef ? "steelblue" : "#aaa";
  }
  drawBar() {
    if (!this.bars) {
      return;
    }
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    const tTrEndPts = this.tTrEndPts || [];
    const yRef = tTrEndPts.length ? tTrEndPts[0].y : -Infinity;
    const bars = this.bars.selectAll("rect").data(this.data);
    bars.exit().attr("class", "exit").remove();
    const gnd = yt(0);
    bars.enter().append("rect").attr("class", "enter-bar").attr("width", 1.5).merge(bars).attr("fill", (d) => this.barColor(d.y, yRef)).attr("height", (d) => this.posHeight(gnd, yt(d.y))).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d311.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d311.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "blue");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _599 => _599.tip, 'optionalAccess', _600 => _600.show, 'call', _601 => _601(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d311.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      d311.select(`#bpt${Math.round(1e3 * d.x)}`).style("fill", "red");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _602 => _602.tip, 'optionalAccess', _603 => _603.hide, 'call', _604 => _604(tipParams, event.target)]);
    });
  }
  drawThres() {
    if (this.thresLine && this.tTrEndPts && this.tTrEndPts.length > 0) {
      this.thresLine.attr("d", this.pathCall(this.tTrEndPts));
      this.thresLine.attr("visibility", "visible");
    } else if (this.thresLine) {
      this.thresLine.attr("visibility", "hidden");
    }
  }
  drawGrid() {
    if (!this.grid) return;
    this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
  }
  mergedPeaks(editPeakSt) {
    if (!editPeakSt) return this.dataPks;
    this.dataPks = PksEdit(this.dataPks, editPeakSt);
    return this.dataPks;
  }
  create({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    layoutSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt
  }) {
    this.svg = d311.select(this.brushClass);
    MountMainFrame(this, "focus");
    MountClip(this);
    this.root = d311.select(this.rootKlass).selectAll(".focus-main");
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, layoutSt);
    MountCompass(this);
    this.axis = MountAxis(this);
    [this.thresLine] = MountThresLine(this, "green");
    this.grid = MountGrid(this);
    this.ref = MountRef(this);
    this.bars = MountBars(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    MountGraphLabel(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    brush_default(this, Boolean(isUiAddIntgSt), isUiNoBrushSt, this.brushClass);
  }
  update({
    filterSeed,
    filterPeak,
    tTrEndPts,
    tSfPeaks,
    layoutSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt,
    uiSt
  }) {
    this.root = d311.select(this.rootKlass).selectAll(".focus-main");
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, layoutSt);
    this.uiSt = uiSt;
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    brush_default(this, Boolean(isUiAddIntgSt), isUiNoBrushSt, this.brushClass);
  }
};
var rect_focus_default2 = RectFocus2;

// src/components/d3_line_rect/multi_focus.ts

var pickTicIndex = (ticEntities, curveIdx, polarity) => {
  if (!Array.isArray(ticEntities) || ticEntities.length === 0) return 0;
  if (polarity) {
    const idxByPolarity = ticEntities.findIndex((ent) => getLcMsInfo(ent).polarity === polarity);
    if (idxByPolarity >= 0) return idxByPolarity;
  }
  if (Number.isInteger(curveIdx) && curveIdx >= 0 && curveIdx < ticEntities.length) {
    return curveIdx;
  }
  return 0;
};
var MultiFocus2 = (_class2 = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {;_class2.prototype.__init2.call(this);_class2.prototype.__init3.call(this);_class2.prototype.__init4.call(this);
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      ticEntities,
      graphIndex,
      uiSt
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.ticEntities = ticEntities;
    this.jcampIdx = 0;
    this.isShowAllCurves = false;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.MULTI}`;
    this.brushClass = `.${LIST_BRUSH_SVG_GRAPH.MULTI}`;
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.brush = d312.brush();
    this.brushX = d312.brushX();
    this.axis = null;
    this.path = null;
    this.grid = null;
    this.tags = null;
    this.data = [];
    this.otherLineData = [];
    this.pathColor = "steelblue";
    this.tTrEndPts = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = LIST_LAYOUT.LC_MS;
    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawOtherLines = this.drawOtherLines.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.drawPageMarker = this.drawPageMarker.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
  }
  __init2() {this.colorForPolarity = (polarity) => {
    if (polarity === "negative") return "#2980b9";
    if (polarity === "neutral") return "#2980b9";
    return "#d35400";
  }}
  __init3() {this.getTicLegendEntries = (ticEntities, hplcMsSt) => {
    const available = _optionalChain([hplcMsSt, 'optionalAccess', _609 => _609.tic, 'optionalAccess', _610 => _610.available]);
    const selected = _optionalChain([hplcMsSt, 'optionalAccess', _611 => _611.tic, 'optionalAccess', _612 => _612.polarity]);
    const baseEntries = [
      { key: "positive", label: LIST_TIC_POLARITY_LABEL.positive },
      { key: "negative", label: LIST_TIC_POLARITY_LABEL.negative },
      { key: "neutral", label: LIST_TIC_POLARITY_LABEL.neutral }
    ];
    let entries = [];
    if (available && typeof available === "object") {
      const filtered = baseEntries.filter((entry) => available[entry.key]);
      if (filtered.length > 0) entries = filtered;
    }
    if (entries.length === 0 && Array.isArray(ticEntities)) {
      const found = /* @__PURE__ */ new Set();
      ticEntities.forEach((entry) => {
        const { polarity } = getLcMsInfo(entry);
        if (polarity) found.add(polarity);
      });
      if (found.size > 0) {
        entries = baseEntries.filter((entry) => found.has(entry.key));
      }
    }
    if (entries.length === 0) entries = baseEntries;
    return entries.map((entry) => ({
      ...entry,
      color: this.colorForPolarity(entry.key),
      selected: entry.key === selected
    }));
  }}
  __init4() {this.drawTicLegend = (ticEntities, hplcMsSt) => {
    if (!this.root) return;
    this.root.selectAll(".tic-legend").remove();
    const entries = this.getTicLegendEntries(ticEntities, hplcMsSt);
    if (entries.length <= 1) return;
    const lineLength = 14;
    const lineGap = 6;
    const legendX = this.w - 8 - lineLength;
    const legendY = 10;
    const rowHeight = 14;
    const legend = this.root.append("g").attr("class", "tic-legend");
    entries.forEach((entry, idx) => {
      const row = legend.append("g").attr("transform", `translate(${legendX}, ${legendY + idx * rowHeight})`);
      const opacity = entry.selected ? 1 : 0.35;
      row.append("line").attr("x1", 0).attr("x2", lineLength).attr("y1", 0).attr("y2", 0).attr("stroke", entry.color).attr("stroke-width", entry.selected ? 2 : 1).attr("stroke-opacity", opacity).attr("stroke-linecap", "round");
      row.append("text").attr("x", -lineGap).attr("y", 0).attr("dy", "0.32em").attr("text-anchor", "end").attr("font-family", "Helvetica").style("font-size", "11px").style("fill", entry.color).style("opacity", opacity).text(entry.label);
    });
  }}
  getShouldUpdate() {
    const {
      prevXt,
      prevYt,
      prevLySt,
      prevTePt,
      prevData
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameData = prevData === this.data.length;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY,
        sameLySt,
        // eslint-disable-line
        sameTePt,
        sameData
        // eslint-disable-line
      }
    );
  }
  resetShouldUpdate() {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt,
        prevYt,
        prevLySt,
        // eslint-disable-line
        prevTePt,
        prevData
        // eslint-disable-line
      }
    );
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  setDataParams(tTrEndPts, layout, jcampIdx = 0) {
    this.data = [];
    this.otherLineData = [];
    const ticEntities = Array.isArray(this.ticEntities) ? this.ticEntities : [];
    ticEntities.forEach((entry, idx) => {
      const { topic, feature } = entry;
      const { polarity = "neutral" } = getLcMsInfo(entry);
      const fixedColor = this.colorForPolarity(polarity || "neutral");
      if (!feature || !topic) return;
      const currData = convertTopic(topic, layout, feature, 0);
      if (idx === jcampIdx) {
        this.data = currData;
        this.pathColor = fixedColor;
      } else {
        this.otherLineData.push({
          data: currData,
          polarity: polarity || "neutral",
          color: fixedColor,
          idx
        });
      }
    });
    this.tTrEndPts = tTrEndPts;
    if (layout) {
      this.layout = layout;
    }
    this.jcampIdx = jcampIdx;
    this.xOnlyBrush = this.layout === LIST_LAYOUT.LC_MS;
  }
  updatePathCall(xt, yt) {
    this.pathCall = d312.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    let allData = [];
    if (!xExtent || !yExtent) {
      allData = [...this.data];
      if (this.otherLineData) {
        this.otherLineData.forEach((lineData) => {
          allData = [...allData, ...lineData.data];
        });
      }
    }
    if (!xExtent) {
      xExtent = resolveXExtent(allData, (d) => d.x);
    }
    if (!yExtent) {
      yExtent = resolveYExtent(allData, (d) => d.y, this.factor);
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = { xExtent, yExtent };
  }
  drawLine() {
    if (!this.path) return;
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.path.attr("d", this.pathCall(this.data));
    this.path.style("stroke", this.pathColor);
    if (this.layout === LIST_LAYOUT.AIF) {
      this.path.attr("marker-mid", "url(#arrow-left)");
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  drawOtherLines(layout) {
    d312.selectAll(".line-clip-compare").remove();
    if (!this.otherLineData) return null;
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.otherLineData.forEach((entry, idx) => {
      const { data, color: pathColor } = entry;
      const path = MountComparePath(this, pathColor, String(idx), 0.4);
      path.attr("d", this.pathCall(data));
      if (this.layout === LIST_LAYOUT.AIF && this.isShowAllCurves === true) {
        path.attr("marker-mid", "url(#arrow-left)");
      }
    });
    return null;
  }
  drawGrid() {
    const { sameXY } = this.shouldUpdate;
    if (sameXY || !this.grid || !this.axisCall) return;
    if (this.grid.x && this.axisCall.x) {
      this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    }
    if (this.grid.y && this.axisCall.y) {
      this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    }
  }
  drawPageMarker(hplcMsSt) {
    if (!this.root) return;
    const currentPageValue = _optionalChain([hplcMsSt, 'optionalAccess', _613 => _613.tic, 'optionalAccess', _614 => _614.currentPageValue]);
    const hasValue = Number.isFinite(currentPageValue);
    const marker = this.root.selectAll(".tic-page-marker").data(hasValue ? [currentPageValue] : []);
    marker.exit().remove();
    if (!hasValue) return;
    const { xt } = TfRescale(this);
    marker.enter().append("line").attr("class", "tic-page-marker").attr("stroke", "red").attr("stroke-width", 1).attr("stroke-opacity", 0.8).merge(marker).attr("x1", xt(currentPageValue)).attr("x2", xt(currentPageValue)).attr("y1", 0).attr("y2", this.h);
  }
  onClickTarget(event, data) {
    event.stopPropagation();
    event.preventDefault();
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak, false, this.jcampIdx, false, "lcms_tic");
  }
  create({
    ticEntities,
    curveSt,
    hplcMsSt,
    tTrEndPts,
    layoutSt,
    sweepExtentSt,
    isUiNoBrushSt
  }) {
    this.svg = d312.select(this.rootKlass).select(this.brushClass);
    MountMainFrame(this, "focus");
    MountClip(this);
    const { curveIdx, isShowAllCurve } = curveSt;
    const selectedPolarity = _optionalChain([hplcMsSt, 'optionalAccess', _615 => _615.tic, 'optionalAccess', _616 => _616.polarity]);
    const jcampIdx = pickTicIndex(ticEntities, curveIdx, selectedPolarity);
    this.isShowAllCurves = isShowAllCurve;
    this.ticEntities = Array.isArray(ticEntities) ? ticEntities : [];
    this.root = d312.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, false);
    this.setTip();
    this.setDataParams(tTrEndPts, layoutSt, jcampIdx);
    MountCompass(this);
    this.axis = MountAxis(this);
    this.path = MountPath(this, this.pathColor);
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawOtherLines(layoutSt);
      this.drawTicLegend(ticEntities, hplcMsSt);
    }
    brush_default(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }
  update({
    curveSt,
    tTrEndPts,
    layoutSt,
    ticEntities,
    hplcMsSt,
    sweepExtentSt,
    isUiNoBrushSt,
    uiSt
  }) {
    this.svg = d312.select(this.rootKlass).select(this.brushClass);
    this.root = d312.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, false);
    const { curveIdx, isShowAllCurve } = curveSt;
    const selectedPolarity = _optionalChain([hplcMsSt, 'optionalAccess', _617 => _617.tic, 'optionalAccess', _618 => _618.polarity]);
    const jcampIdx = pickTicIndex(ticEntities, curveIdx, selectedPolarity);
    this.isShowAllCurves = isShowAllCurve;
    this.ticEntities = Array.isArray(ticEntities) ? ticEntities : [];
    this.uiSt = uiSt;
    this.setDataParams(tTrEndPts, layoutSt, jcampIdx);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate();
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawOtherLines(layoutSt);
      this.drawTicLegend(ticEntities, hplcMsSt);
    }
    brush_default(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }
}, _class2);
var multi_focus_default2 = MultiFocus2;

// src/components/d3_line_rect/line_focus.ts

var LineFocus2 = class {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    const {
      W: W5,
      H: H5,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      graphIndex,
      uiSt
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
    };
    this.w = W5 - this.margin.l - this.margin.r;
    this.h = H5 - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.brush = d313.brush();
    this.brushX = d313.brushX();
    this.axis = null;
    this.path = null;
    this.grid = null;
    this.tags = null;
    this.data = [];
    this.tTrEndPts = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = LIST_LAYOUT.H1;
    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.drawAUC = this.drawAUC.bind(this);
    this.drawInteg = this.drawInteg.bind(this);
    this.isFirefox = typeof InstallTrigger !== "undefined";
  }
  getShouldUpdate(hplcMsSt) {
    const {
      prevXt,
      prevYt,
      prevLySt,
      prevItSt,
      prevTePt,
      prevData,
      prevDataSig,
      prevIntegrationSig,
      prevSpectrumKey
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const currentSpectrum = _optionalChain([hplcMsSt, 'optionalAccess', _619 => _619.uvvis, 'optionalAccess', _620 => _620.currentSpectrum]);
    const sameItSt = prevItSt === _optionalChain([currentSpectrum, 'optionalAccess', _621 => _621.integrations, 'optionalAccess', _622 => _622.length]);
    const sameData = prevData === this.data.length;
    const firstPt = this.data[0];
    const lastPt = this.data[this.data.length - 1];
    const dataSig = `${this.data.length}-${_nullishCoalesce(_optionalChain([firstPt, 'optionalAccess', _623 => _623.y]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastPt, 'optionalAccess', _624 => _624.y]), () => ( ""))}`;
    const sameDataSig = prevDataSig === dataSig;
    const spectrumKey = _nullishCoalesce(_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _625 => _625.pageValue]), () => ( _optionalChain([hplcMsSt, 'optionalAccess', _626 => _626.uvvis, 'optionalAccess', _627 => _627.selectedWaveLength]))), () => ( ""));
    const sameSpectrumKey = prevSpectrumKey === spectrumKey;
    const integrations = _optionalChain([currentSpectrum, 'optionalAccess', _628 => _628.integrations]) || [];
    const firstIntegration = integrations[0];
    const lastIntegration = integrations[integrations.length - 1];
    const integrationSig = `${integrations.length}-${_nullishCoalesce(_optionalChain([firstIntegration, 'optionalAccess', _629 => _629.xL]), () => ( ""))}-${_nullishCoalesce(_optionalChain([firstIntegration, 'optionalAccess', _630 => _630.xU]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastIntegration, 'optionalAccess', _631 => _631.xL]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastIntegration, 'optionalAccess', _632 => _632.xU]), () => ( ""))}-${_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _633 => _633.refArea]), () => ( ""))}-${_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _634 => _634.refFactor]), () => ( ""))}`;
    const sameIntegrationSig = prevIntegrationSig === integrationSig;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY,
        sameLySt,
        // eslint-disable-line
        sameTePt,
        sameData,
        sameItSt,
        sameDataSig,
        sameIntegrationSig,
        sameSpectrumKey,
        // eslint-disable-line
        dataSig,
        integrationSig,
        spectrumKey
        // eslint-disable-line
      }
    );
  }
  resetShouldUpdate(hplcMsSt) {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    const currentSpectrum = _optionalChain([hplcMsSt, 'optionalAccess', _635 => _635.uvvis, 'optionalAccess', _636 => _636.currentSpectrum]);
    const prevItSt = _optionalChain([currentSpectrum, 'optionalAccess', _637 => _637.integrations, 'optionalAccess', _638 => _638.length]);
    const firstPt = this.data[0];
    const lastPt = this.data[this.data.length - 1];
    const prevDataSig = `${this.data.length}-${_nullishCoalesce(_optionalChain([firstPt, 'optionalAccess', _639 => _639.y]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastPt, 'optionalAccess', _640 => _640.y]), () => ( ""))}`;
    const spectrumKey = _nullishCoalesce(_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _641 => _641.pageValue]), () => ( _optionalChain([hplcMsSt, 'optionalAccess', _642 => _642.uvvis, 'optionalAccess', _643 => _643.selectedWaveLength]))), () => ( ""));
    const integrations = _optionalChain([currentSpectrum, 'optionalAccess', _644 => _644.integrations]) || [];
    const firstIntegration = integrations[0];
    const lastIntegration = integrations[integrations.length - 1];
    const prevIntegrationSig = `${integrations.length}-${_nullishCoalesce(_optionalChain([firstIntegration, 'optionalAccess', _645 => _645.xL]), () => ( ""))}-${_nullishCoalesce(_optionalChain([firstIntegration, 'optionalAccess', _646 => _646.xU]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastIntegration, 'optionalAccess', _647 => _647.xL]), () => ( ""))}-${_nullishCoalesce(_optionalChain([lastIntegration, 'optionalAccess', _648 => _648.xU]), () => ( ""))}-${_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _649 => _649.refArea]), () => ( ""))}-${_nullishCoalesce(_optionalChain([currentSpectrum, 'optionalAccess', _650 => _650.refFactor]), () => ( ""))}`;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt,
        prevYt,
        prevLySt,
        // eslint-disable-line
        prevTePt,
        prevData,
        prevItSt,
        prevDataSig,
        prevIntegrationSig,
        prevSpectrumKey: spectrumKey
        // eslint-disable-line
      }
    );
  }
  setTip() {
    this.tip = InitTip();
    this.root.call(this.tip);
  }
  setDataParams(data, tTrEndPts, layout, editPeakSt) {
    this.data = [...data];
    this.tTrEndPts = tTrEndPts;
    if (layout) {
      this.layout = layout;
    }
    this.editPeakSt = editPeakSt;
    this.xOnlyBrush = this.layout === LIST_LAYOUT.LC_MS;
  }
  updatePathCall(xt, yt) {
    this.pathCall = d313.line().x((d) => xt(d.x)).y((d) => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };
    if (!xExtent) {
      xExtent = resolveXExtent(this.data, (d) => d.x);
    }
    if (!yExtent) {
      yExtent = resolveYExtent(this.data, (d) => d.y, this.factor);
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);
    const { xt, yt } = TfRescale(this);
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = { xExtent, yExtent };
  }
  drawLine() {
    if (!this.path) return;
    const { sameXY, sameDataSig } = this.shouldUpdate;
    if (sameXY && sameDataSig) return;
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.path.attr("d", this.pathCall(this.data));
  }
  drawGrid() {
    const { sameXY } = this.shouldUpdate;
    if (sameXY || !this.grid || !this.axisCall) return;
    if (this.grid.x && this.axisCall.x) {
      this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    }
    if (this.grid.y && this.axisCall.y) {
      this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll("line").attr("stroke", "#ddd").attr("stroke-opacity", 0.6).attr("fill", "none");
    }
  }
  drawPageMarker(hplcMsSt) {
    if (!this.root || !format_default.isLCMsLayout(this.layout)) return;
    const currentPageValue = _optionalChain([hplcMsSt, 'optionalAccess', _651 => _651.tic, 'optionalAccess', _652 => _652.currentPageValue]);
    const hasValue = Number.isFinite(currentPageValue);
    const marker = this.root.selectAll(".uvvis-page-marker").data(hasValue ? [currentPageValue] : []);
    marker.exit().remove();
    if (!hasValue) return;
    const { xt } = TfRescale(this);
    marker.enter().append("line").attr("class", "uvvis-page-marker").attr("stroke", "red").attr("stroke-width", 1).attr("stroke-opacity", 0.8).merge(marker).attr("x1", xt(currentPageValue)).attr("x2", xt(currentPageValue)).attr("y1", 0).attr("y2", this.h);
  }
  onClickTarget(event, data) {
    event.stopPropagation();
    event.preventDefault();
    if (format_default.isLCMsLayout(this.layout) && this.graphIndex === 0 && _optionalChain([this, 'access', _653 => _653.uiSt, 'optionalAccess', _654 => _654.sweepType]) === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT) {
      return;
    }
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak);
  }
  drawAUC(stack) {
    const { xt, yt } = TfRescale(this);
    const auc = this.tags.aucPath.selectAll("path").data(stack, (d) => itgIdTag(d));
    auc.exit().attr("class", "exit").remove();
    const integCurve = (border) => {
      const { xL, xU } = border.xExtent;
      const ps = this.data.filter((d) => d.x > xL && d.x < xU);
      if (!ps[0]) return null;
      const point1 = ps[0];
      const point2 = ps[ps.length - 1];
      const slope = calcSlope(point1.x, point1.y, point2.x, point2.y);
      let lastDY = point1.y;
      return d313.area().x((d) => xt(d.x)).y0((d, index) => {
        if (index > 0) {
          const lastD = ps[index - 1];
          const y = slope * (d.x - lastD.x) + lastDY;
          lastDY = y;
          return yt(y);
        }
        return yt(0);
      }).y1((d) => yt(d.y))(ps);
    };
    auc.enter().append("path").attr("class", "auc").attr("fill", "red").attr("stroke", "none").attr("fill-opacity", 0.2).attr("stroke-width", 2).merge(auc).attr("d", (d) => integCurve(d)).attr("id", (d) => `auc${itgIdTag(d)}`).on("mouseover", function handleAucMouseover() {
      d313.select(this).attr("stroke", "blue").style("fill", "blue");
    }).on("mouseout", function handleAucMouseout() {
      d313.select(this).attr("stroke", "none").style("fill", "red").style("fill-opacity", 0.2);
    }).on("click", (event, d) => this.onClickTarget(event, d));
  }
  drawInteg(hplcMsSt) {
    if (!this.tags || !this.tags.igbPath || !this.tags.igcPath || !this.tags.igtPath) return;
    const {
      sameXY,
      sameLySt,
      sameItSt,
      sameData,
      sameIntegrationSig,
      sameSpectrumKey
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameItSt && sameData && sameIntegrationSig && sameSpectrumKey) return;
    const isDisable = cfg_default.btnCmdIntg(this.layout);
    const ignoreRef = format_default.isLCMsLayout(this.layout);
    const currentSpectrum = _optionalChain([hplcMsSt, 'optionalAccess', _655 => _655.uvvis, 'optionalAccess', _656 => _656.currentSpectrum]);
    const currentIntegrations = _optionalChain([currentSpectrum, 'optionalAccess', _657 => _657.integrations]) || [];
    const currentRefArea = _optionalChain([currentSpectrum, 'optionalAccess', _658 => _658.refArea]) || 0;
    const currentRefFactor = _optionalChain([currentSpectrum, 'optionalAccess', _659 => _659.refFactor]) || 1;
    const igbp = this.tags.igbPath.selectAll("path").data(currentIntegrations, (d) => itgIdTag(d));
    igbp.exit().attr("class", "exit").remove();
    const igcp = this.tags.igcPath.selectAll("path").data(currentIntegrations, (d) => itgIdTag(d));
    igcp.exit().attr("class", "exit").remove();
    const igtp = this.tags.igtPath.selectAll("text").data(currentIntegrations, (d) => itgIdTag(d));
    igtp.exit().attr("class", "exit").remove();
    if (currentIntegrations.length === 0 || isDisable) {
      const auc = this.tags.aucPath.selectAll("path").data(currentIntegrations);
      auc.exit().attr("class", "exit").remove();
      auc.merge(auc);
      return;
    }
    if (ignoreRef) {
      this.drawAUC(currentIntegrations);
    } else {
      const { xt } = TfRescale(this);
      const dh = 50;
      const integBar = (data) => {
        const points = [
          [xt(data.xL), dh],
          [xt(data.xL), dh - 10],
          [xt(data.xL), dh - 5],
          [xt(data.xU), dh - 5],
          [xt(data.xU), dh - 10],
          [xt(data.xU), dh]
        ];
        return d313.line()(points);
      };
      igbp.enter().append("path").attr("class", "igbp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igbp).attr("id", (d) => `igbp${itgIdTag(d)}`).attr("d", (d) => integBar(d)).on("mouseover", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
      }).on("click", (event, d) => this.onClickTarget(event, d));
      const integCurve = (border) => {
        const { xL, xU } = border;
        const ps = this.data.filter((d) => d.x > xL && d.x < xU);
        const kMax = this.data[this.data.length - 1].k;
        if (!ps[0]) return null;
        const kRef = ps[0].k;
        if (!this.reverseXAxis(this.layout)) {
          return d313.line().x((d) => xt(d.x)).y((d) => 100 - (kRef - d.k) * 400 / kMax)(ps);
        }
        return d313.line().x((d) => xt(d.x)).y((d) => 300 - (d.k - kRef) * 400 / kMax)(ps);
      };
      igcp.enter().append("path").attr("class", "igcp").attr("fill", "none").attr("stroke", "#228B22").attr("stroke-width", 2).merge(igcp).attr("id", (d) => `igbc${itgIdTag(d)}`).attr("d", (d) => integCurve(d)).on("mouseover", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
      }).on("click", (event, d) => this.onClickTarget(event, d));
      igtp.enter().append("text").attr("class", "igtp").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(igtp).attr("id", (d) => `igtp${itgIdTag(d)}`).text((d) => calcArea(d, currentRefArea, currentRefFactor, ignoreRef)).attr("transform", (d) => {
        const x = xt((d.xL + d.xU) / 2);
        const y = dh - 12;
        return `translate(${x}, ${y})`;
      }).on("mouseover", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "blue");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "blue");
      }).on("mouseout", (event, d) => {
        d313.select(`#igbp${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igbc${itgIdTag(d)}`).attr("stroke", "#228B22");
        d313.select(`#igtp${itgIdTag(d)}`).style("fill", "#228B22");
      }).on("click", (event, d) => this.onClickTarget(event, d));
    }
  }
  mergedPeaks(hplcMsSt) {
    const currentSpectrum = _optionalChain([hplcMsSt, 'optionalAccess', _660 => _660.uvvis, 'optionalAccess', _661 => _661.currentSpectrum]);
    if (!currentSpectrum || !currentSpectrum.peaks) return [];
    return currentSpectrum.peaks;
  }
  drawPeaks(hplcMsSt) {
    if (!this.tags || !this.tags.pPath) return;
    const {
      sameXY,
      sameEpSt,
      sameDtPk,
      sameSfPk
    } = this.shouldUpdate;
    if (sameXY && sameEpSt && sameDtPk && sameSfPk) return;
    const { xt, yt } = TfRescale(this);
    const dPks = this.mergedPeaks(hplcMsSt);
    const mpp = this.tags.pPath.selectAll("path").data(dPks);
    mpp.exit().remove();
    const linePath = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 }
    ];
    const lineSymbol = d313.line().x((d) => d.x).y((d) => d.y)(linePath);
    mpp.enter().append("path").attr("d", lineSymbol).attr("class", "enter-peak").attr("fill", "red").attr("stroke", "pink").attr("stroke-width", 3).attr("stroke-opacity", 0).merge(mpp).attr("id", (d) => `mpp${Math.round(1e3 * d.x)}`).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y)})`).on("mouseover", (event, d) => {
      d313.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "1.0");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _662 => _662.tip, 'optionalAccess', _663 => _663.show, 'call', _664 => _664(tipParams, event.target)]);
    }).on("mouseout", (event, d) => {
      d313.select(`#mpp${Math.round(1e3 * d.x)}`).attr("stroke-opacity", "0.0");
      const tipParams = { d, layout: this.layout };
      _optionalChain([this, 'access', _665 => _665.tip, 'optionalAccess', _666 => _666.hide, 'call', _667 => _667(tipParams, event.target)]);
    }).on("click", (event, d) => this.onClickTarget(event, d));
    if (format_default.isLCMsLayout(this.layout)) {
      const bpTxt = this.tags.bpTxt.selectAll("text").data(dPks);
      bpTxt.exit().remove();
      bpTxt.enter().append("text").attr("class", "peak-text").attr("font-family", "Helvetica").style("font-size", "12px").attr("fill", "#228B22").style("text-anchor", "middle").merge(bpTxt).attr("id", (d) => `txt${Math.round(1e3 * d.x)}`).text((d) => d.x.toFixed(2)).attr("transform", (d) => `translate(${xt(d.x)}, ${yt(d.y) - 25})`).on("click", (event, d) => this.onClickTarget(event, d));
    }
  }
  create({
    filterSeed,
    tTrEndPts,
    layoutSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt,
    hplcMsSt,
    editPeakSt
  }) {
    this.svg = d313.select(".d3Svg");
    MountMainFrame(this, "focus");
    MountClip(this);
    this.root = d313.select(this.rootKlass).selectAll(".focus-main");
    if (!this.root || this.root.empty()) return;
    this.scales = InitScale(this, false);
    this.setTip();
    this.setDataParams(filterSeed, tTrEndPts, layoutSt, editPeakSt);
    MountCompass(this);
    this.axis = MountAxis(this);
    this.path = MountPath(this, "steelblue");
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawPeaks(hplcMsSt);
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawInteg(hplcMsSt);
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(hplcMsSt);
  }
  reverseXAxis(layoutSt) {
    return !format_default.isNonReversedXLayout(layoutSt);
  }
  update({
    filterSeed,
    tTrEndPts,
    layoutSt,
    sweepExtentSt,
    isUiAddIntgSt,
    isUiNoBrushSt,
    uiSt,
    hplcMsSt,
    editPeakSt
  }) {
    this.root = d313.select(this.rootKlass).selectAll(".focus-main");
    this.scales = InitScale(this, false);
    this.setDataParams(filterSeed, tTrEndPts, layoutSt, editPeakSt);
    this.uiSt = uiSt;
    const isInitialized = !!(this.root && !this.root.empty() && this.path && this.grid && this.tags);
    if (!isInitialized) {
      this.create({
        filterSeed,
        tTrEndPts,
        layoutSt,
        sweepExtentSt,
        isUiAddIntgSt,
        isUiNoBrushSt,
        hplcMsSt,
        editPeakSt
      });
      return;
    }
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate(hplcMsSt);
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawPeaks(hplcMsSt);
      this.drawInteg(hplcMsSt);
    }
    brush_default(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(hplcMsSt);
  }
};
var line_focus_default2 = LineFocus2;

// src/features/lc-ms/ui/wavelengthSelect.tsx








var renderWavelengthSelect = (classes, hplcMsSt, updateWavelengthAct, options2 = {}) => {
  const {
    labelId = "select-decimal-label",
    label = "Decimal",
    width = "140px"
  } = options2;
  const uvvis = hplcMsSt && hplcMsSt.uvvis || {};
  const { listWaveLength = null, selectedWaveLength } = uvvis;
  const items = listWaveLength ? listWaveLength.map((d) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: d, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-decimal"), children: d }) }, d)) : [];
  const hasSelectedWaveLength = listWaveLength && listWaveLength.includes(selectedWaveLength);
  const resolvedSelectedWaveLength = hasSelectedWaveLength ? selectedWaveLength : listWaveLength && listWaveLength[0];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldDecimal),
      variant: "outlined",
      style: { width },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: labelId, className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "Wavelength (nm)" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId,
            label,
            value: resolvedSelectedWaveLength,
            onChange: updateWavelengthAct,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-decimal"),
            children: items
          }
        )
      ]
    }
  );
};
var wavelengthSelect_default = renderWavelengthSelect;

// src/components/cmd_bar/08_peak_group.tsx




var _Troubleshoot = require('@mui/icons-material/Troubleshoot'); var _Troubleshoot2 = _interopRequireDefault(_Troubleshoot);

var styles32 = () => Object.assign(
  {},
  commonStyle
);
var PeakGroup = ({
  classes,
  feature,
  isSelectingGroupSt,
  setUiSweepTypeAct,
  graphIndex
}) => {
  if (!feature || !feature.operation) {
    return null;
  }
  const { operation } = feature;
  const { layout } = operation || {};
  if (!layout || !format_default.isLCMsLayout(layout)) {
    return null;
  }
  const onSelectPeakGroup = () => {
    const payload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT
    };
    setUiSweepTypeAct(payload);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: classes.group, "data-testid": "Zoom", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Tooltip2.default, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Select peak group" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MuButton,
    {
      className: _classnames2.default.call(void 0, 
        focusStyle(isSelectingGroupSt, classes),
        "btn-sv-bar-zoomin"
      ),
      onClick: onSelectPeakGroup,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Troubleshoot2.default, { className: _classnames2.default.call(void 0, classes.icon, classes.iconWp) })
    }
  ) }) });
};
var mapStateToProps39 = (state) => ({
  isSelectingGroupSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT
});
var mapDispatchToProps36 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  setUiSweepTypeAct: setUiSweepType
}, dispatch);
var peak_group_default = _reactredux.connect.call(void 0, 
  mapStateToProps39,
  mapDispatchToProps36
)(with_styles_default(styles32)(PeakGroup));

// src/components/d3_line_rect/index.tsx

var W4 = Math.round(window.innerWidth * 0.9 * 9 / 12);
var H4 = Math.round(window.innerHeight * 0.9 * 0.8 / 3);
var MIN_PANE_W = 240;
var MIN_PANE_H = 96;
var clampPaneSize = ({ width, height }) => ({
  width: Math.max(Math.round(width), MIN_PANE_W),
  height: Math.max(Math.round(height), MIN_PANE_H)
});
var toSeed = (xValues = [], yValues = []) => {
  const maxLength = Math.min(xValues.length, yValues.length);
  const seed = new Array(maxLength);
  for (let index = 0; index < maxLength; index += 1) {
    seed[index] = { x: xValues[index], y: yValues[index] };
  }
  return seed;
};
var widenExtent = ([xL, xU], [nextL, nextU]) => nextL === void 0 || nextU === void 0 ? [xL, xU] : [
  xL === null ? nextL : Math.min(xL, nextL),
  xU === null ? nextU : Math.max(xU, nextU)
];
var foldTicXExtent = (layoutSt, ticEntities, extent6) => (ticEntities || []).reduce((acc, entity) => {
  const { topic, feature } = entity || {};
  if (!feature || !topic) return acc;
  return widenExtent(acc, d314.extent(convertTopic(topic, layoutSt, feature, 0), (d) => d.x));
}, extent6);
var computeLcmsUnionXExtent = (layoutSt, uvvisSeed = [], ticEntities = []) => {
  if (uvvisSeed.length === 0) return null;
  const [uvvisXL, uvvisXU] = widenExtent([null, null], d314.extent(uvvisSeed, (d) => d.x));
  if (uvvisXL === null || uvvisXU === null) return null;
  const [ticXL, ticXU] = foldTicXExtent(layoutSt, ticEntities, [null, null]);
  if (ticXL === null || ticXU === null) return null;
  return { xL: Math.min(uvvisXL, ticXL), xU: Math.max(uvvisXU, ticXU) };
};
var sameXExtent = (a, b) => !!a && !!b && a.xL === b.xL && a.xU === b.xU;
var withSeededExtent = (entry, seededXExtent) => seededXExtent ? { xExtent: seededXExtent, yExtent: false } : entry;
var isLcmsMsPageLoading = (mzEntities = [], hplcMsSt = {}) => {
  const currentPageValue = _optionalChain([hplcMsSt, 'optionalAccess', _668 => _668.tic, 'optionalAccess', _669 => _669.currentPageValue]);
  if (!Number.isFinite(currentPageValue)) return false;
  const polarity = _optionalChain([hplcMsSt, 'optionalAccess', _670 => _670.tic, 'optionalAccess', _671 => _671.polarity]);
  const pickEntity = _optionalChain([mzEntities, 'optionalAccess', _672 => _672.find, 'call', _673 => _673((ent) => getLcMsInfo(ent).polarity === polarity)]) || _optionalChain([mzEntities, 'optionalAccess', _674 => _674[0]]);
  if (!pickEntity) return true;
  const { features } = extractParams(pickEntity, null, null);
  let featuresArr = [];
  if (Array.isArray(features)) {
    featuresArr = features;
  } else if (features && typeof features === "object") {
    featuresArr = Object.values(features);
  }
  if (featuresArr.length === 0) return true;
  const pageValues = featuresArr.map((feature) => parseFeaturePageValue(feature)).filter((value) => Number.isFinite(value));
  if (pageValues.length === 0) return true;
  return !pageValues.some((value) => Math.abs(value - currentPageValue) < 1e-5);
};
var styles33 = () => Object.assign(
  {},
  {
    lcMsStackRoot: {
      // Flush left, like the toolbar card above it (`commonStyle.card`).
      margin: "0 0 5px 0",
      // This is the only place the editor mounts three chart containers stacked in one
      // pane instead of a single one. A host stylesheet that stretches a single chart
      // with `.d3Line { height: 100% }` would otherwise make each of the three as tall
      // as this whole pane and push the TIC and m/z graphs out of a bounded, clipped
      // container. As a flex column they share the pane instead, so the stack fits
      // whether or not the host ships such a rule.
      display: "flex",
      flexDirection: "column",
      // Load-bearing under a host that makes this node a flex item (chemotion_ELN's
      // `.MuiGrid-grid-xs-9 { display: flex; flex-direction: column }` does), where the
      // initial `min-height: auto` would otherwise resolve to the stack's content size
      // and defeat the shrink below.
      minHeight: 0,
      // All three panes need the SAME flex-basis or the deficit is shared in proportion
      // to basis and one of them is squeezed to a fraction of a third. `height: 100%`
      // rather than `flex-basis: 0`, because a host stylesheet loads after this JSS and
      // chemotion_ELN already puts `height: 100%` on the two bare mounts with a higher
      // specificity than anything reachable from here - a basis of 0 would lose that
      // contest on `.d3Line`/`.d3Multi`, apply to the m/z panel alone, and collapse it to
      // zero. Restating the same declaration agrees with such a host and supplies it for
      // one that bounds our height without styling the mounts itself. Against an
      // unbounded parent it computes to `auto`, i.e. the content height, as before.
      "& > .d3Line, & > .d3Multi": {
        flex: "1 1 auto",
        minHeight: 0,
        height: "100%"
      }
    },
    lcMsToolbarRow: {
      // Never absorb the shrink the chart panes above negotiate.
      flexShrink: 0,
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      columnGap: 8,
      rowGap: 4
    },
    lcMsToolbarLeft: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      columnGap: 4,
      rowGap: 4,
      flex: "1 1 auto",
      minWidth: 0
    },
    lcMsToolbarRight: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "flex-end",
      columnGap: 8,
      rowGap: 4,
      flex: "0 1 auto"
    },
    lcMsGraphPanel: {
      position: "relative",
      // Wraps the m/z chart plus its loading overlay, so this - not `.d3Rect` - is the
      // flex item beside the two bare mounts, and takes the same basis as they do.
      flex: "1 1 auto",
      minHeight: 0,
      height: "100%"
    },
    lcMsLoadingOverlay: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(255, 255, 255, 0.72)",
      pointerEvents: "none",
      zIndex: 2
    },
    lcMsLoadingIndicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 10,
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.92)",
      boxShadow: "0 1px 4px rgba(0, 0, 0, 0.18)"
    }
  },
  commonStyle
);
var zoomView = (classes, graphIndex, uiSt, zoomInAct) => {
  const onSweepZoomIn = () => {
    const payload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN
    };
    zoomInAct(payload);
  };
  const onSweepZoomReset = () => {
    const resetPayload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMRESET
    };
    zoomInAct(resetPayload);
    zoomInAct({
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN
    });
  };
  const { zoom } = uiSt;
  const { sweepTypes } = zoom;
  const isZoomFocus = sweepTypes[graphIndex] === LIST_UI_SWEEP_TYPE.ZOOMIN;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Zoom", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Zoom In" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isZoomFocus, classes),
          "btn-sv-bar-zoomin"
        ),
        onClick: onSweepZoomIn,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ZoomInOutlined2.default, { className: _classnames2.default.call(void 0, classes.icon, classes.iconWp) })
      }
    ) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Reset Zoom" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          "btn-sv-bar-zoomreset"
        ),
        onClick: onSweepZoomReset,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _FindReplaceOutlined2.default, { className: classes.icon })
      }
    ) })
  ] });
};
var wavelengthSelect2 = (classes, hplcMsSt, updateWavelengthAct) => wavelengthSelect_default(classes, hplcMsSt, updateWavelengthAct);
var countAvailableTicPolarities = (hplcMsSt) => {
  const a = _optionalChain([hplcMsSt, 'optionalAccess', _675 => _675.tic, 'optionalAccess', _676 => _676.available]);
  if (!a || typeof a !== "object") return 0;
  return ["positive", "negative", "neutral"].filter((k) => a[k]).length;
};
var ticSelect = (classes, hplcMsSt, handleTicChanged) => {
  const { tic = {} } = hplcMsSt || {};
  const { polarity, available } = tic;
  const listTIC = [
    { name: LIST_TIC_POLARITY_LABEL.positive, value: "positive", enabled: _optionalChain([available, 'optionalAccess', _677 => _677.positive]) },
    { name: LIST_TIC_POLARITY_LABEL.negative, value: "negative", enabled: _optionalChain([available, 'optionalAccess', _678 => _678.negative]) },
    { name: LIST_TIC_POLARITY_LABEL.neutral, value: "neutral", enabled: _optionalChain([available, 'optionalAccess', _679 => _679.neutral]) }
  ];
  const filtered = listTIC.filter((d) => d.enabled);
  if (filtered.length <= 1) {
    return null;
  }
  const listOptions = filtered;
  const options2 = listOptions.map((d) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.MenuItem, { value: d.value, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _classnames2.default.call(void 0, classes.txtOpt, "option-sv-bar-decimal"), children: d.name }) }, d.value));
  const onTicChange = (event) => {
    handleTicChanged(event);
  };
  const optionValues = listOptions.map((d) => d.value);
  const resolvedPolarity = optionValues.includes(polarity) ? polarity : optionValues[0];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    _material.FormControl,
    {
      className: _classnames2.default.call(void 0, classes.fieldDecimal),
      variant: "outlined",
      style: { width: "110px" },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.InputLabel, { id: "select-decimal-label", className: _classnames2.default.call(void 0, classes.selectLabel, "select-sv-bar-label"), children: "TIC" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _material.Select,
          {
            labelId: "select-decimal-label",
            label: "Decimal",
            value: resolvedPolarity,
            onChange: onTicChange,
            className: _classnames2.default.call(void 0, classes.selectInput, "input-sv-bar-decimal"),
            children: options2
          }
        )
      ]
    }
  );
};
var ViewerLineRect = class extends _react2.default.Component {
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  constructor(props) {
    super(props);
    this.rootKlassLine = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.rootKlassMulti = `.${LIST_ROOT_SVG_GRAPH.MULTI}`;
    this.rootKlassRect = `.${LIST_ROOT_SVG_GRAPH.RECT}`;
    this.lineRef = _react2.default.createRef();
    this.multiRef = _react2.default.createRef();
    this.rectRef = _react2.default.createRef();
    this.handleResize = this.handleResize.bind(this);
    this.resizeFrame = null;
    const fallback = { width: W4, height: H4 };
    this.lineSize = new container_size_default(() => this.lineRef.current, fallback, this.handleResize);
    this.multiSize = new container_size_default(() => this.multiRef.current, fallback, this.handleResize);
    this.rectSize = new container_size_default(() => this.rectRef.current, fallback, this.handleResize);
    this.currentSizes = { line: fallback, multi: fallback, rect: fallback };
    this.createFocuses(this.currentSizes);
    this.lastSeededXExtent = null;
    this.extractSubView = this.extractSubView.bind(this);
    this.notifyHostOnSubViewerChange = this.notifyHostOnSubViewerChange.bind(this);
    this.extractUvvisView = this.extractUvvisView.bind(this);
    this.handleUvvisUndo = this.handleUvvisUndo.bind(this);
    this.handleUvvisRedo = this.handleUvvisRedo.bind(this);
    this.maybeSeedUnionXExtent = this.maybeSeedUnionXExtent.bind(this);
  }
  componentDidMount() {
    this.lineSize.observe();
    this.multiSize.observe();
    this.rectSize.observe();
    this.mountCharts(true);
  }
  componentDidUpdate(prevProps) {
    const {
      ticEntities,
      curveSt,
      tTrEndPts,
      layoutSt,
      isUiAddIntgSt,
      isUiNoBrushSt,
      isHidden,
      uiSt,
      hplcMsSt,
      integrationSt,
      editPeakSt
    } = this.props;
    const { zoom } = uiSt;
    const { sweepExtent } = zoom || {};
    if (!Array.isArray(sweepExtent)) return;
    const uvvisViewFeature = this.extractUvvisView();
    let uvvisSeed = [];
    if (_optionalChain([uvvisViewFeature, 'optionalAccess', _680 => _680.data, 'optionalAccess', _681 => _681[0]])) {
      const { x, y } = uvvisViewFeature.data[0];
      uvvisSeed = toSeed(x, y);
    }
    const seededXExtent = this.maybeSeedUnionXExtent(layoutSt, uvvisSeed, ticEntities);
    if (_optionalChain([uvvisViewFeature, 'optionalAccess', _682 => _682.data, 'optionalAccess', _683 => _683[0]])) {
      const hasLineSvg = !!document.querySelector(
        `${this.rootKlassLine} .${LIST_BRUSH_SVG_GRAPH.LINE}`
      );
      if (!hasLineSvg) {
        drawMain(
          this.rootKlassLine,
          this.currentSizes.line.width,
          this.currentSizes.line.height,
          LIST_BRUSH_SVG_GRAPH.LINE
        );
      }
      if (this.lineFocus) {
        this.lineFocus.update({
          filterSeed: uvvisSeed,
          filterPeak: [],
          tTrEndPts,
          isUiNoBrushSt: true,
          isUiAddIntgSt,
          sweepExtentSt: withSeededExtent(sweepExtent[0], seededXExtent),
          uiSt,
          layoutSt,
          integrationSt,
          hplcMsSt,
          editPeakSt
        });
      }
      drawLabel(this.rootKlassLine, null, "Minutes", "Intensity");
      drawDisplay(this.rootKlassLine, false);
    }
    if (this.multiFocus) {
      const hasMultiSvg = !!document.querySelector(
        `${this.rootKlassMulti} .${LIST_BRUSH_SVG_GRAPH.MULTI}`
      );
      if (!hasMultiSvg) {
        drawMain(
          this.rootKlassMulti,
          this.currentSizes.multi.width,
          this.currentSizes.multi.height,
          LIST_BRUSH_SVG_GRAPH.MULTI
        );
      }
      this.multiFocus.update({
        curveSt,
        ticEntities,
        hplcMsSt,
        tTrEndPts,
        layoutSt,
        sweepExtentSt: withSeededExtent(sweepExtent[1], seededXExtent),
        isUiAddIntgSt,
        isUiNoBrushSt,
        uiSt,
        editPeakSt
      });
    }
    const { polarity } = hplcMsSt.tic;
    const ticPolarityCount = countAvailableTicPolarities(hplcMsSt);
    let ticLabel = null;
    if (ticPolarityCount > 1) {
      ticLabel = LIST_TIC_POLARITY_LABEL[polarity] || LIST_TIC_POLARITY_LABEL.neutral;
    }
    drawLabel(this.rootKlassMulti, ticLabel, "Minutes", "Intensity");
    drawDisplay(this.rootKlassMulti, isHidden);
    this.notifyHostOnSubViewerChange(prevProps);
    const subViewFeature = this.extractSubView();
    if (subViewFeature) {
      const hasRectSvg = !!document.querySelector(
        `${this.rootKlassRect} .${LIST_BRUSH_SVG_GRAPH.RECT}`
      );
      if (!hasRectSvg) {
        drawMain(
          this.rootKlassRect,
          this.currentSizes.rect.width,
          this.currentSizes.rect.height,
          LIST_BRUSH_SVG_GRAPH.RECT
        );
      }
      const { threshold } = hplcMsSt;
      const curTrEndPts = convertThresEndPts(subViewFeature, threshold.value);
      const { data } = subViewFeature;
      const pageValue = parseFeaturePageValue(subViewFeature);
      const labelValue = Number.isFinite(pageValue) ? pageValue : _nullishCoalesce(_nullishCoalesce(_optionalChain([subViewFeature, 'optionalAccess', _684 => _684.pageValue]), () => ( _optionalChain([subViewFeature, 'optionalAccess', _685 => _685.page]))), () => ( null));
      const currentData = data[0];
      const { x, y } = currentData;
      const subSeed = toSeed(x, y);
      if (this.rectFocus) {
        this.rectFocus.update({
          filterSeed: subSeed,
          filterPeak: [],
          tTrEndPts: curTrEndPts,
          layoutSt,
          isUiNoBrushSt: true,
          sweepExtentSt: sweepExtent[2],
          uiSt
        });
      }
      drawLabel(
        this.rootKlassRect,
        labelValue != null ? `${labelValue} min` : null,
        "m/z",
        "Intensity"
      );
      drawDisplay(this.rootKlassRect, false);
    }
  }
  componentWillUnmount() {
    if (this.resizeFrame != null) {
      window.cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = null;
    }
    this.lineSize.disconnect();
    this.multiSize.disconnect();
    this.rectSize.disconnect();
    drawDestroy(this.rootKlassLine);
    drawDestroy(this.rootKlassMulti);
    drawDestroy(this.rootKlassRect);
  }
  // Redraw when any pane actually changed size. All three ContainerSize instances call
  // this, and a height-bounded one calls it synchronously from inside its ResizeObserver
  // callback -- but the redraw rebuilds every pane, including unbounded ones whose
  // observers may still be delivering, which the browser reports as "ResizeObserver loop
  // completed with undelivered notifications". So always defer to the next frame, once
  // for however many panes reported.
  handleResize() {
    if (this.resizeFrame != null) return;
    this.resizeFrame = window.requestAnimationFrame(() => {
      this.resizeFrame = null;
      if (this.lineSize.hasChanged() || this.multiSize.hasChanged() || this.rectSize.hasChanged()) {
        this.mountCharts(false);
      }
    });
  }
  handleUvvisUndo() {
    const { uvvisUndoAct } = this.props;
    uvvisUndoAct();
  }
  handleUvvisRedo() {
    const { uvvisRedoAct } = this.props;
    uvvisRedoAct();
  }
  createFocuses(sizes) {
    const {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      ticEntities,
      uvvisEntities,
      uiSt
    } = this.props;
    const shared = {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      uiSt
    };
    this.lineFocus = new line_focus_default2({
      W: sizes.line.width,
      H: sizes.line.height,
      uvvisEntities,
      graphIndex: 0,
      ...shared
    });
    this.multiFocus = new multi_focus_default2({
      W: sizes.multi.width,
      H: sizes.multi.height,
      ticEntities,
      graphIndex: 1,
      ...shared
    });
    this.rectFocus = new rect_focus_default2({
      W: sizes.rect.width,
      H: sizes.rect.height,
      graphIndex: 2,
      ...shared
    });
  }
  // The whole draw sequence, re-run on a resize. Only the first run resets redux
  // (`shouldReset`); a resize must not discard the user's zoom, threshold or selection.
  mountCharts(shouldReset = false) {
    const {
      curveSt,
      feature,
      ticEntities,
      hplcMsSt,
      tTrEndPts,
      layoutSt,
      isUiAddIntgSt,
      isUiNoBrushSt,
      isHidden,
      resetAllAct,
      uiSt,
      editPeakSt
    } = this.props;
    const lineWidth = this.lineSize.measureWidth();
    const multiWidth = this.multiSize.measureWidth();
    const rectWidth = this.rectSize.measureWidth();
    drawDestroy(this.rootKlassMulti);
    drawDestroy(this.rootKlassLine);
    drawDestroy(this.rootKlassRect);
    const sizes = {
      line: clampPaneSize(this.lineSize.target(lineWidth)),
      multi: clampPaneSize(this.multiSize.target(multiWidth)),
      rect: clampPaneSize(this.rectSize.target(rectWidth))
    };
    this.currentSizes = sizes;
    if (shouldReset) {
      resetAllAct(feature);
    }
    this.createFocuses(sizes);
    const { zoom } = uiSt;
    const { sweepExtent } = zoom;
    const uvvisViewFeature = this.extractUvvisView();
    let uvvisSeed = [];
    if (_optionalChain([uvvisViewFeature, 'optionalAccess', _686 => _686.data, 'optionalAccess', _687 => _687[0]])) {
      const currentData = uvvisViewFeature.data[0];
      const { x, y } = currentData;
      uvvisSeed = toSeed(x, y);
    }
    const seededXExtent = this.maybeSeedUnionXExtent(layoutSt, uvvisSeed, ticEntities);
    drawMain(this.rootKlassLine, sizes.line.width, sizes.line.height, LIST_BRUSH_SVG_GRAPH.LINE);
    this.lineFocus.create({
      filterSeed: uvvisSeed,
      filterPeak: [],
      tTrEndPts,
      layoutSt,
      isUiNoBrushSt: true,
      sweepExtentSt: withSeededExtent(sweepExtent[0], seededXExtent),
      isUiAddIntgSt,
      editPeakSt,
      hplcMsSt
    });
    drawLabel(this.rootKlassLine, null, "Minutes", "Intensity");
    drawDisplay(this.rootKlassLine, false);
    const multiSize = sizes.multi;
    drawMain(this.rootKlassMulti, multiSize.width, multiSize.height, LIST_BRUSH_SVG_GRAPH.MULTI);
    this.multiFocus.create({
      ticEntities,
      curveSt,
      hplcMsSt,
      tTrEndPts,
      layoutSt,
      sweepExtentSt: withSeededExtent(sweepExtent[1], seededXExtent),
      isUiAddIntgSt,
      isUiNoBrushSt
    });
    drawLabel(this.rootKlassMulti, null, "Minutes", "Intensity");
    drawDisplay(this.rootKlassMulti, isHidden);
    const subViewFeature = this.extractSubView();
    let subSeed = [];
    let subTrEndPts = tTrEndPts;
    let subLabel = null;
    if (_optionalChain([subViewFeature, 'optionalAccess', _688 => _688.data, 'optionalAccess', _689 => _689[0]])) {
      const { x, y } = subViewFeature.data[0];
      subSeed = toSeed(x, y);
      subTrEndPts = convertThresEndPts(subViewFeature, _optionalChain([hplcMsSt, 'optionalAccess', _690 => _690.threshold, 'optionalAccess', _691 => _691.value]));
      const pageValue = parseFeaturePageValue(subViewFeature);
      subLabel = Number.isFinite(pageValue) ? pageValue : _nullishCoalesce(_nullishCoalesce(_optionalChain([subViewFeature, 'optionalAccess', _692 => _692.pageValue]), () => ( _optionalChain([subViewFeature, 'optionalAccess', _693 => _693.page]))), () => ( null));
    }
    drawMain(this.rootKlassRect, sizes.rect.width, sizes.rect.height, LIST_BRUSH_SVG_GRAPH.RECT);
    this.rectFocus.create({
      filterSeed: subSeed,
      filterPeak: [],
      tTrEndPts: subTrEndPts,
      layoutSt,
      isUiNoBrushSt: true,
      sweepExtentSt: sweepExtent[2]
    });
    drawLabel(
      this.rootKlassRect,
      subLabel != null ? `${subLabel} min` : null,
      "m/z",
      "Intensity"
    );
    drawDisplay(this.rootKlassRect, false);
  }
  // Seeds sweepExtent[0]/[1] with the same x-domain (via seedLcmsUnionExtentAct,
  // reusing the existing lcmsSyncX mirroring in updateZoom) whenever both are
  // still unset (before any zoom, or right after a zoom reset) OR still hold
  // exactly what we ourselves seeded last time — so a TIC polarity switch (a
  // different retention-time range, with sweepExtent untouched) keeps tracking
  // the data instead of freezing on the first-seeded domain, while a real user
  // zoom (sweepExtent no longer matching our last seed) is never overridden.
  // Skips seeding while either side has no data yet, rather than committing a
  // partial union that would get stuck once one side's data arrives late.
  //
  // Returns the union whenever it dispatches a new one, so the caller can use
  // it directly for the panes' create()/update() calls in this same render —
  // dispatching alone wouldn't reach this.props until the next render, and
  // building create()/update() from the still-stale (pre-dispatch) sweepExtent
  // would auto-fit each pane to only its own data for one visible frame.
  maybeSeedUnionXExtent(layoutSt, uvvisSeed, ticEntities) {
    const { uiSt, seedLcmsUnionExtentAct } = this.props;
    const sweepExtent = _optionalChain([uiSt, 'optionalAccess', _694 => _694.zoom, 'optionalAccess', _695 => _695.sweepExtent]);
    if (!Array.isArray(sweepExtent)) return null;
    const isOursOrUnset = (entry) => !_optionalChain([entry, 'optionalAccess', _696 => _696.xExtent]) || sameXExtent(entry.xExtent, this.lastSeededXExtent);
    if (!isOursOrUnset(sweepExtent[0]) || !isOursOrUnset(sweepExtent[1])) return null;
    const unionXExtent = computeLcmsUnionXExtent(layoutSt, uvvisSeed, ticEntities);
    if (!unionXExtent || sameXExtent(unionXExtent, this.lastSeededXExtent)) return null;
    this.lastSeededXExtent = unionXExtent;
    seedLcmsUnionExtentAct(unionXExtent);
    return unionXExtent;
  }
  extractUvvisView() {
    const { uvvisEntities, hplcMsSt } = this.props;
    if (!uvvisEntities || !uvvisEntities[0]) {
      return null;
    }
    const { features } = extractParams(uvvisEntities[0], null, null);
    let featuresArr = [];
    if (Array.isArray(features)) {
      featuresArr = features;
    } else if (features && typeof features === "object") {
      featuresArr = Object.values(features);
    }
    if (featuresArr.length === 0) {
      return null;
    }
    const { uvvis } = hplcMsSt;
    const { wavelengthIdx } = uvvis;
    if (wavelengthIdx < 0 || wavelengthIdx >= featuresArr.length) {
      return null;
    }
    return featuresArr[wavelengthIdx];
  }
  extractSubView() {
    const { uiSt, mzEntities, hplcMsSt } = this.props;
    const { polarity } = hplcMsSt.tic;
    const pickEntity = _optionalChain([mzEntities, 'optionalAccess', _697 => _697.find, 'call', _698 => _698((ent) => getLcMsInfo(ent).polarity === polarity)]) || _optionalChain([mzEntities, 'optionalAccess', _699 => _699[0]]);
    if (!pickEntity || !pickEntity.layout) return null;
    const { features } = extractParams(pickEntity, null, null);
    let featuresArr = [];
    if (Array.isArray(features)) featuresArr = features;
    else if (features && typeof features === "object") featuresArr = Object.values(features);
    if (featuresArr.length === 0) return null;
    const { subViewerAt } = uiSt;
    const pageValues = featuresArr.map((fe) => parseFeaturePageValue(fe)).filter((val) => Number.isFinite(val));
    if (pageValues.length === 0) return featuresArr[0];
    let requestedPageValue;
    if (subViewerAt != null && Number.isFinite(subViewerAt.x)) {
      requestedPageValue = subViewerAt.x;
    } else if (Number.isFinite(hplcMsSt.tic.currentPageValue)) {
      requestedPageValue = hplcMsSt.tic.currentPageValue;
    } else {
      requestedPageValue = pageValues[Math.floor(pageValues.length / 2)];
    }
    const closestPage = findClosest(pageValues, requestedPageValue);
    const selectFeature = featuresArr.find((fe) => {
      const value = parseFeaturePageValue(fe);
      return Number.isFinite(value) && Math.abs(value - closestPage) < 1e-9;
    });
    return selectFeature || featuresArr[0];
  }
  notifyHostOnSubViewerChange(prevProps) {
    const {
      uiSt,
      hplcMsSt,
      mzEntities,
      onLcmsPageRequest,
      updateCurrentPageValueAct
    } = this.props;
    const subViewerAt = _optionalChain([uiSt, 'optionalAccess', _700 => _700.subViewerAt]);
    if (!subViewerAt || !Number.isFinite(subViewerAt.x)) return;
    const prevSubViewerAt = _optionalChain([prevProps, 'optionalAccess', _701 => _701.uiSt, 'optionalAccess', _702 => _702.subViewerAt]);
    const sameClickAsBefore = prevSubViewerAt && Number.isFinite(prevSubViewerAt.x) && Math.abs(subViewerAt.x - prevSubViewerAt.x) < 1e-9 && Math.abs((_nullishCoalesce(subViewerAt.y, () => ( 0))) - (_nullishCoalesce(prevSubViewerAt.y, () => ( 0)))) < 1e-9;
    if (sameClickAsBefore) return;
    const { polarity } = hplcMsSt.tic;
    const pickEntity = _optionalChain([mzEntities, 'optionalAccess', _703 => _703.find, 'call', _704 => _704((ent) => getLcMsInfo(ent).polarity === polarity)]) || _optionalChain([mzEntities, 'optionalAccess', _705 => _705[0]]);
    if (!pickEntity || !pickEntity.layout) return;
    const { features } = extractParams(pickEntity, null, null);
    let featuresArr = [];
    if (Array.isArray(features)) featuresArr = features;
    else if (features && typeof features === "object") featuresArr = Object.values(features);
    const pageValues = featuresArr.map((fe) => parseFeaturePageValue(fe)).filter((val) => Number.isFinite(val));
    const requestedRt = subViewerAt.x;
    const matchesLoadedScan = pageValues.some((pv) => Math.abs(pv - requestedRt) < 1e-5);
    const needsRemoteFetch = !matchesLoadedScan;
    const exactFeature = featuresArr.find((fe) => {
      const value = parseFeaturePageValue(fe);
      return Number.isFinite(value) && Math.abs(value - requestedRt) < 1e-9;
    });
    const requestRetentionTime = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([exactFeature, 'optionalAccess', _706 => _706.pageSymbol]), () => ( _optionalChain([exactFeature, 'optionalAccess', _707 => _707.page]))), () => ( _optionalChain([exactFeature, 'optionalAccess', _708 => _708.pageValue]))), () => ( requestedRt));
    const persistedRt = needsRemoteFetch ? requestedRt : findClosest(pageValues, requestedRt);
    const prevPersistedRt = hplcMsSt.tic.currentPageValue;
    if (!Number.isFinite(prevPersistedRt) || Math.abs(persistedRt - prevPersistedRt) > 1e-5) {
      updateCurrentPageValueAct(persistedRt);
    }
    if (needsRemoteFetch && typeof onLcmsPageRequest === "function") {
      onLcmsPageRequest({
        retentionTime: requestRetentionTime,
        polarity,
        trigger: "user_click"
      });
    }
  }
  render() {
    const {
      classes = {},
      hplcMsSt,
      selectWavelengthAct,
      updateTicAct,
      selectCurveAct,
      feature,
      zoomInAct,
      uiSt,
      ticEntities,
      mzEntities,
      omitUvvisToolbarRow,
      onLcmsPageRequest
    } = this.props;
    const resolvedFeature = feature || {};
    const hasEdit = !!_optionalChain([resolvedFeature, 'optionalAccess', _709 => _709.data, 'optionalAccess', _710 => _710[0], 'optionalAccess', _711 => _711.x, 'optionalAccess', _712 => _712.length]);
    const isMsLoading = isLcmsMsPageLoading(mzEntities, hplcMsSt);
    const handleTicChanged = (event) => {
      const selectedPolarity = event.target.value;
      updateTicAct({ polarity: selectedPolarity });
      const targetEntity = _optionalChain([ticEntities, 'optionalAccess', _713 => _713.find, 'call', _714 => _714((ent) => getLcMsInfo(ent).polarity === selectedPolarity)]);
      if (_optionalChain([targetEntity, 'optionalAccess', _715 => _715.curveIdx]) !== void 0) {
        selectCurveAct(targetEntity.curveIdx);
      }
      const rt = _optionalChain([hplcMsSt, 'optionalAccess', _716 => _716.tic, 'optionalAccess', _717 => _717.currentPageValue]);
      if (typeof onLcmsPageRequest === "function") {
        onLcmsPageRequest({
          retentionTime: Number.isFinite(rt) ? rt : void 0,
          polarity: selectedPolarity,
          trigger: "tic_polarity"
        });
      }
    };
    const handleWavelengthChange = (event) => {
      selectWavelengthAct(event);
    };
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        className: `${LIST_HOST_HOOK_CLASS.LCMS_STACK} ${classes.lcMsStackRoot}`,
        children: [
          omitUvvisToolbarRow ? null : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarRow, children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarLeft, children: [
              zoomView(classes, 0, uiSt, zoomInAct),
              wavelengthSelect2(classes, hplcMsSt, handleWavelengthChange),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, integration_default, {}),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, peak_default, { feature: resolvedFeature }),
              (() => {
                const hist = _optionalChain([hplcMsSt, 'optionalAccess', _718 => _718.uvvisEditHistory]) || { past: [], future: [] };
                const canUndo = hist.past && hist.past.length > 0;
                const canRedo = hist.future && hist.future.length > 0;
                return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, style: { display: "inline-flex", alignItems: "center" }, children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Undo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                    MuButton,
                    {
                      className: "btn-sv-bar-uvvis-undo",
                      disabled: !canUndo,
                      onClick: this.handleUvvisUndo,
                      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Undo2.default, { className: classes.icon })
                    }
                  ) }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Redo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                    MuButton,
                    {
                      className: "btn-sv-bar-uvvis-redo",
                      disabled: !canRedo,
                      onClick: this.handleUvvisRedo,
                      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Redo2.default, { className: classes.icon })
                    }
                  ) })
                ] });
              })()
            ] }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarRight })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_ROOT_SVG_GRAPH.LINE, ref: this.lineRef }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarRow, children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarLeft, children: [
              zoomView(classes, 1, uiSt, zoomInAct),
              ticSelect(classes, hplcMsSt, handleTicChanged),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { display: "inline-flex" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, peak_group_default, { feature: resolvedFeature, graphIndex: 1 }) })
            ] }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarRight })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_ROOT_SVG_GRAPH.MULTI, ref: this.multiRef }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarRow, children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.lcMsToolbarLeft, children: [
              zoomView(classes, 2, uiSt, zoomInAct),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, r03_threshold_default, { feature: resolvedFeature, hasEdit })
            ] }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsToolbarRight })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `${LIST_HOST_HOOK_CLASS.LCMS_GRAPH_PANEL} ${classes.lcMsGraphPanel}`, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_ROOT_SVG_GRAPH.RECT, ref: this.rectRef }),
            isMsLoading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "div",
              {
                className: classes.lcMsLoadingOverlay,
                "data-testid": "lcms-ms-loading",
                "aria-label": "Loading MS spectrum",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.lcMsLoadingIndicator, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.CircularProgress, { size: 28 }) })
              }
            ) : null
          ] })
        ]
      }
    );
  }
};
ViewerLineRect.defaultProps = {
  feature: {},
  isHidden: false,
  omitUvvisToolbarRow: false,
  onLcmsPageRequest: null
};
var mapStateToProps40 = (state, props) => ({
  curveSt: state.curve,
  tTrEndPts: ToThresEndPts(state, props),
  isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
  isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
  uiSt: state.ui,
  layoutSt: state.layout,
  hplcMsSt: state.hplcMs,
  editPeakSt: state.editPeak.present,
  integrationSt: state.integration.present,
  sweepExtentSt: state.ui.sweepExtent
});
var mapDispatchToProps37 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  resetAllAct: resetAll5,
  clickUiTargetAct: clickUiTarget2,
  selectUiSweepAct: selectUiSweep2,
  scrollUiWheelAct: scrollUiWheel2,
  selectWavelengthAct: selectWavelength,
  updateTicAct: changeTic,
  selectCurveAct: selectCurve,
  zoomInAct: setUiSweepType,
  updateCurrentPageValueAct: updateCurrentPageValue2,
  uvvisUndoAct: uvvisUndo2,
  uvvisRedoAct: uvvisRedo2,
  seedLcmsUnionExtentAct: seedLcmsUnionExtent
}, dispatch);
var d3_line_rect_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps40, mapDispatchToProps37),
  with_styles_default(styles33)
)(ViewerLineRect);

// src/components/lc_ms_uv_tools_bar.tsx











var styles34 = () => Object.assign(
  {},
  commonStyle
);
var zoomView2 = (classes, graphIndex, uiSt, zoomInAct) => {
  const onSweepZoomIn = () => {
    zoomInAct({
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN
    });
  };
  const onSweepZoomReset = () => {
    zoomInAct({
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMRESET
    });
    zoomInAct({
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN
    });
  };
  const { zoom } = uiSt;
  const { sweepTypes } = zoom;
  const isZoomFocus = sweepTypes[graphIndex] === LIST_UI_SWEEP_TYPE.ZOOMIN;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, "data-testid": "Zoom", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Zoom In" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: _classnames2.default.call(void 0, 
          focusStyle(isZoomFocus, classes),
          "btn-sv-bar-zoomin"
        ),
        onClick: onSweepZoomIn,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _ZoomInOutlined2.default, { className: _classnames2.default.call(void 0, classes.icon, classes.iconWp) })
      }
    ) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Reset Zoom" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MuButton,
      {
        className: "btn-sv-bar-zoomreset",
        onClick: onSweepZoomReset,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _FindReplaceOutlined2.default, { className: classes.icon })
      }
    ) })
  ] });
};
var wavelengthSelect3 = (classes, hplcMsSt, updateWavelengthAct) => wavelengthSelect_default(classes, hplcMsSt, updateWavelengthAct, {
  labelId: "lcms-select-wavelength-label",
  label: "Wavelength (nm)"
});
var LcMsUvToolsBar = ({
  classes = {},
  uiSt,
  hplcMsSt,
  feature,
  zoomInAct,
  selectWavelengthAct,
  uvvisUndoAct,
  uvvisRedoAct
}) => {
  const handleWavelengthChange = (event) => {
    selectWavelengthAct(event);
  };
  const hist = _optionalChain([hplcMsSt, 'optionalAccess', _719 => _719.uvvisEditHistory]) || { past: [], future: [] };
  const canUndo = hist.past && hist.past.length > 0;
  const canRedo = hist.future && hist.future.length > 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    zoomView2(classes, 0, uiSt, zoomInAct),
    wavelengthSelect3(classes, hplcMsSt, handleWavelengthChange),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, integration_default, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, peak_default, { feature: feature || {} }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: classes.group, style: { display: "inline-flex", alignItems: "center" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Undo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        MuButton,
        {
          className: "btn-sv-bar-uvvis-undo",
          disabled: !canUndo,
          onClick: () => uvvisUndoAct(),
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Undo2.default, { className: classes.icon })
        }
      ) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Tooltip, { title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "txt-sv-tp", children: "Redo" }), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        MuButton,
        {
          className: "btn-sv-bar-uvvis-redo",
          disabled: !canRedo,
          onClick: () => uvvisRedoAct(),
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Redo2.default, { className: classes.icon })
        }
      ) })
    ] })
  ] });
};
var mapStateToProps41 = (state) => {
  const { curveIdx, listCurves } = state.curve;
  const entity = listCurves[curveIdx];
  const displayFeature = _optionalChain([entity, 'optionalAccess', _720 => _720.feature]) || _optionalChain([listCurves, 'access', _721 => _721[0], 'optionalAccess', _722 => _722.feature]) || _optionalChain([listCurves, 'access', _723 => _723[0], 'optionalAccess', _724 => _724.features, 'optionalAccess', _725 => _725[0]]) || {};
  return {
    uiSt: state.ui,
    hplcMsSt: state.hplcMs,
    feature: displayFeature
  };
};
var mapDispatchToProps38 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  zoomInAct: setUiSweepType,
  selectWavelengthAct: selectWavelength,
  uvvisUndoAct: uvvisUndo2,
  uvvisRedoAct: uvvisRedo2
}, dispatch);
var lc_ms_uv_tools_bar_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps41, mapDispatchToProps38),
  with_styles_default(styles34)
)(LcMsUvToolsBar);

// src/components/hplc_viewer.tsx

var styles35 = () => ({
  root: {
    flexGrow: 1
  },
  appBar: {
    backgroundColor: "#fff",
    boxShadow: "none"
  },
  tabLabel: {
    fontSize: "14px"
  }
});
var TypedPanelViewer2 = panel_default;
var HPLCViewer = class extends _react2.default.Component {
  // eslint-disable-line
  
  render() {
    const {
      classes = {},
      curveState,
      operations,
      entityFileNames,
      entities,
      userManualLink,
      molSvg = "",
      theoryMass,
      integrationState,
      hplcMsState,
      descriptions,
      canChangeDescription,
      onDescriptionChanged,
      editorOnly,
      forecast,
      onLcmsPageRequest
    } = this.props;
    if (!entities || entities.length === 0) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
    const { curveIdx } = curveState;
    const entity = entities[curveIdx];
    if (!entity) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {});
    const { feature, topic } = entity || {};
    const { ticEntities, uvvisEntities, mzEntities } = splitAndReindexEntities(entities);
    const displayFeature = feature || _optionalChain([entities, 'access', _726 => _726[0], 'optionalAccess', _727 => _727.feature]) || _optionalChain([entities, 'access', _728 => _728[0], 'optionalAccess', _729 => _729.features, 'optionalAccess', _730 => _730[0]]) || {};
    const hasEdit = !!_optionalChain([displayFeature, 'optionalAccess', _731 => _731.data, 'optionalAccess', _732 => _732[0], 'optionalAccess', _733 => _733.x, 'optionalAccess', _734 => _734.length]);
    const { integrations } = integrationState;
    const currentIntegration = integrations[curveIdx];
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.root, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        cmd_bar_default,
        {
          feature: displayFeature,
          hasEdit,
          forecast: forecast || {},
          operations,
          editorOnly,
          hideThreshold: true,
          hideMainEditTools: true,
          prependLcMsToolbar: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, lc_ms_uv_tools_bar_default, {})
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: LIST_HOST_HOOK_CLASS.EDITOR_ROOT, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _material.Grid, { container: true, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 9, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          d3_line_rect_default,
          {
            ticEntities,
            uvvisEntities,
            mzEntities,
            topic,
            xLabel: _optionalChain([displayFeature, 'optionalAccess', _735 => _735.xUnit]) || "",
            yLabel: _optionalChain([displayFeature, 'optionalAccess', _736 => _736.yUnit]) || "",
            feature: displayFeature,
            jcampIdx: curveIdx,
            hplcMsSt: hplcMsState,
            isHidden: false,
            omitUvvisToolbarRow: true,
            onLcmsPageRequest
          }
        ) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Grid, { item: true, xs: 3, ...{ align: "center" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          TypedPanelViewer2,
          {
            entities,
            jcampIdx: curveIdx,
            entityFileNames,
            userManualLink,
            feature: displayFeature,
            molSvg,
            theoryMass,
            descriptions,
            integration: currentIntegration,
            canChangeDescription,
            onDescriptionChanged,
            editorOnly
          }
        ) })
      ] }) })
    ] });
  }
};
HPLCViewer.defaultProps = {
  entityFileNames: [],
  molSvg: "",
  cLabel: "",
  xLabel: "",
  yLabel: "",
  entities: [],
  forecast: {},
  onDescriptionChanged: () => {
  },
  onLcmsPageRequest: null
};
var mapStateToProps42 = (state) => ({
  curveState: state.curve,
  entities: state.curve.listCurves,
  integrationState: state.integration.present,
  hplcMsState: state.hplcMs
});
var hplc_viewer_default = _redux.compose.call(void 0, 
  _reactredux.connect.call(void 0, mapStateToProps42),
  with_styles_default(styles35)
)(HPLCViewer);

// src/layer_init.tsx

var hasActiveZoom2 = (sweepExtent) => {
  if (!sweepExtent) return false;
  return !!(sweepExtent.xExtent || sweepExtent.yExtent);
};
var styles36 = () => ({});
var isUnrecognized = (entity) => !_optionalChain([entity, 'optionalAccess', _737 => _737.layout]) || format_default.isPlainLayout(entity.layout);
var datasetIdOf = (entity) => _nullishCoalesce(_nullishCoalesce(_optionalChain([entity, 'optionalAccess', _738 => _738.idDt]), () => ( _optionalChain([entity, 'optionalAccess', _739 => _739.id]))), () => ( _optionalChain([entity, 'optionalAccess', _740 => _740.datasetId])));
var sameDatasetAs = (prevEntity, entity) => {
  const prevId = datasetIdOf(prevEntity);
  const nextId = datasetIdOf(entity);
  return prevId == null || nextId == null || prevId === nextId;
};
var requestsInvertedY = (entity) => {
  const { features } = entity || {};
  const list = Array.isArray(features) ? features : [_optionalChain([features, 'optionalAccess', _741 => _741.editPeak]), _optionalChain([features, 'optionalAccess', _742 => _742.autoPeak]), _optionalChain([features, 'optionalAccess', _743 => _743[0]])];
  return list.some((feature) => _optionalChain([feature, 'optionalAccess', _744 => _744.invertedY]) === true);
};
var LayerInit = class extends _react2.default.Component {
  constructor(props) {
    super(props);
    const { sweepExtent, restoreSweepExtentAct } = props;
    if (hasActiveZoom2(sweepExtent)) {
      restoreSweepExtentAct(sweepExtent);
    } else {
      restoreSweepExtentAct({ xExtent: false, yExtent: false });
    }
    this.normChange = this.normChange.bind(this);
    this.execReset = this.execReset.bind(this);
    this.initReducer = this.initReducer.bind(this);
    this.updateOthers = this.updateOthers.bind(this);
    this.updateMultiEntities = this.updateMultiEntities.bind(this);
  }
  componentDidMount() {
    this.execReset();
    this.initReducer();
    this.updateOthers();
    this.updateMultiEntities(true);
  }
  componentDidUpdate(prevProps) {
    const {
      others,
      multiEntities,
      entity,
      operations
    } = this.props;
    const entityChanged = entitySignature(prevProps.entity) !== entitySignature(entity);
    this.normChange(prevProps, entityChanged);
    if (prevProps.operations !== operations || entityChanged) {
      this.initReducer();
    }
    if (prevProps.others !== others) {
      this.updateOthers();
    }
    if (multiEntitiesSignature(prevProps.multiEntities) !== multiEntitiesSignature(multiEntities) || entityChanged) {
      this.updateMultiEntities(false);
    }
  }
  normChange(prevProps, entityChanged) {
    const { entity, multiEntities, clearHplcMsStateAct } = this.props;
    if (entityChanged) {
      const prevIsLcms = format_default.isLCMsLayout(_optionalChain([prevProps, 'access', _745 => _745.entity, 'optionalAccess', _746 => _746.layout]));
      const nextIsLcms = format_default.isLCMsLayout(_optionalChain([entity, 'optionalAccess', _747 => _747.layout]));
      const lcmsSessionActive = prevIsLcms && nextIsLcms && Array.isArray(multiEntities) && isLcMsGroup(multiEntities);
      if ((prevIsLcms || nextIsLcms) && !lcmsSessionActive) {
        const prevSig = entitySignature(prevProps.entity);
        const nextSig = entitySignature(entity);
        if (prevSig !== nextSig) {
          clearHplcMsStateAct();
        }
      }
      this.execReset(prevProps.entity);
    }
  }
  execReset(prevEntity = null) {
    const {
      entity,
      layoutSt,
      updateMetaPeaksAct,
      resetInitCommonAct,
      resetInitMsAct,
      resetInitNmrAct,
      resetInitCommonWithIntergationAct,
      resetDetectorAct,
      updateDSCMetaDataAct,
      resetMultiplicityAct,
      updateLayoutAct,
      seedInvertYAct
    } = this.props;
    if (!entity) return;
    resetInitCommonAct();
    resetDetectorAct();
    const { features = {} } = entity;
    const sameDataset = sameDatasetAs(prevEntity, entity);
    let { layout } = entity;
    if (isUnrecognized(entity)) {
      const keepCurrent = prevEntity && isUnrecognized(prevEntity) && sameDataset;
      layout = keepCurrent ? layoutSt : LIST_LAYOUT.PLAIN;
    }
    updateLayoutAct(layout);
    const invertY = requestsInvertedY(entity);
    const keepInvertY = prevEntity && sameDataset && requestsInvertedY(prevEntity) === invertY;
    if (!keepInvertY) seedInvertYAct(invertY);
    if (format_default.isMsLayout(layout)) {
      const autoPeak = features.autoPeak || features[0];
      const editPeak = features.editPeak || features[0];
      const baseFeat = editPeak || autoPeak;
      resetInitMsAct(baseFeat);
    } else if (format_default.isNmrLayout(layout)) {
      const { integration, multiplicity, simulation } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration,
        multiplicity,
        simulation
      });
    } else if (format_default.isHplcUvVisLayout(layout)) {
      const { integration } = features;
      updateMetaPeaksAct(entity);
      resetInitCommonWithIntergationAct({
        integration
      });
    } else if (format_default.isDSCLayout(layout)) {
      const { dscMetaData } = features;
      updateDSCMetaDataAct(dscMetaData);
    } else if (format_default.isPlainLayout(layout)) {
      const { integration, multiplicity, simulation } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration,
        multiplicity,
        simulation
      });
      updateDSCMetaDataAct(void 0);
    }
    if (!format_default.isNmrLayout(layout) && !format_default.isPlainLayout(layout)) {
      resetMultiplicityAct();
    }
  }
  initReducer() {
    const { operations, updateOperationAct } = this.props;
    if (Array.isArray(operations) && operations.length > 0) {
      updateOperationAct(operations[0]);
    }
  }
  updateOthers() {
    const { others, addOthersAct } = this.props;
    if (others) {
      addOthersAct(others);
    }
  }
  // SET_ALL_CURVES's payload is always the array of entities: several reducers read it as
  // one. On mount, the host's `curveIdx` prop rides along in `meta`, next to the LC/MS hints.
  buildSetAllCurvesMeta(isInitial, extraMeta) {
    const { curveIdx } = this.props;
    const meta = { ...extraMeta || {} };
    if (isInitial && Number.isFinite(curveIdx)) meta.curveIdx = curveIdx;
    return Object.keys(meta).length ? meta : void 0;
  }
  updateMultiEntities(isInitial = false) {
    const { multiEntities, setAllCurvesAct, entity } = this.props;
    if (!entity) return;
    const lcmsCurveMeta = () => {
      const uvvisFromMulti = Array.isArray(multiEntities) ? multiEntities.find((e) => getLcMsInfo(e).kind === "uvvis") : null;
      const mzFromMulti = Array.isArray(multiEntities) ? multiEntities.find((e) => getLcMsInfo(e).kind === "mz") : null;
      const idDt = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([uvvisFromMulti, 'optionalAccess', _748 => _748.idDt]), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _749 => _749.id]))), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _750 => _750.datasetId]))), () => ( _optionalChain([entity, 'optionalAccess', _751 => _751.idDt]))), () => ( _optionalChain([entity, 'optionalAccess', _752 => _752.id]))), () => ( _optionalChain([entity, 'optionalAccess', _753 => _753.datasetId]))), () => ( null));
      const lcmsUvvisWavelength = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([entity, 'optionalAccess', _754 => _754.lcms_uvvis_wavelength]), () => ( _optionalChain([entity, 'optionalAccess', _755 => _755.lcmsUvvisWavelength]))), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _756 => _756.lcms_uvvis_wavelength]))), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _757 => _757.lcmsUvvisWavelength])));
      const lcmsMzPage = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([entity, 'optionalAccess', _758 => _758.lcms_mz_page]), () => ( _optionalChain([entity, 'optionalAccess', _759 => _759.lcmsMzPage]))), () => ( _optionalChain([mzFromMulti, 'optionalAccess', _760 => _760.lcms_mz_page]))), () => ( _optionalChain([mzFromMulti, 'optionalAccess', _761 => _761.lcmsMzPage]))), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _762 => _762.lcms_mz_page]))), () => ( _optionalChain([uvvisFromMulti, 'optionalAccess', _763 => _763.lcmsMzPage])));
      const mzInfo = mzFromMulti ? getLcMsInfo(mzFromMulti) : null;
      const lcmsPolarity = _nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_nullishCoalesce(_optionalChain([entity, 'optionalAccess', _764 => _764.lcms_polarity]), () => ( _optionalChain([entity, 'optionalAccess', _765 => _765.lcmsPolarity]))), () => ( _optionalChain([entity, 'optionalAccess', _766 => _766.ticPolarity]))), () => ( _optionalChain([mzFromMulti, 'optionalAccess', _767 => _767.lcms_polarity]))), () => ( _optionalChain([mzFromMulti, 'optionalAccess', _768 => _768.lcmsPolarity]))), () => ( (_optionalChain([mzInfo, 'optionalAccess', _769 => _769.kind]) === "mz" ? mzInfo.polarity : null)));
      const out = {};
      if (idDt != null) out.idDt = idDt;
      if (lcmsUvvisWavelength != null && lcmsUvvisWavelength !== "") {
        out.lcmsUvvisWavelength = lcmsUvvisWavelength;
      }
      if (lcmsMzPage != null && lcmsMzPage !== "") {
        out.lcmsMzPage = lcmsMzPage;
      }
      if (lcmsPolarity != null && lcmsPolarity !== "") {
        out.lcmsPolarity = lcmsPolarity;
      }
      return Object.keys(out).length ? out : void 0;
    };
    const isMultiSpectra = Array.isArray(multiEntities) && multiEntities.length > 1;
    if (isMultiSpectra) {
      const meta = format_default.isLCMsLayout(entity.layout) ? lcmsCurveMeta() : void 0;
      setAllCurvesAct(
        reconcileLcMsTimeAxes(multiEntities),
        this.buildSetAllCurvesMeta(isInitial, meta)
      );
      return;
    }
    if (format_default.isLCMsLayout(entity.layout)) {
      const entities = Array.isArray(multiEntities) && multiEntities.length > 0 ? multiEntities : [entity];
      setAllCurvesAct(
        reconcileLcMsTimeAxes(entities),
        this.buildSetAllCurvesMeta(isInitial, lcmsCurveMeta())
      );
      return;
    }
    if (format_default.isCyclicVoltaLayout(entity.layout)) {
      const entities = Array.isArray(multiEntities) && multiEntities.length > 0 ? multiEntities : [entity];
      setAllCurvesAct(entities, this.buildSetAllCurvesMeta(isInitial));
      return;
    }
    setAllCurvesAct(false);
  }
  render() {
    const {
      entity,
      cLabel,
      xLabel,
      yLabel,
      forecast,
      operations,
      descriptions,
      molSvg,
      editorOnly,
      exactMass,
      canChangeDescription,
      onDescriptionChanged,
      multiEntities,
      entityFileNames,
      userManualLink,
      onLcmsPageRequest
    } = this.props;
    const { layout } = entity;
    const hasMultiEntities = Array.isArray(multiEntities) && multiEntities.length > 0;
    const hasLcmsEntity = hasMultiEntities && multiEntities.some((multiEntity) => format_default.isLCMsLayout(_optionalChain([multiEntity, 'optionalAccess', _770 => _770.layout])));
    const isDetectedLcmsGroup = hasLcmsEntity && isLcMsGroup(multiEntities);
    const isLcms = hasMultiEntities ? isDetectedLcmsGroup : format_default.isLCMsLayout(layout);
    const target = isLcms ? null : entity.spectra && Array.isArray(entity.spectra) && entity.spectra[0] || null;
    const xxLabel = !xLabel && xLabel === "" && target && target.xUnit ? `X (${target.xUnit})` : xLabel;
    const yyLabel = !yLabel && yLabel === "" && target && target.yUnit ? `Y (${target.yUnit})` : yLabel;
    const isMultiSpectra = Array.isArray(multiEntities) && multiEntities.length > 1;
    if (isLcms) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        hplc_viewer_default,
        {
          entityFileNames,
          userManualLink,
          molSvg,
          forecast,
          operations,
          descriptions,
          canChangeDescription,
          onDescriptionChanged,
          editorOnly,
          onLcmsPageRequest
        }
      );
    }
    if (isMultiSpectra) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        multi_jcamps_viewer_default,
        {
          multiEntities,
          entityFileNames,
          userManualLink,
          molSvg,
          exactMass,
          forecast,
          editorOnly,
          operations,
          descriptions,
          canChangeDescription,
          onDescriptionChanged
        }
      );
    }
    if (format_default.isCyclicVoltaLayout(layout)) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        multi_jcamps_viewer_default,
        {
          multiEntities: [entity],
          entityFileNames,
          userManualLink,
          molSvg,
          exactMass,
          forecast,
          editorOnly,
          operations,
          descriptions,
          canChangeDescription,
          onDescriptionChanged
        }
      );
    }
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      layer_prism_default,
      {
        entity,
        cLabel,
        xLabel: xxLabel,
        yLabel: yyLabel,
        forecast,
        operations,
        descriptions,
        molSvg,
        editorOnly,
        exactMass,
        entityFileNames,
        userManualLink,
        canChangeDescription,
        onDescriptionChanged
      }
    );
  }
};
var mapStateToProps43 = (state) => ({
  layoutSt: state.layout
});
var mapDispatchToProps39 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  resetInitCommonAct: resetInitCommon2,
  resetInitNmrAct: resetInitNmr3,
  resetInitMsAct: resetInitMs,
  resetInitCommonWithIntergationAct: resetInitCommonWithIntergation2,
  resetDetectorAct: resetDetector,
  resetMultiplicityAct: resetMultiplicity,
  updateOperationAct: updateOperation2,
  updateLayoutAct: updateLayout,
  seedInvertYAct: seedInvertY,
  updateMetaPeaksAct: updateMetaPeaks2,
  addOthersAct: addOthers2,
  setAllCurvesAct: setAllCurves2,
  updateDSCMetaDataAct: updateDSCMetaData,
  clearHplcMsStateAct: clearHplcMsState,
  restoreSweepExtentAct: restoreSweepExtent
}, dispatch);
LayerInit.defaultProps = {
  multiEntities: void 0,
  curveIdx: void 0,
  sweepExtent: void 0,
  onLcmsPageRequest: null
};
var layer_init_default = _reactredux.connect.call(void 0, mapStateToProps43, mapDispatchToProps39)(with_styles_default(styles36)(LayerInit));

// src/helpers/integration_jcamp.ts
var formatNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? String(num) : "0";
};
var serializeObservedIntegrals = (stack, refArea, layout) => {
  const safeRefArea = Number.isFinite(refArea) && refArea !== 0 ? refArea : 1;
  const includeAbsoluteArea = format_default.isHplcUvVisLayout(layout);
  const lines = stack.map((item) => {
    const xL = formatNumber(item.xL);
    const xU = formatNumber(item.xU);
    const area3 = formatNumber(item.area / safeRefArea);
    if (includeAbsoluteArea) {
      return `${xL}, ${xU}, ${area3}, ${formatNumber(item.absoluteArea)}`;
    }
    return `${xL}, ${xU}, ${area3}`;
  });
  return `(X Y Z)
${lines.join("\n")}`;
};
var serializeObservedIntegralGroups = (stack) => {
  const rows = stack.reduce((acc, item, idx) => {
    const groupId = item && item.visualSplitGroupId;
    if (groupId) acc.push(`${idx}, ${groupId}`);
    return acc;
  }, []);
  if (rows.length === 0) return null;
  return `(X Y)
${rows.join("\n")}`;
};
var serializeIntegrationRecords = (integration, layout) => {
  if (!integration || !Array.isArray(integration.stack) || integration.stack.length === 0) {
    return {};
  }
  const { stack, refArea = 1, refFactor = 1 } = integration;
  const records = {
    $OBSERVEDINTEGRALS: serializeObservedIntegrals(stack, refArea, layout),
    $CSITAREA: formatNumber(refArea),
    $CSITFACTOR: formatNumber(refFactor)
  };
  if (format_default.isHplcUvVisLayout(layout)) {
    const groups = serializeObservedIntegralGroups(stack);
    if (groups) records.$OBSERVEDINTEGRALSGROUPS = groups;
  }
  return records;
};

// src/fn.ts
var FN = Object.assign(
  {},
  format_default,
  {
    ExtractJcamp,
    buildLcmsMsPageJcamp,
    ToXY,
    LIST_LAYOUT,
    CalcMpyCenter: calcMpyCenter,
    CarbonFeatures: carbonFeatures,
    serializeIntegrationRecords
  }
);
var fn_default = FN;

// src/app.tsx

var sagaMiddleware = _reduxsaga2.default.call(void 0, );
var middlewares = [sagaMiddleware];
var store = _redux.compose.call(void 0, 
  _redux.applyMiddleware.call(void 0, ...middlewares)
)((0, _redux.createStore))(reducers_default);
try {
  sagaMiddleware.run(rootSaga);
} catch (error2) {
  console.error("[SpectraEditor] Failed to start sagas", error2);
}
var ensureQuillDelta = (descs) => {
  const isArr = Array.isArray(descs);
  return isArr ? descs : [{ insert: descs }];
};
var DEFAULT_OTHERS = { others: [], addOthersCb: false };
var DEFAULT_OPERATIONS = [];
var DEFAULT_FORECAST = {};
var DEFAULT_DESCRIPTIONS = [];
var DEFAULT_MULTI_ENTITIES = [];
var DEFAULT_MULTI_MOL_SVGS = [];
var DEFAULT_ENTITY_FILE_NAMES = [];
var DEFAULT_USER_MANUAL_LINK = {};
var SpectraEditor = ({
  entity,
  others = DEFAULT_OTHERS,
  cLabel = "",
  xLabel = "",
  yLabel = "",
  operations = DEFAULT_OPERATIONS,
  forecast = DEFAULT_FORECAST,
  molSvg = "",
  editorOnly = false,
  descriptions = DEFAULT_DESCRIPTIONS,
  exactMass = "",
  canChangeDescription = false,
  onDescriptionChanged,
  multiEntities = DEFAULT_MULTI_ENTITIES,
  multiMolSvgs = DEFAULT_MULTI_MOL_SVGS,
  entityFileNames = DEFAULT_ENTITY_FILE_NAMES,
  userManualLink = DEFAULT_USER_MANUAL_LINK,
  curveIdx,
  sweepExtent,
  onLcmsPageRequest = null
}) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _reactredux.Provider, { store, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.StyledEngineProvider, { injectFirst: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  layer_init_default,
  {
    entity,
    multiEntities,
    curveIdx,
    sweepExtent,
    entityFileNames,
    userManualLink,
    others,
    cLabel,
    xLabel,
    yLabel,
    forecast,
    operations,
    descriptions: ensureQuillDelta(descriptions),
    molSvg,
    multiMolSvgs,
    editorOnly,
    exactMass,
    canChangeDescription,
    onDescriptionChanged,
    onLcmsPageRequest
  }
) }) });







exports.LIST_HOST_HOOK_CLASS = LIST_HOST_HOOK_CLASS; exports.with_styles_default = with_styles_default; exports.fn_default = fn_default; exports.store = store; exports.SpectraEditor = SpectraEditor;
