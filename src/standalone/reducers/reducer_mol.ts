/* eslint-disable default-param-last */
import { MOL } from '../constants/action_type';
import type { AppAction } from '../../types/index';

export interface MolState {
  src: File | false;
  smi: string | false;
  mass: number;
  svg: string;
}

const initialState: MolState = {
  src: false,
  smi: false,
  mass: 0,
  svg: '',
};

const updateConversion = (state: MolState, action: AppAction): MolState => {
  const { payload } = action;
  const {
    mol, smi, mass, svg,
  } = payload;
  return {
    ...state,
    src: mol,
    smi,
    mass,
    svg: svg || '',
  };
};

const molReducer = (state: MolState = initialState, action: AppAction): MolState => {
  switch (action.type) {
    case MOL.CONVERT_DONE:
      return updateConversion(state, action);
    case MOL.ADD_FAIL:
    case MOL.CONVERT_FAIL:
      return { ...state, ...initialState };
    default:
      return state;
  }
};

export default molReducer;
