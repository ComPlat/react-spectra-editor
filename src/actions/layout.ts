import { LAYOUT } from '../constants/action_type';

const updateLayout = <T = any>(payload: T) => ({
  type: LAYOUT.UPDATE,
  payload,
});

export { updateLayout };
