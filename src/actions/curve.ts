import { CURVE } from '../constants/action_type';
import type { AnyRecord } from '../types/index';

const selectCurve = <T = any>(payload: T) => ({
  type: CURVE.SELECT_WORKING_CURVE,
  payload,
});

type SetAllCurvesAction<T, M extends AnyRecord> = {
  type: typeof CURVE.SET_ALL_CURVES;
  payload: T;
  meta?: M;
};

const setAllCurves = <T = any, M extends AnyRecord = AnyRecord>(
  payload: T,
  meta?: M | null,
): SetAllCurvesAction<T, M> => ({
    type: CURVE.SET_ALL_CURVES,
    payload,
    ...(meta && typeof meta === 'object' ? { meta } : {}),
  });

const toggleShowAllCurves = <T = any>(payload: T) => ({
  type: CURVE.SET_SHOULD_SHOW_ALL_CURVES,
  payload,
});

const setCurvesNormalized = <T = any>(payload: T) => ({
  type: CURVE.SET_NORMALIZED,
  payload,
});

export {
  selectCurve, setAllCurves, toggleShowAllCurves, setCurvesNormalized,
};
