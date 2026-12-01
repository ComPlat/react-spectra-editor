/* eslint-disable prefer-object-spread, default-param-last */
// import { MANAGER } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export type ManagerState = AnyRecord;

const initialState: ManagerState = {};

const managerReducer = (state: ManagerState = initialState, action: AppAction): ManagerState => {
  switch (action.type) {
    default:
      return state;
  }
};

export default managerReducer;
