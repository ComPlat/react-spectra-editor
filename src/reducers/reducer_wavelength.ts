/* eslint-disable default-param-last */
import { LIST_WAVE_LENGTH } from '../constants/list_wavelength';
import { XRD } from '../constants/action_type';
import type { AppAction } from '../types/index';

export interface WavelengthItem {
  name: string;
  value: number;
  label: string;
  unit: string;
}

const initialState: WavelengthItem = LIST_WAVE_LENGTH[0];

const wavelengthReducer = (
  state: WavelengthItem = initialState,
  action: AppAction,
): WavelengthItem => {
  switch (action.type) {
    case XRD.UPDATE_WAVE_LENGTH:
      return action.payload;
    default:
      return state;
  }
};

export default wavelengthReducer;
