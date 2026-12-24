import { AXES } from '../constants/action_type';

const updateXAxis = <T = any>(payload: T) => ({
  type: AXES.UPDATE_X_AXIS,
  payload,
});

const updateYAxis = <T = any>(payload: T) => ({
  type: AXES.UPDATE_Y_AXIS,
  payload,
});

export { updateXAxis, updateYAxis };
