import { put, takeEvery, select } from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';

import {
  MANAGER, INTEGRATION, SIMULATION,
} from '../constants/action_type';
import type { AnyRecord, AppAction, RootState } from '../types/index';

const getLayout = (state: RootState): string => state.layout;
const getCurveSt = (state: RootState): AnyRecord => state.curve;
const getIntegrationSt = (state: RootState): AnyRecord => state.integration.present;

const defaultEmptyIntegration: AnyRecord = {
  stack: [],
  refArea: 1,
  refFactor: 1,
  shift: 0,
  edited: false,
};

function* resetShift(action: AppAction): Generator<unknown, void, any> {
  const curveSt = yield select(getCurveSt);
  const layout = yield select(getLayout);

  const { payload } = action;

  const { curveIdx, listCurves } = curveSt;

  const numberOfCurve = Array.isArray(listCurves) ? listCurves.length : 0;

  yield put({
    type: MANAGER.RESETSHIFT,
    payload: Object.assign( // eslint-disable-line
      {},
      payload,
      {
        layout,
        curvesInfo: {
          isMultiCurve: numberOfCurve > 0,
          curveIdx,
          numberOfCurve,
        },
      },
    ),
  });
}

function* resetInitNmr(action: AppAction): Generator<unknown, void, any> {
  const curveSt = yield select(getCurveSt);
  const integationSt = yield select(getIntegrationSt);
  const { curveIdx } = curveSt;

  const { integration, simulation } = action.payload;
  // Always reset: keeping the previous spectrum's integrations would
  // display stale data when the new entity has none saved.
  const newArrIntegration = new Array(curveIdx + 1).fill(defaultEmptyIntegration);
  newArrIntegration[curveIdx] = integration || defaultEmptyIntegration;

  const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: curveIdx }); // eslint-disable-line

  yield put({
    type: INTEGRATION.RESET_ALL_RDC,
    payload,
  });
  if (simulation) {
    yield put({
      type: SIMULATION.RESET_ALL_RDC,
      payload: simulation,
    });
  }
}

function* resetInitCommonWithIntergation(action: AppAction): Generator<unknown, void, any> {
  const curveSt = yield select(getCurveSt);
  const integationSt = yield select(getIntegrationSt);
  const { curveIdx } = curveSt;

  const { integration } = action.payload;

  const newArrIntegration = new Array(curveIdx + 1).fill(defaultEmptyIntegration);
  newArrIntegration[curveIdx] = integration || defaultEmptyIntegration;

  const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: curveIdx }); // eslint-disable-line

  yield put({
    type: INTEGRATION.RESET_ALL_RDC,
    payload,
  });
}

const managerSagas: ForkEffect[] = [
  takeEvery(MANAGER.RESETALL, resetShift),
  takeEvery(MANAGER.RESET_INIT_NMR, resetInitNmr),
  takeEvery(MANAGER.RESET_INIT_COMMON_WITH_INTERGATION, resetInitCommonWithIntergation),
];

export default managerSagas;
