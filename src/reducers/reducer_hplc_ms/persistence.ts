import { normalizeSpectrumId } from './utils';
import type { SpectrumId } from './utils';
import type { AnyRecord } from '../../types/index';

const LC_WL_STORAGE_PREFIX = 'rsEditor.lcmsUvvisWl:';
const LC_WL_GLOBAL_STORAGE_KEY = 'rsEditor.lcmsUvvisWl:last';

export const persistLcmsUvvisWavelength = (
  datasetKey: string | number | null | undefined,
  wavelength: SpectrumId | null | undefined,
): void => {
  if (wavelength == null) return;
  try {
    const normalized = String(normalizeSpectrumId(wavelength));
    sessionStorage.setItem(LC_WL_GLOBAL_STORAGE_KEY, normalized);
    if (datasetKey != null) {
      sessionStorage.setItem(
        `${LC_WL_STORAGE_PREFIX}${datasetKey}`,
        normalized,
      );
    }
  } catch {
    /* sessionStorage may be unavailable */
  }
};

export const readPersistedLcmsUvvisWavelength = (
  datasetKey: string | number | null | undefined,
): SpectrumId | null => {
  if (datasetKey == null) return null;
  try {
    const raw = sessionStorage.getItem(`${LC_WL_STORAGE_PREFIX}${datasetKey}`);
    if (raw == null || raw === '') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : raw;
  } catch {
    return null;
  }
};

export const readPersistedLastLcmsUvvisWavelength = (): SpectrumId | null => {
  try {
    const raw = sessionStorage.getItem(LC_WL_GLOBAL_STORAGE_KEY);
    if (raw == null || raw === '') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : raw;
  } catch {
    return null;
  }
};

const LC_TIC_STORAGE_PREFIX = 'rsEditor.lcmsTic:';

export const persistLcmsTicHints = (
  datasetKey: string | number | null | undefined,
  partial: AnyRecord,
): void => {
  if (datasetKey == null) return;
  try {
    const key = `${LC_TIC_STORAGE_PREFIX}${datasetKey}`;
    let cur: AnyRecord = {};
    const raw = sessionStorage.getItem(key);
    if (raw) {
      cur = JSON.parse(raw) || {};
    }
    sessionStorage.setItem(key, JSON.stringify({ ...cur, ...partial }));
  } catch {
    /* sessionStorage may be unavailable */
  }
};

export const readPersistedLcmsTicHints = (
  datasetKey: string | number | null | undefined,
): AnyRecord => {
  if (datasetKey == null) return {};
  try {
    const raw = sessionStorage.getItem(`${LC_TIC_STORAGE_PREFIX}${datasetKey}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};
