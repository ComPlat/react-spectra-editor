import { FORECAST } from '../constants/action_type';

const initForecastStatus = <T = any>(payload: T) => ({
  type: FORECAST.INIT_STATUS,
  payload,
});

const setIrStatus = <T = any>(payload: T) => ({
  type: FORECAST.SET_IR_STATUS,
  payload,
});

const setNmrStatus = <T = any>(payload: T) => ({
  type: FORECAST.SET_NMR_STATUS,
  payload,
});

const clearForecastStatus = <T = any>(payload?: T) => ({
  type: FORECAST.CLEAR_STATUS,
  payload,
});

export {
  initForecastStatus, setIrStatus, setNmrStatus, clearForecastStatus,
};
