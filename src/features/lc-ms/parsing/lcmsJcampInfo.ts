/* eslint-disable import/prefer-default-export */
import type { AnyRecord } from '../../../types/index';
import { parsePageValue } from './lcmsMsPage';

export const readLcmsMzPageFromJcampInfo = (info?: AnyRecord | null): number | null => {
  if (!info || info.$CSLCMSMZPAGE == null || info.$CSLCMSMZPAGE === '') return null;
  const raw = info.$CSLCMSMZPAGE;
  const scalar = Array.isArray(raw) ? raw[0] : raw;
  if (scalar == null || scalar === '') return null;
  const parsed = typeof scalar === 'number' && Number.isFinite(scalar)
    ? scalar
    : parsePageValue(String(scalar).trim());
  return parsed !== null && Number.isFinite(parsed) ? parsed : null;
};
