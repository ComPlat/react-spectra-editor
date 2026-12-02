/* eslint-disable prefer-destructuring */
/* eslint-disable no-mixed-operators, prefer-object-spread,
function-paren-newline, no-unused-vars, @typescript-eslint/no-unused-vars, default-param-last */
import { ToXY, IsSame } from './converter';
import type { Point2D } from './converter';
import { LIST_LAYOUT } from '../constants/list_layout';
import { calcMpyCenter } from './multiplicity_calc';
import type { AnyRecord } from '../types/index';

const spectraDigit = (layout?: string | null): number => {
  switch (layout) {
    case LIST_LAYOUT.IR:
    case LIST_LAYOUT.RAMAN:
    case LIST_LAYOUT.UVVIS:
    case LIST_LAYOUT.HPLC_UVVIS:
    case LIST_LAYOUT.TGA:
    case LIST_LAYOUT.DSC:
    case LIST_LAYOUT.XRD:
    case LIST_LAYOUT.CDS:
    case LIST_LAYOUT.SEC:
    case LIST_LAYOUT.GC:
    case LIST_LAYOUT.LC_MS:
    case LIST_LAYOUT.MS:
      return 0;
    case LIST_LAYOUT.C13:
      return 1;
    case LIST_LAYOUT.H1:
    case LIST_LAYOUT.F19:
    case LIST_LAYOUT.P31:
    case LIST_LAYOUT.N15:
    case LIST_LAYOUT.Si29:
    case LIST_LAYOUT.PLAIN:
    case LIST_LAYOUT.CYCLIC_VOLTAMMETRY:
    default:
      return 2;
  }
};

const fixDigit = (input: unknown, precision?: number): string => {
  const output = Number(input) || 0.0;
  return output.toFixed(precision);
};

/**
 * Integer 0–20 for toFixed; invalid input uses fallback.
 * Default 3 preserves legacy cursor precision.
 */
const clampDecimalPlaces = (value: unknown, fallback = 3): number => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(20, Math.trunc(n)));
};

const buildData = (entity?: AnyRecord | null): {
  isExist: boolean;
  entity?: AnyRecord;
  xLabel?: string;
  yLabel?: string;
} => {
  if (!entity) return { isExist: false };
  const sp = entity && entity.spectrum;
  const xLabel = sp ? `X (${sp.xUnit})` : '';
  const yLabel = sp ? `Y (${sp.yUnit})` : '';
  return {
    entity, xLabel, yLabel, isExist: true,
  };
};

const toPeakStr = (peaks: Array<{ x: number | string; y: number | string }>): string => {
  const arr = peaks.map((p) => `${p.x},${p.y}`);
  const str = arr.join('#');
  return str;
};

const extractUvvisLcmsPeaks = (hplcMsSt?: AnyRecord | null): string => {
  if (!hplcMsSt?.uvvis) {
    return '{}';
  }

  const { listWaveLength = [], spectraList = [] } = hplcMsSt.uvvis;
  const byWavelength: Record<string, Array<{ x: number; y: number }>> = {};

  spectraList.forEach((spectrum: AnyRecord, idx: number) => {
    const wl = listWaveLength[idx];
    const wlKey = String(Math.round(wl));

    (spectrum.peaks || []).forEach((p: AnyRecord, n: number) => {
      if (!byWavelength[wlKey]) byWavelength[wlKey] = [];
      byWavelength[wlKey].push({ x: p.x, y: p.y });
    });
  });

  return JSON.stringify(byWavelength);
};

const spectraOps: Record<string, { head: string; tail: string }> = {
  [LIST_LAYOUT.PLAIN]: { head: '', tail: '.' },
  [LIST_LAYOUT.H1]: { head: '1H', tail: '.' },
  [LIST_LAYOUT.C13]: { head: '13C', tail: '.' },
  [LIST_LAYOUT.F19]: { head: '19F', tail: '.' },
  [LIST_LAYOUT.P31]: { head: '31P', tail: '.' },
  [LIST_LAYOUT.N15]: { head: '15N', tail: '.' },
  [LIST_LAYOUT.Si29]: { head: '29Si', tail: '.' },
  [LIST_LAYOUT.IR]: { head: 'IR', tail: ' cm-1' },
  [LIST_LAYOUT.RAMAN]: { head: 'RAMAN', tail: ' cm-1' },
  [LIST_LAYOUT.UVVIS]: { head: 'UV-VIS (absorption, solvent), λmax', tail: ' nm' },
  [LIST_LAYOUT.HPLC_UVVIS]: { head: 'HPLC UV/VIS (transmittance)', tail: '' },
  [LIST_LAYOUT.TGA]: { head: 'THERMOGRAVIMETRIC ANALYSIS', tail: ' SECONDS' },
  [LIST_LAYOUT.DSC]: { head: 'DIFFERENTIAL SCANNING CALORIMETRY', tail: ' SECONDS' },
  [LIST_LAYOUT.MS]: { head: 'MASS', tail: ' m/z' },
  [LIST_LAYOUT.XRD]: { head: 'XRD', tail: '.' },
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: { head: 'CV', tail: '.' },
  [LIST_LAYOUT.CDS]: { head: 'CIRCULAR DICHROISM SPECTROSCOPY', tail: '.' },
  [LIST_LAYOUT.SEC]: { head: 'SIZE EXCLUSION CHROMATOGRAPHY', tail: '.' },
  [LIST_LAYOUT.GC]: { head: 'GAS CHROMATOGRAPHY', tail: '.' },
  [LIST_LAYOUT.EMISSIONS]: { head: 'EMISSION', tail: '.' },
  [LIST_LAYOUT.DLS_INTENSITY]: { head: 'DLS', tail: '.' },
  [LIST_LAYOUT.LC_MS]: { head: 'HPLC UV/VIS', tail: '' },
};

const shiftAnchorX = (selectedShift?: AnyRecord | null): number | null => {
  if (!selectedShift) return null;
  const x = selectedShift.ref?.value ?? selectedShift.peak?.x;
  return x == null ? null : x;
};

const rmRef = <T extends { x: number }>(
  peaks: T[],
  shift?: AnyRecord | null,
  atIndex = 0,
): T[] => {
  if (!shift?.shifts) return peaks;
  const refValue = shiftAnchorX(shift.shifts[atIndex]);
  if (refValue == null) return peaks;
  return peaks.map(
    (p) => (IsSame(p.x, refValue) ? null : p),
  ).filter((r): r is T => r != null);
};

const isValidLcmsWavelengthLabel = (wl: number): boolean => (
  Number.isFinite(wl) && wl > 0
);

const LCMS_INTEGRATION_EXPORT_MODES = ['percent', 'area', 'both'];
const isLcmsIntegrationExportMode = (v: unknown): v is string => (
  typeof v === 'string' && LCMS_INTEGRATION_EXPORT_MODES.includes(v)
);

export interface FormatedLcmsOptions {
  lcmsIntegrationsExport?: string;
  includeIntegrationArea?: boolean;
}

const formatedLCMS = (
  hplcMsSt?: AnyRecord | null,
  isAscend?: boolean,
  decimal?: number | string | null,
  options: FormatedLcmsOptions = {},
): string => {
  if (!hplcMsSt?.uvvis) {
    return '';
  }

  const {
    lcmsIntegrationsExport: modeOpt,
    includeIntegrationArea = false,
  } = options;
  let lcmsIntegrationsExport = modeOpt;
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = hplcMsSt?.lcmsIntegrationsExport;
  }
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = includeIntegrationArea ? 'both' : 'percent';
  }

  let result = '\n';
  const sections: string[] = [];
  const parsedDecimal = Number.isFinite(decimal)
    ? (decimal as number)
    : Number.parseInt(String(decimal), 10);
  const resolvedDecimal = Number.isFinite(parsedDecimal) ? parsedDecimal : 3;

  const { listWaveLength = [], spectraList = [] } = hplcMsSt.uvvis || {};
  const ms = hplcMsSt.ms || {};
  const tic = hplcMsSt.tic;
  const threshold = hplcMsSt.threshold;

  listWaveLength.forEach((wavelength: number, idx: number) => {
    const spectrum = spectraList[idx];
    if (!spectrum) {
      return;
    }

    const peaks = spectrum.peaks || [];
    const integrations = spectrum.integrations || [];

    const stack = integrations?.[0]?.stack;
    const hasStack = Array.isArray(stack) && stack.length > 0;
    const hasList = !hasStack && Array.isArray(integrations) && integrations.length > 0;
    const hasIntegrations = hasStack || hasList;
    const hasPeaks = peaks.length > 0;
    if (!hasPeaks && !hasIntegrations) {
      return;
    }

    const lines: string[] = [];
    if (isValidLcmsWavelengthLabel(wavelength)) {
      lines.push(`Wavelength ${wavelength} nm:`);
    }

    if (hasPeaks) {
      const sortedPeaks = [...peaks].sort((a: AnyRecord, b: AnyRecord) => b.y - a.y);
      const maxIntensity = sortedPeaks[0].y || 1;

      const peakLines = sortedPeaks.map((peak: AnyRecord) => {
        const rt = peak.x.toFixed(resolvedDecimal);
        const percent = ((peak.y / maxIntensity) * 100).toFixed(1);
        return `${rt} min (${percent}%)`;
      });

      lines.push(`Peaks: ${peakLines.join(', ')}`);
    }

    if (hasIntegrations) {
      const entries = hasStack ? stack : integrations;
      const refAreaCandidate = hasStack
        ? integrations?.[0]?.refArea
        : integrations?.[0]?.refArea ?? integrations?.[0]?.area;
      const refArea = refAreaCandidate && refAreaCandidate > 0 ? refAreaCandidate : 1;
      const sortedIntegrations = [...entries].sort((a: AnyRecord, b: AnyRecord) => a.xL - b.xL);

      const integrationLines = sortedIntegrations.map((integ: AnyRecord) => {
        const rt = integ.xL.toFixed(resolvedDecimal);
        const area = integ.area || integ.absoluteArea || 0;
        const percent = ((area / refArea) * 100).toFixed(1);
        const areaStr = Number.isFinite(area) ? area.toExponential(3) : String(area);
        if (lcmsIntegrationsExport === 'area') {
          return `${rt} min (A=${areaStr})`;
        }
        if (lcmsIntegrationsExport === 'both') {
          return `${rt} min (${percent}%, A=${areaStr})`;
        }
        return `${rt} min (${percent}%)`;
      });
      lines.push(`Integrations: ${integrationLines.join(', ')}`);
    }
    sections.push(lines.join('\n'));
  });
  if (sections.length > 0) {
    result = `\n${sections.join('\n\n')}`;
  }

  const polarity = tic?.polarity || 'positive';
  let polarityKey = 'neutral';
  if (polarity === 'negative') {
    polarityKey = 'negative';
  } else if (polarity === 'positive') {
    polarityKey = 'positive';
  }
  let polarityLabel = '';
  if (polarity === 'negative') {
    polarityLabel = '−';
  } else if (polarity === 'positive') {
    polarityLabel = '+';
  }

  if (tic && ms[polarityKey]) {
    const pageValues = Array.isArray(ms[polarityKey].pageValues) ? ms[polarityKey].pageValues : [];
    const peaksByPage = Array.isArray(ms[polarityKey].peaks) ? ms[polarityKey].peaks : [];
    let currentIndex = -1;
    if (Number.isFinite(tic.currentPageValue) && pageValues.length > 0) {
      currentIndex = pageValues.findIndex(
        (value: number) => Number.isFinite(value) && Math.abs(value - tic.currentPageValue) < 1e-6,
      );
    }
    if (Array.isArray(tic[polarityKey]?.data?.x)) {
      const fallbackIndex = tic[polarityKey].data.x.findIndex(
        (x: number) => Math.abs(x - tic.currentPageValue) < 1e-6,
      );
      if (currentIndex < 0) currentIndex = fallbackIndex;
    }
    if (currentIndex >= 0 && peaksByPage[currentIndex]) {
      const peaks = peaksByPage[currentIndex];
      const maxIntensity = Math.max(...peaks.map((p: AnyRecord) => p.y)) || 1;
      const thresholdValue = (threshold?.value != null) ? threshold.value : 5;

      const filtered = peaks.filter(
        (peak: AnyRecord) => (peak.y / maxIntensity) * 100 >= thresholdValue,
      );

      const sortedPeaks = [...filtered].sort((a: AnyRecord, b: AnyRecord) => {
        if (isAscend) {
          return parseFloat(a.x) - parseFloat(b.x);
        }
        return parseFloat(b.x) - parseFloat(a.x);
      });

      const label = polarityLabel ? `${polarityLabel}ESI` : 'ESI';
      if (result) {
        result += '\n\n';
      }
      const rtPage = tic?.currentPageValue;
      const rtDecimal = Math.max(resolvedDecimal, 3);
      const rtPart = Number.isFinite(rtPage)
        ? `RT ${fixDigit(rtPage, rtDecimal)} min, `
        : '';
      result += `MS (${label}), ${rtPart}m/z (≥${thresholdValue}%):\n`;

      const lines = sortedPeaks.map((peak: AnyRecord) => {
        const mass = fixDigit(peak.x, resolvedDecimal);
        const percent = Math.round((peak.y / maxIntensity) * 100);
        return `${mass} (${percent}%)`;
      });

      result += `  ${lines.join(', ')}`;
    } else {
      if (result) {
        result += '\n\n';
      }
      result += 'MS: No data for current retention time.\n';
    }
  }

  return result;
};

const formatedMS = (
  peaks: Array<{ x: number | string; y: number }>,
  maxY: number,
  decimal = 2,
  isAscend = true,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, number> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || (p.y > orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));

  return ordered.map((o) => `${o.x} (${parseInt(String(100 * o.y / maxY), 10)})`)
    .join(', ');
};

const emLevel = (boundary: AnyRecord, val: number, lowerIsStronger: boolean): string => {
  const { maxY, minY } = boundary;
  const ratio = lowerIsStronger
    ? 100 * (val - minY) / (maxY - minY)
    : 100 * (maxY - val) / (maxY - minY);
  if (ratio > 85) return 'vw';
  if (ratio > 60) return 'w';
  if (ratio > 45) return 'm';
  if (ratio > 30) return 's';
  return 'vs';
};

const formatedEm = (
  peaks: Array<{ x: number | string; y: number }>,
  maxY: number,
  decimal = 2,
  isAscend = true,
  isIntensity = false,
  boundary: AnyRecord = {},
  lowerIsStronger = false,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, number> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || (p.y > orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));

  if (isIntensity) {
    return ordered.map((o) => `${o.x} (${emLevel(boundary, o.y, lowerIsStronger)})`)
      .join(', ');
  }
  return ordered.map((o) => `${o.x}`)
    .join(', ');
};

const formatedUvVis = (
  peaks: Array<{ x: number | string; y: number }>,
  maxY: number,
  decimal = 2,
  isAscend = true,
  isIntensity = false,
  boundary: AnyRecord = {},
  lowerIsStronger = false,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, number> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || (p.y > orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));

  // return ordered.map(o => `${o.x} (${o.y.toFixed(2)})`)
  //   .join(', ');
  return ordered.map((o) => `${o.x}`)
    .join(', ');
};

const formatedEmissions = (
  peaks: Array<{ x: number | string; y: number }>,
  maxY: number,
  decimal = 2,
  isAscend = true,
  isIntensity = false,
  boundary: AnyRecord = {},
  lowerIsStronger = false,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, number> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || (p.y > orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x} nm (${fixDigit(o.y, 2)} a.u.)`).join(', ');
};

const formatedDLSIntensity = (
  peaks: Array<{ x: number | string; y: number }>,
  maxY: number,
  decimal = 2,
  isAscend = true,
  isIntensity = false,
  boundary: AnyRecord = {},
  lowerIsStronger = false,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, string> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || (p.y > Number(orderedMap[x]));
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: fixDigit(p.y, 2) });
    }
  });

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));
  return ordered.map((o) => `${o.x} nm (${o.y} %)`).join(', ');
};

const HPLC_RT_DECIMAL = 2;
const HPLC_VALUE_DECIMAL = 2;
const HPLC_RT_UNIT = 'min';

const formatHplcRetentionTime = (rt: number): string => (
  `${fixDigit(rt, HPLC_RT_DECIMAL)} ${HPLC_RT_UNIT}`
);

const formatHplcAuc = (area: number): string => fixDigit(area, HPLC_VALUE_DECIMAL);

const findHplcPeakRetentionTime = (
  feature: AnyRecord | undefined | null,
  xL: number,
  xU: number,
): number => {
  if (!feature?.data?.[0]) {
    return (xL + xU) / 2;
  }
  const { x, y } = feature.data[0];
  let maxY = -Infinity;
  let rt = (xL + xU) / 2;
  for (let i = 0; i < x.length; i += 1) {
    if (x[i] >= xL && x[i] <= xU && y[i] > maxY) {
      maxY = y[i];
      rt = x[i];
    }
  }
  return rt;
};

const isSameHplcRt = (a: number, b: number): boolean => (
  fixDigit(a, HPLC_RT_DECIMAL) === fixDigit(b, HPLC_RT_DECIMAL)
);

const integrationApexRt = (
  inte: AnyRecord,
  feature?: AnyRecord | null,
  peaks?: AnyRecord[] | null,
): number | null => {
  if (feature?.data?.[0]) {
    return findHplcPeakRetentionTime(feature, inte.xL, inte.xU);
  }
  if (!Array.isArray(peaks)) return null;
  const peaksInRange = peaks.filter((p) => p.x >= inte.xL && p.x <= inte.xU);
  if (peaksInRange.length === 0) return null;
  return peaksInRange.reduce(
    (best, p) => (p.y > best.y ? p : best),
    peaksInRange[0],
  ).x;
};

const findIntegrationForPeak = (
  peakX: number | string,
  stack: AnyRecord[] | undefined | null,
  peaks?: AnyRecord[] | null,
  feature?: AnyRecord | null,
): AnyRecord | null => {
  if (!Array.isArray(stack)) return null;
  const x = parseFloat(String(peakX));
  return stack.find((s) => {
    if (s.xL > x || x > s.xU) return false;
    const apexRt = integrationApexRt(s, feature, peaks);
    return apexRt != null && isSameHplcRt(x, apexRt);
  }) || null;
};

const formatHplcAucPanel = (
  integration?: AnyRecord | null,
  feature?: AnyRecord | null,
): string => {
  if (!integration) return '';
  const stackIntegration = integration.stack;
  if (!Array.isArray(stackIntegration)) return '';

  const entries = stackIntegration
    .filter((inte: AnyRecord) => inte.absoluteArea)
    .map((inte: AnyRecord) => ({
      rt: findHplcPeakRetentionTime(feature, inte.xL, inte.xU),
      area: inte.absoluteArea as number,
    }));

  if (entries.length === 0) return '';

  const sumVal = entries.reduce((sum, e) => sum + e.area, 0);

  return entries
    .map((e) => {
      const areaVal = formatHplcAuc(e.area);
      const percent = fixDigit((e.area * 100) / sumVal, HPLC_VALUE_DECIMAL);
      return `${formatHplcRetentionTime(e.rt)}, AUC=${areaVal} (${percent}%)`;
    })
    .join(', ');
};

const formatedHplcUvVis = (
  peaks: Array<{ x: number | string; y: number }>,
  decimal = 2,
  integration?: AnyRecord | null,
  feature?: AnyRecord | null,
  isAscend = false,
): string => {
  let stack: AnyRecord[] = [];
  if (integration) {
    stack = integration.stack;
  }

  let bestByX: Record<number, number> = {};

  peaks.forEach((p) => {
    const x = Number(p.x);
    const better = bestByX[x] === undefined || (p.y > bestByX[x]);
    if (better) {
      bestByX = Object.assign({}, bestByX, { [x]: p.y });
    }
  });

  const sortFunc = isAscend
    ? (a: { x: number; y: number }, b: { x: number; y: number }) => a.x - b.x
    : (a: { x: number; y: number }, b: { x: number; y: number }) => b.x - a.x;
  const ordered = Object.keys(bestByX)
    .map((k) => ({ x: parseFloat(k), y: bestByX[Number(k)] }))
    .sort(sortFunc);

  const arrResult: string[] = [];
  ordered.forEach((o) => {
    const rt = formatHplcRetentionTime(o.x);
    const yVal = o.y.toFixed(HPLC_VALUE_DECIMAL);
    const inte = findIntegrationForPeak(o.x, stack, peaks, feature);
    const pStr = inte?.absoluteArea
      ? `${rt} (${yVal}, AUC=${formatHplcAuc(inte.absoluteArea)})`
      : `${rt} (${yVal})`;
    arrResult.push(pStr);
  });

  return arrResult.join(', ');
};

const formatedXRD = (
  peaks: Array<{ x: number | string; y: number }>,
  isAscend = true,
  waveLength: { label: string; value: number | string; unit: string },
  temperature: number | string,
): string => {
  const ascendFunc = (a: string, b: string) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a: string, b: string) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap: Record<string, number> = {};

  peaks.forEach((p) => {
    const x = fixDigit(p.x, 1);
    const better = !orderedMap[x] || (p.y > orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, { [x]: p.y });
    }
  });

  const XRDSource = waveLength.label;
  const XRDWavelength = `${waveLength.value} ${waveLength.unit}`;

  const ordered = Object.keys(orderedMap).sort(sortFunc)
    .map((k) => ({ x: k, y: orderedMap[k] }));
  return `(${XRDSource}, ${XRDWavelength}, ${temperature} °C), 2θ [°] (d [nm]): ${ordered.map((o) => `${o.x} (${fixDigit(o.y, 2)})`).join(', ')}`;
};

const rmShiftFromPeaks = (
  peaks: Point2D[],
  shift?: AnyRecord | null,
  atIndex = 0,
): Point2D[] => {
  const peaksXY = ToXY(peaks);
  if (!shift?.shifts) return peaks;
  const rmShiftX = shiftAnchorX(shift.shifts[atIndex]);
  if (rmShiftX == null) return peaks;
  const result = peaksXY.map((p) => {
    const srcX = parseFloat(String(p[0]));
    const x = IsSame(srcX, rmShiftX) ? null : srcX;
    if (!x) return null;
    const y = parseFloat(String(p[1]));
    return { x, y };
  }).filter((r): r is Point2D => r != null);
  return result;
};

const peaksBody = ({
  peaks, layout, decimal, shift, isAscend,
  isIntensity = false, boundary = {},
  integration, atIndex = 0, waveLength, temperature, hplcMsSt = null, feature,
}: AnyRecord): string => {
  const result = rmShiftFromPeaks(peaks, shift, atIndex);

  const ascendFunc = (a: AnyRecord, b: AnyRecord) => parseFloat(a.x) - parseFloat(b.x);
  const descendFunc = (a: AnyRecord, b: AnyRecord) => parseFloat(b.x) - parseFloat(a.x);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const ordered = result.sort(sortFunc);
  const maxY = Math.max(...ordered.map((o) => o.y));

  if (layout === LIST_LAYOUT.LC_MS) {
    return formatedLCMS(hplcMsSt, isAscend, decimal);
  }
  if (layout === LIST_LAYOUT.MS) {
    return formatedMS(ordered, maxY, decimal, isAscend);
  }
  if (layout === LIST_LAYOUT.IR) {
    return formatedEm(ordered, maxY, decimal, isAscend, isIntensity, boundary, true);
  }
  if (layout === LIST_LAYOUT.UVVIS) {
    return formatedUvVis(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.HPLC_UVVIS) {
    return formatedHplcUvVis(ordered, decimal, integration, feature, isAscend);
  }
  if (layout === LIST_LAYOUT.EMISSIONS) {
    return formatedEmissions(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.DLS_INTENSITY) {
    return formatedDLSIntensity(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.RAMAN
    || layout === LIST_LAYOUT.TGA
    || layout === LIST_LAYOUT.DSC
    || layout === LIST_LAYOUT.CYCLIC_VOLTAMMETRY
    || layout === LIST_LAYOUT.CDS
    || layout === LIST_LAYOUT.SEC
    || layout === LIST_LAYOUT.GC) {
    return formatedEm(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === LIST_LAYOUT.XRD) {
    return formatedXRD(ordered, isAscend, waveLength, temperature);
  }
  return ordered.map((o) => fixDigit(o.x, decimal)).join(', ');
};

const peaksWrapper = (
  layout: string,
  shift?: AnyRecord | null,
  atIndex = 0,
): { head: string; tail: string } => {
  let solvTxt = '';
  const selectedShift = shift?.shifts ? shift.shifts[atIndex] : shift;
  if (selectedShift?.ref?.label) {
    solvTxt = ` (${selectedShift.ref.label})`;
  }

  if (layout === LIST_LAYOUT.PLAIN || layout === LIST_LAYOUT.DLS_ACF) {
    return { head: '', tail: '' };
  }

  const ops = spectraOps[layout];
  if (!ops) {
    return { head: '', tail: '' };
  }
  return { head: `${ops.head}${solvTxt} = `, tail: ops.tail };
};

const isNmrLayout = (layoutSt?: string | null): boolean => (
  ([LIST_LAYOUT.H1, LIST_LAYOUT.C13, LIST_LAYOUT.F19, LIST_LAYOUT.P31,
    LIST_LAYOUT.N15, LIST_LAYOUT.Si29] as string[]).indexOf(layoutSt as string) >= 0
);
const is29SiLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.Si29 === layoutSt);
const is15NLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.N15 === layoutSt);
const is31PLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.P31 === layoutSt);
const is19FLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.F19 === layoutSt);
const is13CLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.C13 === layoutSt);
const is1HLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.H1 === layoutSt);
const isMsLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.MS === layoutSt);
const isPlainLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.PLAIN === layoutSt);
// The layout a RESETALL payload (a viewer's feature) asks for, or null to keep the
// current one. PLAIN or missing only says the datatype was not recognised -- not a
// layout choice -- so a viewer remounting under a layout picked by hand must not
// reset it. Every reducer that takes a layout from RESETALL must use this.
const resetAllLayout = (feature?: AnyRecord | null): string | null => {
  const layout = feature?.operation?.layout;
  return (layout && layout !== LIST_LAYOUT.PLAIN) ? layout : null;
};
const isIrLayout = (layoutSt?: string | null): boolean => (
  [LIST_LAYOUT.IR, 'INFRARED'].indexOf(layoutSt as string) >= 0
);
const isRamanLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.RAMAN === layoutSt);
const isUvVisLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.UVVIS === layoutSt);
const isHplcUvVisLayout = (layoutSt?: string | null): boolean => (
  LIST_LAYOUT.HPLC_UVVIS === layoutSt
);
const isTGALayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.TGA === layoutSt);
const isDSCLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.DSC === layoutSt);
const isXRDLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.XRD === layoutSt);
const isCyclicVoltaLayout = (layoutSt?: string | null): boolean => (
  LIST_LAYOUT.CYCLIC_VOLTAMMETRY === layoutSt
);
const isCDSLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.CDS === layoutSt);
const isSECLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.SEC === layoutSt);
const isGCLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.GC === layoutSt);
const isLCMsLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.LC_MS === layoutSt);
const isEmWaveLayout = (layoutSt?: string | null): boolean => (
  ([LIST_LAYOUT.IR, LIST_LAYOUT.RAMAN, LIST_LAYOUT.UVVIS,
    LIST_LAYOUT.HPLC_UVVIS] as string[]).indexOf(layoutSt as string) >= 0
);
const hasMultiCurves = (layoutSt?: string | null): boolean => (
  ([
    LIST_LAYOUT.CYCLIC_VOLTAMMETRY, LIST_LAYOUT.SEC, LIST_LAYOUT.GC, LIST_LAYOUT.AIF,
  ] as string[]).indexOf(layoutSt as string) >= 0
);
const isAIFLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.AIF === layoutSt);
const isEmissionsLayout = (layoutSt?: string | null): boolean => (
  LIST_LAYOUT.EMISSIONS === layoutSt
);
const isDLSACFLayout = (layoutSt?: string | null): boolean => (LIST_LAYOUT.DLS_ACF === layoutSt);
const isDLSIntensityLayout = (layoutSt?: string | null): boolean => (
  LIST_LAYOUT.DLS_INTENSITY === layoutSt
);

// Layouts drawn ascending left-to-right; anything else gets the NMR/IR-style reversed
// x-axis. Shared by every line/multi focus, so an entity keeps its axis direction
// however many curves are selected. Keep in step with chem-spectra-app's
// SpectrumTechnique.x_reversed, which draws the backend's preview image.
const isNonReversedXLayout = (layoutSt?: string | null): boolean => (
  ([
    LIST_LAYOUT.UVVIS, LIST_LAYOUT.HPLC_UVVIS,
    LIST_LAYOUT.TGA, LIST_LAYOUT.DSC,
    LIST_LAYOUT.XRD, LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
    LIST_LAYOUT.CDS, LIST_LAYOUT.DLS_ACF, LIST_LAYOUT.SEC, LIST_LAYOUT.GC,
    LIST_LAYOUT.EMISSIONS, LIST_LAYOUT.DLS_INTENSITY, LIST_LAYOUT.AIF,
    LIST_LAYOUT.PLAIN,
  ] as string[]).indexOf(layoutSt as string) >= 0
);

const getNmrTyp = (layout?: string | null): string => {
  switch (layout) {
    case LIST_LAYOUT.H1:
      return 'H';
    case LIST_LAYOUT.C13:
      return 'C';
    case LIST_LAYOUT.F19:
      return 'F';
    case LIST_LAYOUT.P31:
      return 'P';
    case LIST_LAYOUT.N15:
      return 'N';
    case LIST_LAYOUT.Si29:
      return 'Si';
    default:
      return '';
  }
};

const formatPeaksByPrediction = (
  peaks: Array<{ x: number; [key: string]: any }>,
  layout: string,
  isAscend: boolean,
  decimal: number,
  predictions: Array<{ real: number; [key: string]: any }> = [],
): string => {
  const pDict: Record<string, number> = {};
  peaks.forEach((p) => {
    pDict[p.x.toFixed(decimal)] = 0;
  });

  predictions.forEach((p) => {
    const key = p.real.toFixed(decimal);
    if (typeof pDict[key] === 'number') {
      pDict[key] += 1;
    }
  });

  const typ = getNmrTyp(layout);

  const ascendFunc = (a: { k: string }, b: { k: string }) => parseFloat(a.k) - parseFloat(b.k);
  const descendFunc = (a: { k: string }, b: { k: string }) => parseFloat(b.k) - parseFloat(a.k);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const pArr = Object.keys(pDict).map((k) => {
    if (pDict[k] === 1) return { k, v: k };
    return { k, v: `${k} (${pDict[k]}${typ})` };
  }).sort(sortFunc);

  const body = pArr.map((p) => p.v).join(', ');
  return body;
};

const compareColors = (idx: number): string => (
  ['#ABB2B9', '#EDBB99', '#ABEBC6', '#D2B4DE', '#F9E79F'][idx % 5]
);

const mutiEntitiesColors = (idx: number): string => (
  ['#2980b9', '#e4b423', '#8e44ad', '#2c3e50', '#6D214F', '#182C61', '#BDC581'][idx % 7]
);

const strNumberFixedDecimal = (number: number, decimal = -1): string => {
  if (decimal <= 0) {
    return `${number}`;
  }
  return number.toFixed(Math.max(decimal, (number.toString().split('.')[1] || []).length));
};

const strNumberFixedLength = (number: number, maxLength = -1): string => {
  if (maxLength <= 0) {
    return `${number}`;
  }
  const splittedNum = number.toString().split('.') || [];
  if (splittedNum.length === 0) {
    return `${number}`;
  }

  const integerPart = splittedNum[0];
  if ((number >= 0 && maxLength <= integerPart.length)|| (number < 0 && maxLength <= integerPart.length - 1)) { // eslint-disable-line
    return `${Math.round(number)}`;
  }

  const lengthToFix = number >= 0 ? maxLength - integerPart.length : maxLength - integerPart.length + 1; // eslint-disable-line

  return number.toFixed(lengthToFix);
};

export interface QuillOp {
  insert: string;
  attributes?: {
    script: string;
  };
}

const inlineNotation = (
  layout: string,
  data: AnyRecord,
  sampleName = '',
): { quillData: QuillOp[]; formattedString: string } => {
  let formattedString = '';
  let quillData: QuillOp[] = [];
  const { scanRate, voltaData } = data;
  switch (layout) {
    case LIST_LAYOUT.CYCLIC_VOLTAMMETRY: {
      if (!voltaData) {
        break;
      }
      let refString = '';
      let nonRefString = '';
      let refOps: QuillOp[] = [];
      const nonRefOps: QuillOp[] = [];
      const { listPeaks, xyData } = voltaData;
      const { x } = xyData;
      listPeaks.forEach((item: AnyRecord) => {
        const {
          isRef, e12, max, min,
        } = item;
        const e12Str = e12 ? strNumberFixedLength(e12, 3) : '0';
        const scanRateStr = scanRate ? strNumberFixedLength(scanRate, 3) : '0';
        if (isRef) {
          const posNegString = x[0] > x[1] ? 'neg.' : 'pos.';
          refString = `CV (<conc. of sample> mM in <solvent> vs. Ref (Fc+/Fc) = ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):`;
          refOps = [
            { insert: 'CV (<conc. of sample> mM in <solvent> vs. Ref ' },
            { insert: '(Fc' },
            { insert: '+', attributes: { script: 'super' } },
            { insert: '/Fc) ' },
            { insert: `= ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):` },
          ];
        } else {
          const delta = (max && min) ? strNumberFixedLength(Math.abs(max.x - min.x) * 1000, 3) : '0';
          nonRefString += `\nE1/2 = ([${sampleName}] , ΔEp) = ${e12Str} V (${delta} mV)`;
          const currentNoneOps: QuillOp[] = [
            { insert: '\nE' },
            { insert: '1/2', attributes: { script: 'sub' } },
            { insert: ` = ([${sampleName}] , ΔE` },
            { insert: 'p', attributes: { script: 'sub' } },
            { insert: `) = ${e12Str} V (${delta} mV)` },
          ];
          nonRefOps.push(...currentNoneOps);
        }
      });

      formattedString = refString + nonRefString;
      quillData = [...refOps, ...nonRefOps];
      break;
    }
    default:
      break;
  }

  return { quillData, formattedString };
};

const Format = {
  toPeakStr,
  extractUvvisLcmsPeaks,
  buildData,
  spectraDigit,
  spectraOps,
  peaksBody,
  peaksWrapper,
  rmRef,
  rmShiftFromPeaks,
  isNmrLayout,
  is13CLayout,
  is1HLayout,
  is19FLayout,
  is31PLayout,
  is15NLayout,
  is29SiLayout,
  isMsLayout,
  isPlainLayout,
  resetAllLayout,
  isIrLayout,
  isRamanLayout,
  isUvVisLayout,
  isHplcUvVisLayout,
  isTGALayout,
  isDSCLayout,
  isXRDLayout,
  isCyclicVoltaLayout,
  isCDSLayout,
  isSECLayout,
  isEmissionsLayout,
  isDLSIntensityLayout,
  isEmWaveLayout,
  isGCLayout,
  isLCMsLayout,
  fixDigit,
  clampDecimalPlaces,
  formatPeaksByPrediction,
  formatedMS,
  formatedEm,
  calcMpyCenter,
  compareColors,
  mutiEntitiesColors,
  hasMultiCurves,
  isAIFLayout,
  isDLSACFLayout,
  isNonReversedXLayout,
  strNumberFixedDecimal,
  formatedXRD,
  strNumberFixedLength,
  inlineNotation,
  formatedLCMS,
  formatHplcAucPanel,
  formatedHplcUvVis,
};

export default Format;
