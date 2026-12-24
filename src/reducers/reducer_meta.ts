/* eslint-disable prefer-object-spread, default-param-last */
import { META } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export interface MetaPeaks {
  intervalL: number | null;
  intervalR: number | null;
  observeFrequency: number | null;
  deltaX: number | null;
  [key: string]: any;
}

export interface DscMetaData {
  meltingPoint: number | null;
  tg: number | null;
  [key: string]: any;
}

export interface MetaState extends AnyRecord {
  peaks: MetaPeaks;
  dscMetaData: DscMetaData;
}

const initialState: MetaState = {
  peaks: {
    intervalL: null,
    intervalR: null,
    observeFrequency: null,
    deltaX: null,
  },
  dscMetaData: {
    meltingPoint: null,
    tg: null,
  },
};

const updateMetaData = (state: MetaState, action: AppAction): MetaState => {
  const { dscMetaData } = action.payload;
  return Object.assign({}, state, { dscMetaData });
};

const metaReducer = (state: MetaState = initialState, action: AppAction): MetaState => {
  switch (action.type) {
    case META.UPDATE_PEAKS_RDC:
      return Object.assign({}, state, action.payload);
    case META.UPDATE_META_DATA_RDC:
      return updateMetaData(state, action);
    default:
      return state;
  }
};

export default metaReducer;
