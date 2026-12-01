/* eslint-disable no-plusplus */
import { put, takeEvery, select } from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';

import {
  CURVE, CYCLIC_VOLTA_METRY, INTEGRATION, SIMULATION, MULTIPLICITY, MANAGER,
} from '../constants/action_type';

import { LIST_LAYOUT } from '../constants/list_layout';
import Format from '../helpers/format';
import type { AnyRecord, AppAction, RootState } from '../types/index';

const getLayoutSt = (state: RootState): string => state.layout;
const getCurveSt = (state: RootState): AnyRecord => state.curve;
const getIntegrationSt = (state: RootState): AnyRecord => state.integration.present;
const getMultiplicitySt = (state: RootState): AnyRecord => state.multiplicity.present;

function getMaxMinPeak(curve: AnyRecord): AnyRecord {
  return curve.maxminPeak;
}

function* setCyclicVoltametry(action: AppAction): Generator<unknown, void, any> { // eslint-disable-line
  const curveSt = yield select(getCurveSt);
  const { listCurves } = curveSt;

  if (listCurves) {
    yield put({
      type: CYCLIC_VOLTA_METRY.RESETALL,
      payload: null,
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

    const cvSt = yield select((state: RootState) => state.cyclicvolta);
    const { feature } = firstCurve;
    if (feature) {
      const { weAreaValue, weAreaUnit, currentMode } = feature;
      if (typeof weAreaUnit === 'string' && weAreaUnit.length > 0) {
        const unit = weAreaUnit.replace('^2', '²');
        yield put({ type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT, payload: { unit } });
      } else {
        yield put({ type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT, payload: { unit: 'cm²' } });
      }
      if (weAreaValue !== undefined && weAreaValue !== null) {
        let numeric: number | null = null;
        if (typeof weAreaValue === 'string') {
          const parsed = parseFloat(weAreaValue);
          if (!Number.isNaN(parsed)) numeric = parsed;
        } else if (Number.isFinite(weAreaValue)) {
          numeric = weAreaValue;
        }
        if (Number.isFinite(numeric)) {
          yield put({ type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE, payload: { value: numeric } });
        } else {
          yield put({ type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE, payload: { value: 1.0 } });
        }
      }
      if (typeof currentMode === 'string' && currentMode.length > 0) {
        const wantDensity = currentMode.toUpperCase() === 'DENSITY';
        if (!!cvSt.useCurrentDensity !== wantDensity) {
          yield put({ type: CYCLIC_VOLTA_METRY.TOGGLE_DENSITY, payload: null });
        }
      }
    }

    for (let index = 0; index < listCurves.length; index++) {
      const curve = listCurves[index];
      const maxminPeak = getMaxMinPeak(curve);
      yield put({
        type: CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS,
        payload: index,
      });

      for (let pidx = 0; pidx < maxminPeak.max.length; pidx++) {
        const maxPeak = maxminPeak.max[pidx];
        yield put({
          type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
          payload: { peak: maxPeak, index: pidx, jcampIdx: index },
        });

        const minPeak = maxminPeak.min[pidx];
        yield put({
          type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
          payload: { peak: minPeak, index: pidx, jcampIdx: index },
        });

        const pecker = maxminPeak.pecker[pidx];
        yield put({
          type: CYCLIC_VOLTA_METRY.ADD_PECKER,
          payload: { peak: pecker, index: pidx, jcampIdx: index },
        });
      }
      const { refIndex } = maxminPeak;
      if (refIndex > -1) {
        yield put({
          type: CYCLIC_VOLTA_METRY.SELECT_REF_PEAK,
          payload: { index: refIndex, jcampIdx: index, checked: true },
        });
      }
    }
  }
}

function* setCyclicVoltametryRef(action: AppAction): Generator<unknown, void, any> { // eslint-disable-line
  const layoutSt = yield select(getLayoutSt);
  if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) {
    return;
  }

  const curveSt = yield select(getCurveSt);
  const { curveIdx } = curveSt;
  yield put({
    type: CYCLIC_VOLTA_METRY.SET_REF,
    payload: { jcampIdx: curveIdx },
  });
}

function* setInitShifts(): Generator<unknown, void, any> {
  const curveSt = yield select(getCurveSt);
  const { listCurves } = curveSt;
  if (!listCurves || listCurves.length <= 1) {
    return;
  }

  const layoutSt = yield select(getLayoutSt);
  const numberOfCurve = listCurves.length;
  for (let index = 0; index < listCurves.length; index += 1) {
    const { feature } = listCurves[index];
    if (feature) {
      yield put({
        type: MANAGER.RESETSHIFT,
        payload: {
          ...feature,
          // Resolve the solvent against the curve's own layout; the global
          // layout may belong to a different nucleus (e.g. 1H vs 13C names).
          layout: feature.operation?.layout || layoutSt,
          curvesInfo: {
            isMultiCurve: true,
            curveIdx: index,
            numberOfCurve,
          },
        },
      });
    }
  }
}

function* setInitIntegrations(action: AppAction): Generator<unknown, void, any> { // eslint-disable-line
  const curveSt = yield select(getCurveSt);
  const { listCurves } = curveSt;
  if (listCurves) {
    for (let index = 0; index < listCurves.length; index++) {
      const integationSt = yield select(getIntegrationSt);
      const multiplicitySt = yield select(getMultiplicitySt);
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
        const payload = Object.assign({}, integationSt, { integrations: newArrIntegration, selectedIdx: index }); // eslint-disable-line
        yield put({
          type: INTEGRATION.RESET_ALL_RDC,
          payload,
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
        const payload = Object.assign({}, multiplicitySt, { multiplicities: newArrMultiplicities, selectedIdx: index }); // eslint-disable-line
        yield put({
          type: MULTIPLICITY.RESET_ALL_RDC,
          payload,
        });
      }
    }
  }
}

// With several NMR spectra, the simulation (and so the Predict button's counts) follows
// the selected curve. A curve without one clears the previous curve's.
function* setCurveSimulation(action: AppAction): Generator<unknown, void, any> { // eslint-disable-line
  const layoutSt = yield select(getLayoutSt);
  if (!Format.isNmrLayout(layoutSt)) return;

  const { listCurves, curveIdx } = yield select(getCurveSt);
  if (!Array.isArray(listCurves) || listCurves.length < 2) return;

  const curve = listCurves[curveIdx];
  yield put({
    type: SIMULATION.RESET_ALL_RDC,
    payload: (curve && curve.simulation) || { nmrSimPeaks: [] },
  });
}

const multiEntitiesSagas: ForkEffect[] = [
  takeEvery(CURVE.SET_ALL_CURVES, setCyclicVoltametry),
  takeEvery(CURVE.SET_ALL_CURVES, setInitShifts),
  takeEvery(CURVE.SET_ALL_CURVES, setInitIntegrations),
  takeEvery(CURVE.SET_ALL_CURVES, setCurveSimulation),
  takeEvery(CURVE.SELECT_WORKING_CURVE, setCurveSimulation),
  takeEvery(CYCLIC_VOLTA_METRY.SET_FACTOR, setCyclicVoltametryRef),
];

export default multiEntitiesSagas;
