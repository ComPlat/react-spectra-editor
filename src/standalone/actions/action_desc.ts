import { DESC } from '../constants/action_type';
import type { AppAction } from '../../types/index';

const updateDesc = <T = string>(payload: T): AppAction<T> => (
  {
    type: DESC.UPDATE,
    payload,
  }
);

export {
  updateDesc, // eslint-disable-line
};
