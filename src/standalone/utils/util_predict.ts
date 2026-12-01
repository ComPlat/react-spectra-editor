import type { AnyRecord } from '../../types/index';

export interface PredictionJson extends AnyRecord {
  outline?: {
    code?: number;
    text?: string;
  };
  output: {
    result: AnyRecord[];
    [key: string]: any;
  };
}

// A prediction JSON dropped on "(Optional) Add Prediction": the saved output of a
// prediction, with `output.result` a list. Anything else (not JSON, or JSON of another
// shape) is refused with null rather than thrown or stored.
const parsePredictionJson = (str: string): PredictionJson | null => {
  let json: unknown;
  try {
    json = JSON.parse(str);
  } catch {
    return null;
  }
  const result = (json as AnyRecord | null)?.output?.result;
  return Array.isArray(result) ? (json as PredictionJson) : null;
};

export { parsePredictionJson }; // eslint-disable-line import/prefer-default-export
