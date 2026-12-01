/* eslint-disable prefer-object-spread, default-param-last */
import undoable from 'redux-undo';
import type { UndoableOptions } from 'redux-undo';
import type { AnyAction } from 'redux';
import {
  UI, EDITPEAK, INTEGRATION, MULTIPLICITY, MANAGER, CURVE,
} from '../constants/action_type';
import { undoRedoConfig, undoRedoActions } from './undo_redo_config';
import type { AnyRecord, AppAction } from '../types/index';

export interface MultiplicityExtent extends AnyRecord {
  xL: number;
  xU: number;
}

export interface MultiplicityItem extends AnyRecord {
  xExtent: MultiplicityExtent;
  mpyType?: string;
  js?: number[];
}

export interface CurveMultiplicity {
  stack: MultiplicityItem[];
  shift: number;
  smExtext: MultiplicityExtent | false;
  edited: boolean;
}

export interface MultiplicityState {
  selectedIdx: number;
  multiplicities: CurveMultiplicity[];
}

const initialState: MultiplicityState = {
  selectedIdx: 0,
  multiplicities: [
    {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false,
    },
  ],
};

const defaultEmptyMultiplicity: CurveMultiplicity = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false,
};

const setShift = (state: MultiplicityState, action: AppAction): MultiplicityState => {
  const { prevOffset, curveIdx } = action.payload;
  const targetIdx = Number.isFinite(curveIdx) ? curveIdx : state.selectedIdx;

  const { multiplicities } = state;
  let selectedMulti = multiplicities[targetIdx];
  if ((selectedMulti as unknown) === false || selectedMulti === undefined) {
    selectedMulti = defaultEmptyMultiplicity;
  }

  const newSelectedMulti = Object.assign({}, selectedMulti, { shift: prevOffset });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[targetIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: targetIdx });
};

const rmFromStack = (state: MultiplicityState, action: AppAction): MultiplicityState => {
  const { dataToRemove, curveIdx } = action.payload;

  const { multiplicities } = state;
  const selectedMulti = multiplicities[curveIdx];

  const { stack } = selectedMulti;
  const { xL, xU, xExtent } = dataToRemove;
  let [txL, txU] = [0, 0];
  if (xL && xU) { // rm click integration
    [txL, txU] = [xL, xU];
  } else if (xExtent) { // rm click multiplicity
    [txL, txU] = [xExtent.xL, xExtent.xU];
  } else {
    return state;
  }
  const newStack = stack.filter((k) => {
    const [kxL, kxU] = [k.xExtent.xL, k.xExtent.xU];
    return kxL !== txL && kxU !== txU;
  });
  const newSmExtext = newStack[0] ? newStack[0].xExtent : false;

  const newSelectedMulti = Object.assign(
    {},
    selectedMulti,
    { stack: newStack, smExtext: newSmExtext },
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: curveIdx });
};

const updateMpyJ = (state: MultiplicityState, action: AppAction): MultiplicityState => {
  const { payload } = action;
  const { xExtent, value } = payload;
  if (!value && value !== '') return state;

  const { selectedIdx, multiplicities } = state;
  const selectedMulti = multiplicities[selectedIdx];

  const { stack } = selectedMulti;
  const regx = /[^0-9.,-]/g;
  const js = (value as string).replace(regx, '').split(',').map((j) => parseFloat(j)).filter((j) => j);

  const newStack = stack.map((k) => {
    if (k.xExtent.xL === xExtent.xL && k.xExtent.xU === xExtent.xU) {
      if (k.mpyType === 'm') return Object.assign({}, k, { js: [] });
      return Object.assign({}, k, { js });
    }
    return k;
  });

  const newSelectedMulti = Object.assign(
    {},
    selectedMulti,
    { stack: newStack },
  );
  const newMultiplicities = [...multiplicities];
  newMultiplicities[selectedIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities });
};

const clickMpyOne = (state: MultiplicityState, action: AppAction): MultiplicityState => {
  const { payload } = action;
  const { curveIdx, payloadData } = payload;

  const { multiplicities } = state;
  const selectedMulti = multiplicities[curveIdx];

  const newSelectedMulti = Object.assign({}, selectedMulti, { smExtext: payloadData });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities, selectedIdx: curveIdx });
};

const clearAll = (state: MultiplicityState, action: AppAction): MultiplicityState => {
  const { payload } = action;
  const { curveIdx } = payload;
  const { multiplicities } = state;

  const newSelectedMulti = Object.assign({}, defaultEmptyMultiplicity, { edited: true });
  const newMultiplicities = [...multiplicities];
  newMultiplicities[curveIdx] = newSelectedMulti;
  return Object.assign({}, state, { multiplicities: newMultiplicities });
};

const multiplicityReducer = (
  state: MultiplicityState = initialState,
  action: AppAction,
): MultiplicityState => {
  switch (action.type) {
    case EDITPEAK.SHIFT:
      return setShift(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    case INTEGRATION.RM_ONE:
      return rmFromStack(state, action);
    case UI.SWEEP.SELECT_MULTIPLICITY_RDC:
    case MULTIPLICITY.PEAK_RM_BY_PANEL_RDC:
    case MULTIPLICITY.PEAK_RM_BY_UI_RDC:
    case MULTIPLICITY.PEAK_ADD_BY_UI_RDC:
    case MULTIPLICITY.RESET_ONE_RDC:
      return action.payload;
    case MULTIPLICITY.UPDATE_J:
      return updateMpyJ(state, action);
    case MULTIPLICITY.TYPE_SELECT_RDC:
      return action.payload;
    case MULTIPLICITY.ONE_CLICK:
    case MULTIPLICITY.ONE_CLICK_BY_UI:
      return clickMpyOne(state, action);
    case MULTIPLICITY.RESET_ALL_RDC:
      return action.payload;
    case MULTIPLICITY.CLEAR_ALL:
      return clearAll(state, action);
    case MANAGER.RESETALL:
      return state;
    case MANAGER.RESET_MULTIPLICITY:
      return initialState;
    default:
      return undoRedoActions.indexOf(action.type) >= 0
        ? Object.assign({}, state)
        : state;
  }
};

const undoableMultiplicityReducer = undoable<MultiplicityState, AnyAction>(
  multiplicityReducer,
  undoRedoConfig as UndoableOptions<MultiplicityState, AnyAction>,
);

export default undoableMultiplicityReducer;
