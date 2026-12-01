import { put, takeEvery, select } from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';

import { UI, MULTIPLICITY, MANAGER } from '../constants/action_type';
import { calcMpyCoup } from '../helpers/multiplicity_calc';
import type { MultiplicityMetaState } from '../helpers/multiplicity_calc';
import { calcMpyManual } from '../helpers/multiplicity_manual';
import type { ManualMultiplicityItem } from '../helpers/multiplicity_manual';
import type { AnyRecord, AppAction, RootState } from '../types/index';

const getMetaSt = (state: RootState): AnyRecord => state.meta;
const getCurveSt = (state: RootState): AnyRecord => state.curve;

const getMultiplicitySt = (state: RootState): AnyRecord => state.multiplicity.present;

const defaultEmptyMultiplicity: AnyRecord = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false,
};

function* selectMpy(action: AppAction): Generator<unknown, void, any> {
  const metaSt = yield select(getMetaSt);
  const mpySt = yield select(getMultiplicitySt);

  const { newData, curveIdx } = action.payload;

  const { multiplicities } = mpySt;
  let selectedMulti = multiplicities[curveIdx];
  if (selectedMulti === false || selectedMulti === undefined) {
    selectedMulti = {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false,
    };
  }

  const { xExtent, yExtent, dataPks } = newData;
  const { shift, stack } = selectedMulti;
  const { xL, xU } = xExtent;
  const { yL, yU } = yExtent;
  let peaks = dataPks.filter((p: AnyRecord) => xL <= p.x && p.x <= xU && yL <= p.y && p.y <= yU);
  peaks = peaks.map((pk: AnyRecord) => ({ x: pk.x + shift, y: pk.y }));
  const newXExtemt = { xL: xL + shift, xU: xU + shift };
  const coupling = calcMpyCoup(peaks, metaSt);
  const m = {
    peaks,
    xExtent: newXExtemt,
    yExtent,
    mpyType: coupling.type,
    js: coupling.js,
  };
  const newStack = [...stack, m];

  const newSelectedMulti = Object.assign( // eslint-disable-line
    {},
    selectedMulti,
    { stack: newStack, smExtext: newXExtemt },
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;

  const payload = Object.assign( // eslint-disable-line
    {},
    mpySt,
    { multiplicities: newMultiplicities, selectedIdx: curveIdx },
  );

  yield put({
    type: UI.SWEEP.SELECT_MULTIPLICITY_RDC,
    payload,
  });
}

function* addUiPeakToStack(action: AppAction): Generator<unknown, void, any> {
  const metaSt = yield select(getMetaSt);
  const mpySt = yield select(getMultiplicitySt);
  const curveSt = yield select(getCurveSt);

  const { curveIdx } = curveSt;

  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];

  const { shift, stack, smExtext } = selectedMulti;
  let { x, y } = action.payload; // eslint-disable-line
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;

  x += shift;
  const newPeak = { x, y };
  const { xL, xU } = smExtext;
  if (x < xL || xU < x) return;

  let isDuplicate = false;
  const newStack = stack.map((k: AnyRecord) => {
    if (k.xExtent.xL === xL && k.xExtent.xU === xU) {
      const existXs = k.peaks.map((pk: AnyRecord) => pk.x);
      if (existXs.indexOf(newPeak.x) >= 0) {
        isDuplicate = true;
        return k;
      }
      const newPks = [...k.peaks, newPeak];
      const coupling = calcMpyCoup(newPks, metaSt);
      return Object.assign( // eslint-disable-line
        {},
        k,
        {
          peaks: newPks,
          mpyType: coupling.type,
          js: coupling.js,
        },
      );
    }
    return k;
  });
  if (isDuplicate) return;

  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack }); // eslint-disable-line
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;

  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities }); // eslint-disable-line

  yield put({
    type: MULTIPLICITY.PEAK_ADD_BY_UI_RDC,
    payload,
  });
}

const rmPeakFromStack = (
  action: AppAction,
  metaSt: MultiplicityMetaState,
  mpySt: AnyRecord,
  curveIdx = 0,
): AnyRecord => {
  const { peak, xExtent } = action.payload;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];

  const { stack } = selectedMulti;
  let newStack: AnyRecord[] = stack.map((k: AnyRecord) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      const newPks = k.peaks.filter((pk: AnyRecord) => pk.x !== peak.x);
      const coupling = calcMpyCoup(newPks, metaSt);
      return Object.assign( // eslint-disable-line
        {},
        k,
        {
          peaks: newPks,
          mpyType: coupling.type,
          js: coupling.js,
        },
      );
    }
    return k;
  });
  newStack = newStack.filter((k: AnyRecord) => k.peaks.length !== 0);

  if (newStack.length === 0) {
    const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack, smExtext: false }); // eslint-disable-line
    const newMultiplicities = [...multiplicities];
    newMultiplicities[curveIdx] = newSelectedMulti;
    return Object.assign({}, mpySt, { multiplicities: newMultiplicities }); // eslint-disable-line
  }
  const noSmExtext = newStack.map((k: AnyRecord): number => (
    (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) ? 1 : 0
  )).reduce((a: number, s: number) => a + s) === 0;
  const newSmExtext = noSmExtext ? newStack[0].xExtent : xExtent;

  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack, smExtext: newSmExtext }); // eslint-disable-line
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, mpySt, { multiplicities: newMultiplicities }); // eslint-disable-line
};

function* rmPanelPeakFromStack(action: AppAction): Generator<unknown, void, any> {
  const metaSt = yield select(getMetaSt);
  const mpySt = yield select(getMultiplicitySt);
  const curveSt = yield select(getCurveSt);

  const { curveIdx } = curveSt;

  const payload = rmPeakFromStack(action, metaSt, mpySt, curveIdx);

  yield put({
    type: MULTIPLICITY.PEAK_RM_BY_PANEL_RDC,
    payload,
  });
}

function* rmUiPeakFromStack(action: AppAction): Generator<unknown, void, any> {
  const metaSt = yield select(getMetaSt);
  const mpySt = yield select(getMultiplicitySt);
  const curveSt = yield select(getCurveSt);

  const { curveIdx } = curveSt;

  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];

  const peak = action.payload;
  const xExtent = selectedMulti.smExtext;
  const newAction = Object.assign({}, action, { payload: { peak, xExtent } }); // eslint-disable-line

  const payload = rmPeakFromStack(newAction, metaSt, mpySt, curveIdx);

  yield put({
    type: MULTIPLICITY.PEAK_RM_BY_UI_RDC,
    payload,
  });
}

function* resetInitNmr(action: AppAction): Generator<unknown, void, any> {
  const { multiplicity } = action.payload;
  const curveSt = yield select(getCurveSt);
  const mpySt = yield select(getMultiplicitySt);

  const { curveIdx } = curveSt;
  // Always reset: keeping the previous spectrum's multiplicities would
  // display stale data when the new entity has none saved.
  const newMultiplicities = new Array(curveIdx + 1).fill(defaultEmptyMultiplicity);
  newMultiplicities[curveIdx] = multiplicity || defaultEmptyMultiplicity;
  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities, selectedIdx: curveIdx }); // eslint-disable-line

  yield put({
    type: MULTIPLICITY.RESET_ALL_RDC,
    payload,
  });

  // const { stack } = multiplicity;
  // const newStack = stack.map((k) => {
  //   const { peaks } = k;
  //   const coupling = calcMpyCoup(peaks, metaSt);
  //   return Object.assign(
  //     {},
  //     k,
  //     {
  //       peaks,
  //       mpyType: coupling.type,
  //       js: coupling.js,
  //     },
  //   );
  // });
  // const payload = Object.assign({}, mpySt, { stack: newStack });
  // yield put({
  //   type: MULTIPLICITY.RESET_ALL_RDC,
  //   payload,
  // });
}

function* resetOne(action: AppAction): Generator<unknown, void, any> {
  const xExtent = action.payload;

  const metaSt = yield select(getMetaSt);
  const mpySt = yield select(getMultiplicitySt);
  const curveSt = yield select(getCurveSt);

  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];

  const { stack } = selectedMulti;
  const newStack = stack.map((k: AnyRecord) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      const { peaks } = k;
      const coupling = calcMpyCoup(peaks, metaSt);
      return Object.assign( // eslint-disable-line
        {},
        k,
        {
          peaks,
          mpyType: coupling.type,
          js: coupling.js,
        },
      );
    }
    return k;
  });

  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack }); // eslint-disable-line
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;

  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities }); // eslint-disable-line
  yield put({
    type: MULTIPLICITY.RESET_ONE_RDC,
    payload,
  });
}

function* selectMpyType(action: AppAction): Generator<unknown, void, any> {
  const mpySt = yield select(getMultiplicitySt);
  const metaSt = yield select(getMetaSt);
  const curveSt = yield select(getCurveSt);

  const { curveIdx } = curveSt;
  const { multiplicities } = mpySt;
  const selectedMulti = multiplicities[curveIdx];

  const { mpyType, xExtent } = action.payload;
  const { stack } = selectedMulti;
  const newStack = stack.map((k: ManualMultiplicityItem) => {
    const isTargetStack = k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU;
    if (isTargetStack) return calcMpyManual(k, mpyType, metaSt);
    return k;
  });

  const newSelectedMulti = Object.assign({}, selectedMulti, { stack: newStack }); // eslint-disable-line
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;

  const payload = Object.assign({}, mpySt, { multiplicities: newMultiplicities }); // eslint-disable-line

  yield put({
    type: MULTIPLICITY.TYPE_SELECT_RDC,
    payload,
  });
}

const multiplicitySagas: ForkEffect[] = [
  takeEvery(UI.SWEEP.SELECT_MULTIPLICITY, selectMpy),
  takeEvery(MULTIPLICITY.PEAK_ADD_BY_UI_SAG, addUiPeakToStack),
  takeEvery(MULTIPLICITY.PEAK_RM_BY_PANEL, rmPanelPeakFromStack),
  takeEvery(MULTIPLICITY.PEAK_RM_BY_UI, rmUiPeakFromStack),
  takeEvery(MULTIPLICITY.TYPE_SELECT, selectMpyType),
  takeEvery(MULTIPLICITY.RESET_ONE, resetOne),
  takeEvery(MANAGER.RESET_INIT_NMR, resetInitNmr),
];

export default multiplicitySagas;
