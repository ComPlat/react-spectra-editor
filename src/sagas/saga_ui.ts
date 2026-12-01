import { put, takeEvery, select } from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';

import {
  UI, EDITPEAK, SHIFT, INTEGRATION, MULTIPLICITY, CYCLIC_VOLTA_METRY, HPLC_MS,
} from '../constants/action_type';
import { LIST_UI_SWEEP_TYPE } from '../constants/list_ui';
import { LIST_LAYOUT } from '../constants/list_layout';
import { LIST_BRUSH_SVG_GRAPH } from '../constants/list_graph';
import {
  lcmsHandleSelectZoomIn,
  lcmsHandleSelectZoomReset,
  lcmsHandleIntegrationAdd,
  lcmsHandlePeakDelete,
  lcmsHandleIntegrationRm,
} from './saga_lcms_ui';
import type { AnyRecord, AppAction, RootState } from '../types/index';

export interface ShouldDisplayLcmsSubViewerParams {
  isLcmsLayout: boolean;
  payload?: AnyRecord | null;
  sourceHint?: string | null;
  uiSweepType: string;
}

const getUiState = (state: RootState): AnyRecord => state.ui;
const getCurveState = (state: RootState): AnyRecord => state.curve;
const getHplcMsState = (state: RootState): AnyRecord => state.hplcMs;
const getSubViewZoomActionType = (): string => (
  UI.SWEEP.SELECT_ZOOMIN_SUBVIEW || UI.SWEEP.SELECT_ZOOMIN
);

const calcPeaks = (payload: AnyRecord): AnyRecord[] => {
  const { xExtent, yExtent, dataPks } = payload;
  if (!dataPks) return [];
  const { xL, xU } = xExtent;
  const { yL, yU } = yExtent;
  const peaks = dataPks.filter((p: AnyRecord) => xL <= p.x && p.x <= xU && yL <= p.y && p.y <= yU);
  return peaks;
};

const getLayoutState = (state: RootState): string => state.layout;

function* selectUiSweep(action: AppAction): Generator<unknown, null, any> {
  const uiState = yield select(getUiState);
  const { sweepType, zoom } = uiState;
  const { payload } = action;

  const curveState = yield select(getCurveState);
  const { curveIdx } = curveState;

  const hplcMsState = yield select(getHplcMsState);
  const { uvvis } = hplcMsState;
  const layoutState = yield select(getLayoutState);

  switch (sweepType) {
    case LIST_UI_SWEEP_TYPE.ZOOMIN:
      if (layoutState === LIST_LAYOUT.LC_MS && uvvis.listWaveLength) {
        yield* lcmsHandleSelectZoomIn({ payload, zoom });
      } else {
        yield put({
          type: UI.SWEEP.SELECT_ZOOMIN,
          payload,
        });
      }
      break;
    case LIST_UI_SWEEP_TYPE.ZOOMRESET:
      if (layoutState === LIST_LAYOUT.LC_MS
        && (payload?.graphIndex === 0 || payload?.graphIndex === 1)) {
        yield* lcmsHandleSelectZoomReset();
      } else {
        yield put({
          type: UI.SWEEP.SELECT_ZOOMRESET,
          payload,
        });
      }
      break;
    case LIST_UI_SWEEP_TYPE.INTEGRATION_ADD: {
      if (uvvis.selectedWaveLength && layoutState === LIST_LAYOUT.LC_MS) {
        yield* lcmsHandleIntegrationAdd({ uvvis, payload });
      } else {
        yield put({
          type: UI.SWEEP.SELECT_INTEGRATION,
          payload: { newData: payload, curveIdx },
        });
      }
      break;
    }
    case LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD: {
      const peaks = calcPeaks(payload); // eslint-disable-line
      if (peaks.length === 0) { break; }
      const newPayload = { ...payload, peaks }; // eslint-disable-line

      yield put({
        type: UI.SWEEP.SELECT_INTEGRATION,
        payload: { newData: newPayload, curveIdx },
      });
      yield put({
        type: UI.SWEEP.SELECT_MULTIPLICITY,
        payload: { newData: newPayload, curveIdx },
      });
      break;
    }
    default:
      break;
  }
  return null;
}

function* scrollUiWheel(action: AppAction): Generator<unknown, void, any> {
  const layoutState = yield select(getLayoutState);
  const { payload } = action;
  if (!payload?.xExtent || !payload?.yExtent) return;
  const {
    xExtent, yExtent, direction, brushClass,
  } = payload;
  const { yL, yU } = yExtent;
  const [yeL, yeU] = [yL + (yU - yL) * 0.1, yU - (yU - yL) * 0.1];
  const scale = direction ? 0.8 : 1.25;
  let nextExtent: AnyRecord = { xExtent: false, yExtent: false };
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
    yield put({
      type: getSubViewZoomActionType(),
      payload: nextExtent,
    });
  } else {
    yield put({
      type: UI.SWEEP.SELECT_ZOOMIN,
      payload: nextExtent,
    });
  }
}

const getUiSweepType = (state: RootState): string => state.ui.sweepType;

export const shouldDisplayLcmsSubViewerAt = ({
  isLcmsLayout,
  payload,
  sourceHint,
  uiSweepType,
}: ShouldDisplayLcmsSubViewerParams): boolean => (
  isLcmsLayout
  && sourceHint === 'lcms_tic'
  && Number.isFinite(payload?.x)
  && ([
    LIST_UI_SWEEP_TYPE.ZOOMIN,
    LIST_UI_SWEEP_TYPE.ZOOMRESET,
    LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT,
  ] as readonly string[]).includes(uiSweepType)
);

function* clickUiTarget(action: AppAction): Generator<unknown, void, any> {
  const {
    payload, onPeak, voltammetryPeakIdx, onPecker, sourceHint, jcampIdx,
  } = action;
  const uiSweepType = yield select(getUiSweepType);

  const curveState = yield select(getCurveState);
  const { curveIdx } = curveState;
  const targetCurveIdx = Number.isFinite(jcampIdx) ? jcampIdx : curveIdx;

  const hplcMsState = yield select(getHplcMsState);
  const { uvvis } = hplcMsState;
  const isLcmsLayout = (yield select(getLayoutState)) === LIST_LAYOUT.LC_MS;

  if (shouldDisplayLcmsSubViewerAt({
    isLcmsLayout,
    payload,
    sourceHint,
    uiSweepType,
  })) {
    yield put({
      type: UI.SUB_VIEWER.DISPLAY_VIEWER_AT,
      payload,
    });
    return;
  }

  if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_ADD && !onPeak) {
    if (isLcmsLayout) {
      const spectrumId = hplcMsState?.uvvis?.selectedWaveLength;
      if (spectrumId == null) return;
      const currentPeaks = hplcMsState?.uvvis?.currentSpectrum?.peaks || [];
      const updatedPeaks = [...currentPeaks, payload];
      yield put({
        type: HPLC_MS.UPDATE_HPLCMS_PEAKS,
        payload: {
          spectrumId,
          peaks: updatedPeaks,
        },
      });
    } else {
      yield put({
        type: EDITPEAK.ADD_POSITIVE,
        payload: { dataToAdd: payload, curveIdx: targetCurveIdx },
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_DELETE && onPeak) {
    if (isLcmsLayout && uvvis.selectedWaveLength) {
      yield* lcmsHandlePeakDelete({ uvvis, payload });
    } else {
      yield put({
        type: EDITPEAK.ADD_NEGATIVE,
        payload: { dataToAdd: payload, curveIdx: targetCurveIdx },
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT && onPeak) {
    yield put({
      type: SHIFT.SET_PEAK,
      payload: { dataToSet: payload, curveIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_RM && onPeak) {
    if (uvvis.selectedWaveLength && isLcmsLayout) {
      yield* lcmsHandleIntegrationRm({ uvvis, payload });
    } else {
      yield put({
        type: INTEGRATION.RM_ONE,
        payload: { dataToRemove: payload, curveIdx: targetCurveIdx },
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM && onPeak) {
    yield put({
      type: INTEGRATION.RM_ONE,
      payload: { dataToRemove: payload, curveIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SET_REF && onPeak) {
    yield put({
      type: INTEGRATION.SET_REF,
      payload: { refData: payload, curveIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_CLICK && onPeak) {
    const { xExtent, xL, xU } = payload;
    if (xExtent) {
      yield put({
        type: MULTIPLICITY.ONE_CLICK_BY_UI,
        payload: { payloadData: xExtent, curveIdx: targetCurveIdx },
      });
    } else if (Number.isFinite(xL) && Number.isFinite(xU)) {
      yield put({
        type: MULTIPLICITY.ONE_CLICK_BY_UI,
        payload: { payloadData: { xL, xU }, curveIdx: targetCurveIdx },
      });
    }
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD) {
    yield put({
      type: MULTIPLICITY.PEAK_ADD_BY_UI_SAG,
      payload,
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM && onPeak) {
    yield put({
      type: MULTIPLICITY.PEAK_RM_BY_UI,
      payload,
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK && !onPeak) {
    yield put({
      type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK && onPeak) {
    yield put({
      type: CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK && !onPeak) {
    yield put({
      type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK && onPeak) {
    yield put({
      type: CYCLIC_VOLTA_METRY.REMOVE_MIN_PEAK,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER && !onPecker) {
    yield put({
      type: CYCLIC_VOLTA_METRY.ADD_PECKER,
      payload: { peak: payload, index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER && onPecker) {
    yield put({
      type: CYCLIC_VOLTA_METRY.REMOVE_PECKER,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF && onPeak) {
    yield put({
      type: CYCLIC_VOLTA_METRY.SET_REF,
      payload: { index: voltammetryPeakIdx, jcampIdx: targetCurveIdx },
    });
  } else if (uiSweepType === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT) {
    yield put({
      type: UI.SUB_VIEWER.DISPLAY_VIEWER_AT,
      payload,
    });
  }
}

const managerSagas: ForkEffect[] = [
  takeEvery(UI.CLICK_TARGET, clickUiTarget),
  takeEvery(UI.SWEEP.SELECT, selectUiSweep),
  takeEvery(UI.WHEEL.SCROLL, scrollUiWheel),
];

export default managerSagas;
