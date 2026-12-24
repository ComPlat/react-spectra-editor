import { FORM } from '../constants/action_type';
import type { AppAction } from '../../types/index';

const submitForm = <T = unknown>(payload?: T): AppAction<T | undefined> => (
  {
    type: FORM.SUBMIT,
    payload,
  }
);

export {
  submitForm, // eslint-disable-line
};
