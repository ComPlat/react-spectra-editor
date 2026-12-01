/* eslint-disable default-param-last, prefer-object-spread */
import { AXES } from '../constants/action_type';
import type { AppAction } from '../types/index';

export interface AxisUnit {
  xUnit: string;
  yUnit: string;
}

export interface AxesState {
  axes: AxisUnit[];
}

interface UpdateAxisPayload {
  value: string;
  curveIndex: number;
}

const initialState: AxesState = {
  axes: [
    { xUnit: '', yUnit: '' },
  ],
};

const updateAxis = (
  state: AxesState,
  payload: UpdateAxisPayload,
  isYAxis = false,
): AxesState => {
  const { value, curveIndex } = payload;
  const axes = [...state.axes];
  let selectedAxes = axes[curveIndex];
  if (!selectedAxes) {
    selectedAxes = { xUnit: '', yUnit: '' };
  }
  let newAxes: AxisUnit | null = null;
  if (isYAxis) {
    newAxes = Object.assign({}, selectedAxes, { yUnit: value });
  } else {
    newAxes = Object.assign({}, selectedAxes, { xUnit: value });
  }

  axes[curveIndex] = newAxes;
  return Object.assign({}, state, { axes });
};

const axesReducer = (state: AxesState = initialState, action: AppAction): AxesState => {
  switch (action.type) {
    case AXES.UPDATE_X_AXIS:
      return updateAxis(state, action.payload);
    case AXES.UPDATE_Y_AXIS:
      return updateAxis(state, action.payload, true);
    default:
      return state;
  }
};

export default axesReducer;
