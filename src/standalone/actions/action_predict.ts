import { PREDICT } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

const predictInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: PREDICT.PREDICT_INIT,
    payload,
  }
);

const addPredJsonInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: PREDICT.ADD_PRED_JSON_INIT,
    payload,
  }
);

const addPredJsonFail = (): AppAction<never> => (
  {
    type: PREDICT.ADD_PRED_JSON_FAIL,
  }
);

const predictToWriteInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: PREDICT.PREDICT_TO_WRITE_INIT,
    payload,
  }
);

export {
  predictInit, addPredJsonInit, addPredJsonFail, predictToWriteInit,
};
