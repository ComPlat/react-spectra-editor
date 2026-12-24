import { HPLC_MS } from '../constants/action_type';

export type TicPolarity = 'positive' | 'negative' | 'neutral';

export interface TicChangePayload {
  target?: { value?: unknown };
  polarity?: unknown;
}

const normalizeTicPolarity = (value: unknown): TicPolarity => {
  if (value === 0 || value === '0') return 'positive';
  if (value === 1 || value === '1') return 'negative';
  if (value === 2 || value === '2') return 'neutral';
  if (value === 'positive' || value === 'negative' || value === 'neutral') return value;
  return 'positive';
};

export const setLcmsIntegrationsExport = <T = any>(lcmsIntegrationsExport: T) => ({
  type: HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT,
  payload: { lcmsIntegrationsExport },
});

export const selectWavelength = <T = any>(payload: T) => ({
  type: HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH,
  payload,
});

export const changeTic = (payload?: TicChangePayload | null) => {
  const rawValue = payload?.target?.value ?? payload?.polarity ?? 'positive';
  const polarity = normalizeTicPolarity(rawValue);
  return {
    type: HPLC_MS.SELECT_TIC_CURVE,
    payload: {
      polarity,
    },
  };
};

export const updateCurrentPageValue = (currentPageValue: number | string) => ({
  type: HPLC_MS.UPDATE_CURRENT_PAGE_VALUE,
  payload: {
    currentPageValue,
  },
});

export const uvvisUndo = () => ({
  type: HPLC_MS.UVVIS_UNDO,
});

export const uvvisRedo = () => ({
  type: HPLC_MS.UVVIS_REDO,
});

export const clearIntegrationAllHplcMs = <T = any>(payload?: T) => ({
  type: HPLC_MS.CLEAR_INTEGRATION_ALL_HPLCMS,
  payload,
});

export const clearAllPeaksHplcMs = <T = any>(payload?: T) => ({
  type: HPLC_MS.CLEAR_ALL_PEAKS_HPLCMS,
  payload,
});

export const clearHplcMsState = () => ({
  type: HPLC_MS.CLEAR_STATE,
});
