import { META } from '../constants/action_type';

const updateMetaPeaks = <T = any>(payload: T) => ({
  type: META.UPDATE_PEAKS,
  payload,
});

const updateDSCMetaData = <T = any>(payload: T) => ({
  type: META.UPDATE_META_DATA,
  payload,
});

export {
  updateMetaPeaks, updateDSCMetaData,
};
