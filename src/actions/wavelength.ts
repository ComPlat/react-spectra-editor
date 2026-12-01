/* eslint-disable import/prefer-default-export */
import { XRD } from '../constants/action_type';

const updateWaveLength = <T = any>(payload: T) => ({
  type: XRD.UPDATE_WAVE_LENGTH,
  payload,
});

export { updateWaveLength };
