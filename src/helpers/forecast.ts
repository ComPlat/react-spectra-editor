import type { AnyRecord } from '../types/index';

export interface PredictionsShape {
  outline?: AnyRecord;
  output?: {
    result?: unknown[];
    [key: string]: any;
  };
  [key: string]: any;
}

export interface ForecastStateLike {
  predictions?: PredictionsShape;
  predictionsByCurve?: Record<string | number, PredictionsShape>;
  [key: string]: any;
}

const EMPTY_PREDICTIONS: PredictionsShape = { outline: {}, output: { result: [] } };

// The predictions to show and submit for a curve. A host that tags its predictions with
// `curveIdx` gets each curve's own, and nothing for a curve it has not predicted yet; a
// host that does not tag them shows one set whichever curve is selected.
const curvePredictions = (
  forecastSt: ForecastStateLike | undefined | null,
  curveIdx: number | string,
): PredictionsShape | undefined => {
  const byCurve = (forecastSt && forecastSt.predictionsByCurve) || {};
  if (Object.prototype.hasOwnProperty.call(byCurve, curveIdx)) return byCurve[curveIdx];
  if (Object.keys(byCurve).length > 0) return EMPTY_PREDICTIONS;
  return forecastSt ? forecastSt.predictions : undefined;
};

const hasCurvePredictions = (forecastSt: ForecastStateLike | undefined | null): boolean => (
  Object.keys((forecastSt && forecastSt.predictionsByCurve) || {}).length > 0
);

// The predictions Submit sends with one of `curveCount` spectra. A host saves them with
// that spectrum, and untagged predictions belong to no particular one of several: send
// none then, rather than copy one spectrum's onto all of them.
const submittedPredictions = (
  forecastSt: ForecastStateLike | undefined | null,
  curveIdx: number | string,
  curveCount: number,
): PredictionsShape | undefined => {
  if (curveCount > 1 && !hasCurvePredictions(forecastSt)) return EMPTY_PREDICTIONS;
  return curvePredictions(forecastSt, curveIdx);
};

export { curvePredictions, hasCurvePredictions, submittedPredictions };
