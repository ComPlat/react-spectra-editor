/* eslint-disable max-len */
import { Convert2Peak } from './chem';
import { PksEdit } from './converter';
import type { EditPeakState, Point2D } from './converter';
import { shiftOffsetAtIndex } from './shift';
import type { ShiftStateLike } from './shift';
import Format from './format';
import { calcArea } from './integration';
import {
  formatLcmsPeaksForBackend,
  formatLcmsIntegralsForBackend,
  getLcmsMzPageData,
} from '../features/lc-ms/submit';
import type { AnyRecord } from '../types/index';

const extractAutoPeaks = (
  feature: AnyRecord | undefined | null,
  thresSt: { value: number | boolean; [key: string]: any },
  shiftSt: ShiftStateLike | undefined | null,
  layoutSt: string | undefined | null,
  atIndex = 0,
): Point2D[] => {
  const offset = (Format.isMsLayout(layoutSt) || Format.isLCMsLayout(layoutSt)) ? 0 : shiftOffsetAtIndex(shiftSt, atIndex);
  const peaks = Convert2Peak(feature, thresSt.value, offset);
  return peaks;
};

const extractPeaksEdit = (
  feature: AnyRecord | undefined | null,
  editPeakSt: EditPeakState,
  thresSt: { value: number | boolean; [key: string]: any },
  shiftSt: ShiftStateLike | undefined | null,
  layoutSt: string | undefined | null,
  atIndex = 0,
): Point2D[] => {
  if (Format.isLCMsLayout(layoutSt)) return [];
  const peaks = extractAutoPeaks(feature, thresSt, shiftSt, layoutSt, atIndex);
  return PksEdit(peaks, editPeakSt);
};

const getAUCValue = (
  integrationSt: AnyRecord,
  layoutSt: string | undefined | null,
): number | string => {
  const { refArea, refFactor, stack } = integrationSt;
  if (Array.isArray(stack) && stack.length > 0) {
    const data = stack.at(-1);
    const ignoreRef = Format.isHplcUvVisLayout(layoutSt);
    return calcArea(data, refArea, refFactor, ignoreRef);
  }
  return 0;
};

const extractAreaUnderCurve = (
  allIntegrationSt: AnyRecord[] | undefined | null,
  presentIntegrationSt: AnyRecord | undefined | null,
  layoutSt: string | undefined | null,
): Array<Array<number | string>> | null => {
  if ((Format.isHplcUvVisLayout(layoutSt))
  && Array.isArray(allIntegrationSt) && presentIntegrationSt) {
    const results: Array<Array<number | string>> = [];
    allIntegrationSt.forEach((inte) => {
      const { integrations } = inte;
      const subResults: Array<number | string> = [];
      integrations.forEach((subInte: AnyRecord) => {
        const aucVal = getAUCValue(subInte, layoutSt);
        subResults.push(aucVal);
      });
      results.push(subResults);
    });
    return results;
  }
  return null;
};

export { extractPeaksEdit, extractAreaUnderCurve, extractAutoPeaks, formatLcmsPeaksForBackend, formatLcmsIntegralsForBackend, getLcmsMzPageData }; // eslint-disable-line
