/* eslint-disable prefer-object-spread, default-param-last */
import {
  STATUS, EDITPEAK, THRESHOLD, MANAGER, LAYOUT,
} from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export interface StatusState {
  btnSubmit: boolean;
}

const initialState: StatusState = {
  btnSubmit: false,
};

const legacyEditPeak = EDITPEAK as AnyRecord;

const statusReducer = (state: StatusState = initialState, action: AppAction): StatusState => {
  switch (action.type) {
    case STATUS.TOGGLEBTNSUBMIT:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }, // !state.btnSubmit
      );
    case STATUS.TOGGLEBTNALL:
      return Object.assign(
        {},
        state,
        { btnSubmit: false }, // !state.btnSubmit
      );
    case STATUS.ENABLEBTNALL:
    case legacyEditPeak.ADDPOSITIVE:
    case legacyEditPeak.RMPOSITIVE:
    case legacyEditPeak.ADDNEGATIVE:
    case legacyEditPeak.RMNEGATIVE:
    case THRESHOLD.UPDATE_VALUE:
    case THRESHOLD.RESET_VALUE:
      return Object.assign(
        {},
        state,
        { btnSubmit: false },
      );
    case LAYOUT.UPDATE:
      return Object.assign(
        {},
        state,
        { btnSubmit: false },
      );
    case MANAGER.RESETALL:
      return initialState;
    default:
      return initialState;
  }
};

export default statusReducer;
