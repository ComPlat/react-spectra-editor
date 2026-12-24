/* eslint-disable prefer-object-spread, default-param-last */
import { LAYOUT, MANAGER } from '../constants/action_type';
import { LIST_LAYOUT } from '../constants/list_layout';
import Format from '../helpers/format';
import type { AppAction } from '../types/index';

const initialState: string = LIST_LAYOUT.C13;

const layoutReducer = (state: string = initialState, action: AppAction): string => {
  switch (action.type) {
    case LAYOUT.UPDATE:
      return action.payload;
    case MANAGER.RESETALL:
      // LayerInit.execReset sets PLAIN itself on an entity change.
      return Format.resetAllLayout(action.payload) || state;
    default:
      return state;
  }
};

export default layoutReducer;
