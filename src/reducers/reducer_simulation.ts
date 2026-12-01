/* eslint-disable prefer-object-spread, default-param-last */
import {
  SIMULATION,
} from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export interface SimulationState extends AnyRecord {
  nmrSimPeaks: any[];
}

const initialState: SimulationState = {
  nmrSimPeaks: [],
};

const resetAll = (state: SimulationState, action: AppAction): SimulationState => {
  const newState = action.payload;
  return Object.assign({}, state, newState);
};

const simulatioinReducer = (
  state: SimulationState = initialState,
  action: AppAction,
): SimulationState => {
  switch (action.type) {
    case SIMULATION.RESET_ALL_RDC:
      return resetAll(state, action);
    default:
      return state;
  }
};

export default simulatioinReducer;
