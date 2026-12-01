import { STATUS } from '../constants/action_type';

const toggleSubmitBtn = () => ({
  type: STATUS.TOGGLEBTNSUBMIT,
  payload: [] as unknown[],
});

const toggleAllBtn = () => ({
  type: STATUS.TOGGLEBTNALL,
  payload: [] as unknown[],
});

const enableAllBtn = () => ({
  type: STATUS.ENABLEBTNALL,
  payload: [] as unknown[],
});

export {
  toggleSubmitBtn, toggleAllBtn, enableAllBtn,
};
