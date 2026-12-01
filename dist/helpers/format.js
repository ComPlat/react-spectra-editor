"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _converter = require("./converter");
var _list_layout = require("../constants/list_layout");
var _multiplicity_calc = require("./multiplicity_calc");
/* eslint-disable prefer-destructuring */
/* eslint-disable no-mixed-operators, prefer-object-spread,
function-paren-newline, no-unused-vars, @typescript-eslint/no-unused-vars, default-param-last */

const spectraDigit = layout => {
  switch (layout) {
    case _list_layout.LIST_LAYOUT.IR:
    case _list_layout.LIST_LAYOUT.RAMAN:
    case _list_layout.LIST_LAYOUT.UVVIS:
    case _list_layout.LIST_LAYOUT.HPLC_UVVIS:
    case _list_layout.LIST_LAYOUT.TGA:
    case _list_layout.LIST_LAYOUT.DSC:
    case _list_layout.LIST_LAYOUT.XRD:
    case _list_layout.LIST_LAYOUT.CDS:
    case _list_layout.LIST_LAYOUT.SEC:
    case _list_layout.LIST_LAYOUT.GC:
    case _list_layout.LIST_LAYOUT.LC_MS:
    case _list_layout.LIST_LAYOUT.MS:
      return 0;
    case _list_layout.LIST_LAYOUT.C13:
      return 1;
    case _list_layout.LIST_LAYOUT.H1:
    case _list_layout.LIST_LAYOUT.F19:
    case _list_layout.LIST_LAYOUT.P31:
    case _list_layout.LIST_LAYOUT.N15:
    case _list_layout.LIST_LAYOUT.Si29:
    case _list_layout.LIST_LAYOUT.PLAIN:
    case _list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY:
    default:
      return 2;
  }
};
const fixDigit = (input, precision) => {
  const output = Number(input) || 0.0;
  return output.toFixed(precision);
};

/**
 * Integer 0–20 for toFixed; invalid input uses fallback.
 * Default 3 preserves legacy cursor precision.
 */
const clampDecimalPlaces = (value, fallback = 3) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(20, Math.trunc(n)));
};
const buildData = entity => {
  if (!entity) return {
    isExist: false
  };
  const sp = entity && entity.spectrum;
  const xLabel = sp ? `X (${sp.xUnit})` : '';
  const yLabel = sp ? `Y (${sp.yUnit})` : '';
  return {
    entity,
    xLabel,
    yLabel,
    isExist: true
  };
};
const toPeakStr = peaks => {
  const arr = peaks.map(p => `${p.x},${p.y}`);
  const str = arr.join('#');
  return str;
};
const extractUvvisLcmsPeaks = hplcMsSt => {
  if (!hplcMsSt?.uvvis) {
    return '{}';
  }
  const {
    listWaveLength = [],
    spectraList = []
  } = hplcMsSt.uvvis;
  const byWavelength = {};
  spectraList.forEach((spectrum, idx) => {
    const wl = listWaveLength[idx];
    const wlKey = String(Math.round(wl));
    (spectrum.peaks || []).forEach((p, n) => {
      if (!byWavelength[wlKey]) byWavelength[wlKey] = [];
      byWavelength[wlKey].push({
        x: p.x,
        y: p.y
      });
    });
  });
  return JSON.stringify(byWavelength);
};
const spectraOps = {
  [_list_layout.LIST_LAYOUT.PLAIN]: {
    head: '',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.H1]: {
    head: '1H',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.C13]: {
    head: '13C',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.F19]: {
    head: '19F',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.P31]: {
    head: '31P',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.N15]: {
    head: '15N',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.Si29]: {
    head: '29Si',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.IR]: {
    head: 'IR',
    tail: ' cm-1'
  },
  [_list_layout.LIST_LAYOUT.RAMAN]: {
    head: 'RAMAN',
    tail: ' cm-1'
  },
  [_list_layout.LIST_LAYOUT.UVVIS]: {
    head: 'UV-VIS (absorption, solvent), λmax',
    tail: ' nm'
  },
  [_list_layout.LIST_LAYOUT.HPLC_UVVIS]: {
    head: 'HPLC UV/VIS (transmittance)',
    tail: ''
  },
  [_list_layout.LIST_LAYOUT.TGA]: {
    head: 'THERMOGRAVIMETRIC ANALYSIS',
    tail: ' SECONDS'
  },
  [_list_layout.LIST_LAYOUT.DSC]: {
    head: 'DIFFERENTIAL SCANNING CALORIMETRY',
    tail: ' SECONDS'
  },
  [_list_layout.LIST_LAYOUT.MS]: {
    head: 'MASS',
    tail: ' m/z'
  },
  [_list_layout.LIST_LAYOUT.XRD]: {
    head: 'XRD',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: {
    head: 'CV',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.CDS]: {
    head: 'CIRCULAR DICHROISM SPECTROSCOPY',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.SEC]: {
    head: 'SIZE EXCLUSION CHROMATOGRAPHY',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.GC]: {
    head: 'GAS CHROMATOGRAPHY',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.EMISSIONS]: {
    head: 'EMISSION',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.DLS_INTENSITY]: {
    head: 'DLS',
    tail: '.'
  },
  [_list_layout.LIST_LAYOUT.LC_MS]: {
    head: 'HPLC UV/VIS',
    tail: ''
  }
};
const shiftAnchorX = selectedShift => {
  if (!selectedShift) return null;
  const x = selectedShift.ref?.value ?? selectedShift.peak?.x;
  return x == null ? null : x;
};
const rmRef = (peaks, shift, atIndex = 0) => {
  if (!shift?.shifts) return peaks;
  const refValue = shiftAnchorX(shift.shifts[atIndex]);
  if (refValue == null) return peaks;
  return peaks.map(p => (0, _converter.IsSame)(p.x, refValue) ? null : p).filter(r => r != null);
};
const isValidLcmsWavelengthLabel = wl => Number.isFinite(wl) && wl > 0;
const LCMS_INTEGRATION_EXPORT_MODES = ['percent', 'area', 'both'];
const isLcmsIntegrationExportMode = v => typeof v === 'string' && LCMS_INTEGRATION_EXPORT_MODES.includes(v);
const formatedLCMS = (hplcMsSt, isAscend, decimal, options = {}) => {
  if (!hplcMsSt?.uvvis) {
    return '';
  }
  const {
    lcmsIntegrationsExport: modeOpt,
    includeIntegrationArea = false
  } = options;
  let lcmsIntegrationsExport = modeOpt;
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = hplcMsSt?.lcmsIntegrationsExport;
  }
  if (!isLcmsIntegrationExportMode(lcmsIntegrationsExport)) {
    lcmsIntegrationsExport = includeIntegrationArea ? 'both' : 'percent';
  }
  let result = '\n';
  const sections = [];
  const parsedDecimal = Number.isFinite(decimal) ? decimal : Number.parseInt(String(decimal), 10);
  const resolvedDecimal = Number.isFinite(parsedDecimal) ? parsedDecimal : 3;
  const {
    listWaveLength = [],
    spectraList = []
  } = hplcMsSt.uvvis || {};
  const ms = hplcMsSt.ms || {};
  const tic = hplcMsSt.tic;
  const threshold = hplcMsSt.threshold;
  listWaveLength.forEach((wavelength, idx) => {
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
    const lines = [];
    if (isValidLcmsWavelengthLabel(wavelength)) {
      lines.push(`Wavelength ${wavelength} nm:`);
    }
    if (hasPeaks) {
      const sortedPeaks = [...peaks].sort((a, b) => b.y - a.y);
      const maxIntensity = sortedPeaks[0].y || 1;
      const peakLines = sortedPeaks.map(peak => {
        const rt = peak.x.toFixed(resolvedDecimal);
        const percent = (peak.y / maxIntensity * 100).toFixed(1);
        return `${rt} min (${percent}%)`;
      });
      lines.push(`Peaks: ${peakLines.join(', ')}`);
    }
    if (hasIntegrations) {
      const entries = hasStack ? stack : integrations;
      const refAreaCandidate = hasStack ? integrations?.[0]?.refArea : integrations?.[0]?.refArea ?? integrations?.[0]?.area;
      const refArea = refAreaCandidate && refAreaCandidate > 0 ? refAreaCandidate : 1;
      const sortedIntegrations = [...entries].sort((a, b) => a.xL - b.xL);
      const integrationLines = sortedIntegrations.map(integ => {
        const rt = integ.xL.toFixed(resolvedDecimal);
        const area = integ.area || integ.absoluteArea || 0;
        const percent = (area / refArea * 100).toFixed(1);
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
      currentIndex = pageValues.findIndex(value => Number.isFinite(value) && Math.abs(value - tic.currentPageValue) < 1e-6);
    }
    if (Array.isArray(tic[polarityKey]?.data?.x)) {
      const fallbackIndex = tic[polarityKey].data.x.findIndex(x => Math.abs(x - tic.currentPageValue) < 1e-6);
      if (currentIndex < 0) currentIndex = fallbackIndex;
    }
    if (currentIndex >= 0 && peaksByPage[currentIndex]) {
      const peaks = peaksByPage[currentIndex];
      const maxIntensity = Math.max(...peaks.map(p => p.y)) || 1;
      const thresholdValue = threshold?.value != null ? threshold.value : 5;
      const filtered = peaks.filter(peak => peak.y / maxIntensity * 100 >= thresholdValue);
      const sortedPeaks = [...filtered].sort((a, b) => {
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
      const rtPart = Number.isFinite(rtPage) ? `RT ${fixDigit(rtPage, rtDecimal)} min, ` : '';
      result += `MS (${label}), ${rtPart}m/z (≥${thresholdValue}%):\n`;
      const lines = sortedPeaks.map(peak => {
        const mass = fixDigit(peak.x, resolvedDecimal);
        const percent = Math.round(peak.y / maxIntensity * 100);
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
const formatedMS = (peaks, maxY, decimal = 2, isAscend = true) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: p.y
      });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));
  return ordered.map(o => `${o.x} (${parseInt(String(100 * o.y / maxY), 10)})`).join(', ');
};
const emLevel = (boundary, val, lowerIsStronger) => {
  const {
    maxY,
    minY
  } = boundary;
  const ratio = lowerIsStronger ? 100 * (val - minY) / (maxY - minY) : 100 * (maxY - val) / (maxY - minY);
  if (ratio > 85) return 'vw';
  if (ratio > 60) return 'w';
  if (ratio > 45) return 'm';
  if (ratio > 30) return 's';
  return 'vs';
};
const formatedEm = (peaks, maxY, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: p.y
      });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));
  if (isIntensity) {
    return ordered.map(o => `${o.x} (${emLevel(boundary, o.y, lowerIsStronger)})`).join(', ');
  }
  return ordered.map(o => `${o.x}`).join(', ');
};
const formatedUvVis = (peaks, maxY, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: p.y
      });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));

  // return ordered.map(o => `${o.x} (${o.y.toFixed(2)})`)
  //   .join(', ');
  return ordered.map(o => `${o.x}`).join(', ');
};
const formatedEmissions = (peaks, maxY, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: p.y
      });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));
  return ordered.map(o => `${o.x} nm (${fixDigit(o.y, 2)} a.u.)`).join(', ');
};
const formatedDLSIntensity = (peaks, maxY, decimal = 2, isAscend = true, isIntensity = false, boundary = {}, lowerIsStronger = false) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, decimal);
    const better = !orderedMap[x] || p.y > Number(orderedMap[x]);
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: fixDigit(p.y, 2)
      });
    }
  });
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));
  return ordered.map(o => `${o.x} nm (${o.y} %)`).join(', ');
};
const HPLC_RT_DECIMAL = 2;
const HPLC_VALUE_DECIMAL = 2;
const HPLC_RT_UNIT = 'min';
const formatHplcRetentionTime = rt => `${fixDigit(rt, HPLC_RT_DECIMAL)} ${HPLC_RT_UNIT}`;
const formatHplcAuc = area => fixDigit(area, HPLC_VALUE_DECIMAL);
const findHplcPeakRetentionTime = (feature, xL, xU) => {
  if (!feature?.data?.[0]) {
    return (xL + xU) / 2;
  }
  const {
    x,
    y
  } = feature.data[0];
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
const isSameHplcRt = (a, b) => fixDigit(a, HPLC_RT_DECIMAL) === fixDigit(b, HPLC_RT_DECIMAL);
const integrationApexRt = (inte, feature, peaks) => {
  if (feature?.data?.[0]) {
    return findHplcPeakRetentionTime(feature, inte.xL, inte.xU);
  }
  if (!Array.isArray(peaks)) return null;
  const peaksInRange = peaks.filter(p => p.x >= inte.xL && p.x <= inte.xU);
  if (peaksInRange.length === 0) return null;
  return peaksInRange.reduce((best, p) => p.y > best.y ? p : best, peaksInRange[0]).x;
};
const findIntegrationForPeak = (peakX, stack, peaks, feature) => {
  if (!Array.isArray(stack)) return null;
  const x = parseFloat(String(peakX));
  return stack.find(s => {
    if (s.xL > x || x > s.xU) return false;
    const apexRt = integrationApexRt(s, feature, peaks);
    return apexRt != null && isSameHplcRt(x, apexRt);
  }) || null;
};
const formatHplcAucPanel = (integration, feature) => {
  if (!integration) return '';
  const stackIntegration = integration.stack;
  if (!Array.isArray(stackIntegration)) return '';
  const entries = stackIntegration.filter(inte => inte.absoluteArea).map(inte => ({
    rt: findHplcPeakRetentionTime(feature, inte.xL, inte.xU),
    area: inte.absoluteArea
  }));
  if (entries.length === 0) return '';
  const sumVal = entries.reduce((sum, e) => sum + e.area, 0);
  return entries.map(e => {
    const areaVal = formatHplcAuc(e.area);
    const percent = fixDigit(e.area * 100 / sumVal, HPLC_VALUE_DECIMAL);
    return `${formatHplcRetentionTime(e.rt)}, AUC=${areaVal} (${percent}%)`;
  }).join(', ');
};
const formatedHplcUvVis = (peaks, decimal = 2, integration, feature, isAscend = false) => {
  let stack = [];
  if (integration) {
    stack = integration.stack;
  }
  let bestByX = {};
  peaks.forEach(p => {
    const x = Number(p.x);
    const better = bestByX[x] === undefined || p.y > bestByX[x];
    if (better) {
      bestByX = Object.assign({}, bestByX, {
        [x]: p.y
      });
    }
  });
  const sortFunc = isAscend ? (a, b) => a.x - b.x : (a, b) => b.x - a.x;
  const ordered = Object.keys(bestByX).map(k => ({
    x: parseFloat(k),
    y: bestByX[Number(k)]
  })).sort(sortFunc);
  const arrResult = [];
  ordered.forEach(o => {
    const rt = formatHplcRetentionTime(o.x);
    const yVal = o.y.toFixed(HPLC_VALUE_DECIMAL);
    const inte = findIntegrationForPeak(o.x, stack, peaks, feature);
    const pStr = inte?.absoluteArea ? `${rt} (${yVal}, AUC=${formatHplcAuc(inte.absoluteArea)})` : `${rt} (${yVal})`;
    arrResult.push(pStr);
  });
  return arrResult.join(', ');
};
const formatedXRD = (peaks, isAscend = true, waveLength, temperature) => {
  const ascendFunc = (a, b) => parseFloat(a) - parseFloat(b);
  const descendFunc = (a, b) => parseFloat(b) - parseFloat(a);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  let orderedMap = {};
  peaks.forEach(p => {
    const x = fixDigit(p.x, 1);
    const better = !orderedMap[x] || p.y > orderedMap[x];
    if (better) {
      orderedMap = Object.assign({}, orderedMap, {
        [x]: p.y
      });
    }
  });
  const XRDSource = waveLength.label;
  const XRDWavelength = `${waveLength.value} ${waveLength.unit}`;
  const ordered = Object.keys(orderedMap).sort(sortFunc).map(k => ({
    x: k,
    y: orderedMap[k]
  }));
  return `(${XRDSource}, ${XRDWavelength}, ${temperature} °C), 2θ [°] (d [nm]): ${ordered.map(o => `${o.x} (${fixDigit(o.y, 2)})`).join(', ')}`;
};
const rmShiftFromPeaks = (peaks, shift, atIndex = 0) => {
  const peaksXY = (0, _converter.ToXY)(peaks);
  if (!shift?.shifts) return peaks;
  const rmShiftX = shiftAnchorX(shift.shifts[atIndex]);
  if (rmShiftX == null) return peaks;
  const result = peaksXY.map(p => {
    const srcX = parseFloat(String(p[0]));
    const x = (0, _converter.IsSame)(srcX, rmShiftX) ? null : srcX;
    if (!x) return null;
    const y = parseFloat(String(p[1]));
    return {
      x,
      y
    };
  }).filter(r => r != null);
  return result;
};
const peaksBody = ({
  peaks,
  layout,
  decimal,
  shift,
  isAscend,
  isIntensity = false,
  boundary = {},
  integration,
  atIndex = 0,
  waveLength,
  temperature,
  hplcMsSt = null,
  feature
}) => {
  const result = rmShiftFromPeaks(peaks, shift, atIndex);
  const ascendFunc = (a, b) => parseFloat(a.x) - parseFloat(b.x);
  const descendFunc = (a, b) => parseFloat(b.x) - parseFloat(a.x);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const ordered = result.sort(sortFunc);
  const maxY = Math.max(...ordered.map(o => o.y));
  if (layout === _list_layout.LIST_LAYOUT.LC_MS) {
    return formatedLCMS(hplcMsSt, isAscend, decimal);
  }
  if (layout === _list_layout.LIST_LAYOUT.MS) {
    return formatedMS(ordered, maxY, decimal, isAscend);
  }
  if (layout === _list_layout.LIST_LAYOUT.IR) {
    return formatedEm(ordered, maxY, decimal, isAscend, isIntensity, boundary, true);
  }
  if (layout === _list_layout.LIST_LAYOUT.UVVIS) {
    return formatedUvVis(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === _list_layout.LIST_LAYOUT.HPLC_UVVIS) {
    return formatedHplcUvVis(ordered, decimal, integration, feature, isAscend);
  }
  if (layout === _list_layout.LIST_LAYOUT.EMISSIONS) {
    return formatedEmissions(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === _list_layout.LIST_LAYOUT.DLS_INTENSITY) {
    return formatedDLSIntensity(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === _list_layout.LIST_LAYOUT.RAMAN || layout === _list_layout.LIST_LAYOUT.TGA || layout === _list_layout.LIST_LAYOUT.DSC || layout === _list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY || layout === _list_layout.LIST_LAYOUT.CDS || layout === _list_layout.LIST_LAYOUT.SEC || layout === _list_layout.LIST_LAYOUT.GC) {
    return formatedEm(ordered, maxY, decimal, isAscend, isIntensity, boundary, false);
  }
  if (layout === _list_layout.LIST_LAYOUT.XRD) {
    return formatedXRD(ordered, isAscend, waveLength, temperature);
  }
  return ordered.map(o => fixDigit(o.x, decimal)).join(', ');
};
const peaksWrapper = (layout, shift, atIndex = 0) => {
  let solvTxt = '';
  const selectedShift = shift?.shifts ? shift.shifts[atIndex] : shift;
  if (selectedShift?.ref?.label) {
    solvTxt = ` (${selectedShift.ref.label})`;
  }
  if (layout === _list_layout.LIST_LAYOUT.PLAIN || layout === _list_layout.LIST_LAYOUT.DLS_ACF) {
    return {
      head: '',
      tail: ''
    };
  }
  const ops = spectraOps[layout];
  if (!ops) {
    return {
      head: '',
      tail: ''
    };
  }
  return {
    head: `${ops.head}${solvTxt} = `,
    tail: ops.tail
  };
};
const isNmrLayout = layoutSt => [_list_layout.LIST_LAYOUT.H1, _list_layout.LIST_LAYOUT.C13, _list_layout.LIST_LAYOUT.F19, _list_layout.LIST_LAYOUT.P31, _list_layout.LIST_LAYOUT.N15, _list_layout.LIST_LAYOUT.Si29].indexOf(layoutSt) >= 0;
const is29SiLayout = layoutSt => _list_layout.LIST_LAYOUT.Si29 === layoutSt;
const is15NLayout = layoutSt => _list_layout.LIST_LAYOUT.N15 === layoutSt;
const is31PLayout = layoutSt => _list_layout.LIST_LAYOUT.P31 === layoutSt;
const is19FLayout = layoutSt => _list_layout.LIST_LAYOUT.F19 === layoutSt;
const is13CLayout = layoutSt => _list_layout.LIST_LAYOUT.C13 === layoutSt;
const is1HLayout = layoutSt => _list_layout.LIST_LAYOUT.H1 === layoutSt;
const isMsLayout = layoutSt => _list_layout.LIST_LAYOUT.MS === layoutSt;
const isPlainLayout = layoutSt => _list_layout.LIST_LAYOUT.PLAIN === layoutSt;
// The layout a RESETALL payload (a viewer's feature) asks for, or null to keep the
// current one. PLAIN or missing only says the datatype was not recognised -- not a
// layout choice -- so a viewer remounting under a layout picked by hand must not
// reset it. Every reducer that takes a layout from RESETALL must use this.
const resetAllLayout = feature => {
  const layout = feature?.operation?.layout;
  return layout && layout !== _list_layout.LIST_LAYOUT.PLAIN ? layout : null;
};
const isIrLayout = layoutSt => [_list_layout.LIST_LAYOUT.IR, 'INFRARED'].indexOf(layoutSt) >= 0;
const isRamanLayout = layoutSt => _list_layout.LIST_LAYOUT.RAMAN === layoutSt;
const isUvVisLayout = layoutSt => _list_layout.LIST_LAYOUT.UVVIS === layoutSt;
const isHplcUvVisLayout = layoutSt => _list_layout.LIST_LAYOUT.HPLC_UVVIS === layoutSt;
const isTGALayout = layoutSt => _list_layout.LIST_LAYOUT.TGA === layoutSt;
const isDSCLayout = layoutSt => _list_layout.LIST_LAYOUT.DSC === layoutSt;
const isXRDLayout = layoutSt => _list_layout.LIST_LAYOUT.XRD === layoutSt;
const isCyclicVoltaLayout = layoutSt => _list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY === layoutSt;
const isCDSLayout = layoutSt => _list_layout.LIST_LAYOUT.CDS === layoutSt;
const isSECLayout = layoutSt => _list_layout.LIST_LAYOUT.SEC === layoutSt;
const isGCLayout = layoutSt => _list_layout.LIST_LAYOUT.GC === layoutSt;
const isLCMsLayout = layoutSt => _list_layout.LIST_LAYOUT.LC_MS === layoutSt;
const isEmWaveLayout = layoutSt => [_list_layout.LIST_LAYOUT.IR, _list_layout.LIST_LAYOUT.RAMAN, _list_layout.LIST_LAYOUT.UVVIS, _list_layout.LIST_LAYOUT.HPLC_UVVIS].indexOf(layoutSt) >= 0;
const hasMultiCurves = layoutSt => [_list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY, _list_layout.LIST_LAYOUT.SEC, _list_layout.LIST_LAYOUT.GC, _list_layout.LIST_LAYOUT.AIF].indexOf(layoutSt) >= 0;
const isAIFLayout = layoutSt => _list_layout.LIST_LAYOUT.AIF === layoutSt;
const isEmissionsLayout = layoutSt => _list_layout.LIST_LAYOUT.EMISSIONS === layoutSt;
const isDLSACFLayout = layoutSt => _list_layout.LIST_LAYOUT.DLS_ACF === layoutSt;
const isDLSIntensityLayout = layoutSt => _list_layout.LIST_LAYOUT.DLS_INTENSITY === layoutSt;

// Layouts drawn ascending left-to-right; anything else gets the NMR/IR-style reversed
// x-axis. Shared by every line/multi focus, so an entity keeps its axis direction
// however many curves are selected. Keep in step with chem-spectra-app's
// SpectrumTechnique.x_reversed, which draws the backend's preview image.
const isNonReversedXLayout = layoutSt => [_list_layout.LIST_LAYOUT.UVVIS, _list_layout.LIST_LAYOUT.HPLC_UVVIS, _list_layout.LIST_LAYOUT.TGA, _list_layout.LIST_LAYOUT.DSC, _list_layout.LIST_LAYOUT.XRD, _list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY, _list_layout.LIST_LAYOUT.CDS, _list_layout.LIST_LAYOUT.DLS_ACF, _list_layout.LIST_LAYOUT.SEC, _list_layout.LIST_LAYOUT.GC, _list_layout.LIST_LAYOUT.EMISSIONS, _list_layout.LIST_LAYOUT.DLS_INTENSITY, _list_layout.LIST_LAYOUT.AIF, _list_layout.LIST_LAYOUT.PLAIN].indexOf(layoutSt) >= 0;
const getNmrTyp = layout => {
  switch (layout) {
    case _list_layout.LIST_LAYOUT.H1:
      return 'H';
    case _list_layout.LIST_LAYOUT.C13:
      return 'C';
    case _list_layout.LIST_LAYOUT.F19:
      return 'F';
    case _list_layout.LIST_LAYOUT.P31:
      return 'P';
    case _list_layout.LIST_LAYOUT.N15:
      return 'N';
    case _list_layout.LIST_LAYOUT.Si29:
      return 'Si';
    default:
      return '';
  }
};
const formatPeaksByPrediction = (peaks, layout, isAscend, decimal, predictions = []) => {
  const pDict = {};
  peaks.forEach(p => {
    pDict[p.x.toFixed(decimal)] = 0;
  });
  predictions.forEach(p => {
    const key = p.real.toFixed(decimal);
    if (typeof pDict[key] === 'number') {
      pDict[key] += 1;
    }
  });
  const typ = getNmrTyp(layout);
  const ascendFunc = (a, b) => parseFloat(a.k) - parseFloat(b.k);
  const descendFunc = (a, b) => parseFloat(b.k) - parseFloat(a.k);
  const sortFunc = isAscend ? ascendFunc : descendFunc;
  const pArr = Object.keys(pDict).map(k => {
    if (pDict[k] === 1) return {
      k,
      v: k
    };
    return {
      k,
      v: `${k} (${pDict[k]}${typ})`
    };
  }).sort(sortFunc);
  const body = pArr.map(p => p.v).join(', ');
  return body;
};
const compareColors = idx => ['#ABB2B9', '#EDBB99', '#ABEBC6', '#D2B4DE', '#F9E79F'][idx % 5];
const mutiEntitiesColors = idx => ['#2980b9', '#e4b423', '#8e44ad', '#2c3e50', '#6D214F', '#182C61', '#BDC581'][idx % 7];
const strNumberFixedDecimal = (number, decimal = -1) => {
  if (decimal <= 0) {
    return `${number}`;
  }
  return number.toFixed(Math.max(decimal, (number.toString().split('.')[1] || []).length));
};
const strNumberFixedLength = (number, maxLength = -1) => {
  if (maxLength <= 0) {
    return `${number}`;
  }
  const splittedNum = number.toString().split('.') || [];
  if (splittedNum.length === 0) {
    return `${number}`;
  }
  const integerPart = splittedNum[0];
  if (number >= 0 && maxLength <= integerPart.length || number < 0 && maxLength <= integerPart.length - 1) {
    // eslint-disable-line
    return `${Math.round(number)}`;
  }
  const lengthToFix = number >= 0 ? maxLength - integerPart.length : maxLength - integerPart.length + 1; // eslint-disable-line

  return number.toFixed(lengthToFix);
};
const inlineNotation = (layout, data, sampleName = '') => {
  let formattedString = '';
  let quillData = [];
  const {
    scanRate,
    voltaData
  } = data;
  switch (layout) {
    case _list_layout.LIST_LAYOUT.CYCLIC_VOLTAMMETRY:
      {
        if (!voltaData) {
          break;
        }
        let refString = '';
        let nonRefString = '';
        let refOps = [];
        const nonRefOps = [];
        const {
          listPeaks,
          xyData
        } = voltaData;
        const {
          x
        } = xyData;
        listPeaks.forEach(item => {
          const {
            isRef,
            e12,
            max,
            min
          } = item;
          const e12Str = e12 ? strNumberFixedLength(e12, 3) : '0';
          const scanRateStr = scanRate ? strNumberFixedLength(scanRate, 3) : '0';
          if (isRef) {
            const posNegString = x[0] > x[1] ? 'neg.' : 'pos.';
            refString = `CV (<conc. of sample> mM in <solvent> vs. Ref (Fc+/Fc) = ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):`;
            refOps = [{
              insert: 'CV (<conc. of sample> mM in <solvent> vs. Ref '
            }, {
              insert: '(Fc'
            }, {
              insert: '+',
              attributes: {
                script: 'super'
              }
            }, {
              insert: '/Fc) '
            }, {
              insert: `= ${e12Str} V, v = ${scanRateStr} V/s, to ${posNegString}):`
            }];
          } else {
            const delta = max && min ? strNumberFixedLength(Math.abs(max.x - min.x) * 1000, 3) : '0';
            nonRefString += `\nE1/2 = ([${sampleName}] , ΔEp) = ${e12Str} V (${delta} mV)`;
            const currentNoneOps = [{
              insert: '\nE'
            }, {
              insert: '1/2',
              attributes: {
                script: 'sub'
              }
            }, {
              insert: ` = ([${sampleName}] , ΔE`
            }, {
              insert: 'p',
              attributes: {
                script: 'sub'
              }
            }, {
              insert: `) = ${e12Str} V (${delta} mV)`
            }];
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
  return {
    quillData,
    formattedString
  };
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
  calcMpyCenter: _multiplicity_calc.calcMpyCenter,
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
  formatedHplcUvVis
};
var _default = exports.default = Format;