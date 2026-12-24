/* eslint-disable default-param-last */
import {
  NOTICE, FILE, MOL, PREDICT,
} from '../constants/action_type';
import type { AppAction } from '../../types/index';

export type NoticeVariant = 'success' | 'warning' | 'error' | 'info';

export interface NoticeState {
  status: NoticeVariant | false;
  message: string | false;
}

const initialState: NoticeState = {
  status: false,
  message: false,
};

const sucConversionState: NoticeState = {
  status: 'success',
  message: 'Conversion success!',
};

const errConversionState: NoticeState = {
  status: 'error',
  message: 'Conversion error!',
};

const errFileState: NoticeState = {
  status: 'error',
  message: 'Invalid File: accept only [.dx, .jdx, .JCAMP, .RAW, .mz(X)ML, .cdf, .zip (Bruker FID folder)], [<200MB]',
};

const errMolState: NoticeState = {
  status: 'error',
  message: 'Invalid File: accept only [.mol], [<200MB]',
};

const errPredJsonState: NoticeState = {
  status: 'error',
  message: 'Invalid File: accept only a prediction JSON saved by ChemSpectra',
};

const warnUnknownState: NoticeState = {
  status: 'warning',
  message: 'Server not available!',
};

// chem-spectra-app refuses a file it cannot process with { error } saying why (for
// example a 2D NMR file); show that rather than only the generic notice.
const withReason = (generic: NoticeState, prefix: string, action: AppAction): NoticeState => {
  const reason = action.payload && action.payload.error;
  return reason ? { status: 'error', message: `${prefix}: ${reason}` } : generic;
};

const errSaveState: NoticeState = {
  status: 'error',
  message: 'Save error!',
};

const buildPredictNotice = (state: NoticeState, action: AppAction): NoticeState => {
  if (!action.payload) return warnUnknownState;
  const { outline } = action.payload;
  if (!outline) return warnUnknownState;
  const { code, text } = outline;
  const status: NoticeVariant = code <= 299 ? 'success' : 'error';
  if (code) {
    return {
      ...state,
      status,
      message: text,
    };
  }
  return warnUnknownState;
};

const noticeReducer = (state: NoticeState = initialState, action: AppAction): NoticeState => {
  switch (action.type) {
    case FILE.ADD_FAIL:
      return { ...state, ...errFileState };
    case MOL.ADD_FAIL:
      return { ...state, ...errMolState };
    case FILE.CONVERT_DONE:
    case MOL.CONVERT_DONE:
      return { ...state, ...sucConversionState };
    case FILE.CONVERT_FAIL:
    case MOL.CONVERT_FAIL:
      return { ...state, ...withReason(errConversionState, 'Conversion error', action) };
    case FILE.SAVE_FAIL:
      return { ...state, ...withReason(errSaveState, 'Save error', action) };
    case PREDICT.PREDICT_DONE:
    case PREDICT.PREDICT_FAIL:
    case PREDICT.ADD_PRED_JSON_INIT:
      return buildPredictNotice(state, action);
    case PREDICT.ADD_PRED_JSON_FAIL:
      return { ...state, ...errPredJsonState };
    case NOTICE.MANUAL_CLEAR:
      return { ...state, ...initialState };
    default:
      return state;
  }
};

export default noticeReducer;
