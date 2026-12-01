import type { AnyRecord } from '../../../types/index';
import { getLcMsInfo, splitAndReindexEntities } from '../entities/extractEntityLCMS';

export interface LcmsPageRequest {
  retentionTime?: unknown;
  polarity?: unknown;
  [key: string]: any;
}

export interface LcmsPageSelection {
  retentionTimeRaw: string;
  retentionTime: number | null;
  polarity: string | null;
  entity: AnyRecord | null;
  entityIndex: number;
  spectrum: AnyRecord | null;
  sourceFallback: boolean;
  pageFallback: boolean;
}

export interface LcmsMsPageJcampResult {
  jcamp: string;
  selection: AnyRecord;
}

interface BestPageCandidate {
  entity: AnyRecord;
  entityIndex: number;
  spectrum: AnyRecord;
  spectrumIndex: number;
  pageValue: number | null;
  distance: number;
  hasExactMatch: boolean;
}

export const parsePageValue = (raw: unknown): number | null => {
  if (!raw) return null;
  const match = String(raw).match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
  return match ? parseFloat(match[0]) : null;
};

const normalizeLcmsRequestPolarity = (value: unknown): string | null => {
  if (value == null || value === '') return null;
  const text = String(value).trim().toLowerCase();
  if (text === 'positive' || text === 'pos' || text === '+') return 'positive';
  if (text === 'negative' || text === 'neg' || text === '-') return 'negative';
  if (text === 'neutral' || text === 'neu' || text === '0') return 'neutral';
  return text || null;
};

const stringifyLcmsPageValue = (value: unknown): string => {
  if (value == null) return '';
  return String(value).trim();
};

const getLcmsPageCandidates = (entity: AnyRecord = {}): AnyRecord[] => {
  const spectra = Array.isArray(entity?.spectra) ? entity.spectra : [];
  if (spectra.length > 0) return spectra;
  const features = entity?.features;
  if (Array.isArray(features)) return features;
  if (features && typeof features === 'object') return Object.values(features);
  if (entity?.feature) return [entity.feature];
  return [];
};

const getSpectrumDataPairs = (spectrum: AnyRecord = {}): { x: number[]; y: number[] } => {
  const data = spectrum?.data?.[0];
  const x = Array.isArray(data?.x) ? data.x : [];
  const y = Array.isArray(data?.y) ? data.y : [];
  const size = Math.min(x.length, y.length);
  return {
    x: x.slice(0, size),
    y: y.slice(0, size),
  };
};

const describeLcmsMsSource = (entity: AnyRecord = {}, entityIndex = -1): AnyRecord => {
  const info = getLcMsInfo(entity);
  const title = entity?.title || entity?.info?.TITLE || entity?.info?.$TITLE || 'untitled';
  const scanMode = entity?.scanMode || entity?.SCAN_MODE || entity?.info?.SCAN_MODE || entity?.info?.SCANMODE || '';
  return {
    index: entityIndex,
    kind: info.kind,
    polarity: info.polarity,
    title,
    scanMode,
    spectraCount: getLcmsPageCandidates(entity).length,
  };
};

export const selectLcmsMsPage = (
  entities: AnyRecord[] = [],
  request: LcmsPageRequest = {},
): LcmsPageSelection => {
  const retentionTimeRaw = stringifyLcmsPageValue(request?.retentionTime);
  const retentionTime = parsePageValue(retentionTimeRaw);
  const polarity = normalizeLcmsRequestPolarity(request?.polarity);
  const tolerance = 1e-5;
  const split = splitAndReindexEntities(entities);
  const mzEntities = split?.mzEntities || [];
  if (mzEntities.length === 0) {
    return {
      retentionTimeRaw,
      retentionTime,
      polarity,
      entity: null,
      entityIndex: -1,
      spectrum: null,
      sourceFallback: false,
      pageFallback: false,
    };
  }

  let candidateEntries = mzEntities.map((entity, index) => ({ entity, index }));
  let sourceFallback = false;
  if (candidateEntries.length === 1) {
    const onlyPolarity = getLcMsInfo(candidateEntries[0].entity).polarity;
    sourceFallback = polarity != null && polarity !== onlyPolarity;
  } else if (polarity != null) {
    const matchingEntries = candidateEntries.filter(
      ({ entity }) => getLcMsInfo(entity).polarity === polarity,
    );
    if (matchingEntries.length > 0) {
      candidateEntries = matchingEntries;
    } else {
      sourceFallback = true;
    }
  }

  let best: BestPageCandidate | null = null;
  for (let ci = 0; ci < candidateEntries.length; ci += 1) {
    const { entity, index } = candidateEntries[ci];
    const candidates = getLcmsPageCandidates(entity);
    for (let spectrumIndex = 0; spectrumIndex < candidates.length; spectrumIndex += 1) {
      const spectrum = candidates[spectrumIndex];
      const pageValue = parsePageValue(
        spectrum?.pageValue ?? spectrum?.page ?? spectrum?.pageSymbol,
      );
      const distance = typeof retentionTime === 'number'
        && typeof pageValue === 'number'
        && Number.isFinite(retentionTime)
        && Number.isFinite(pageValue)
        ? Math.abs(pageValue - retentionTime)
        : Number.POSITIVE_INFINITY;
      const hasExactMatch = Number.isFinite(distance) && distance <= tolerance;
      if (!best) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch,
        };
      } else if (hasExactMatch && !best.hasExactMatch) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch,
        };
      } else if (hasExactMatch === best.hasExactMatch && distance < best.distance) {
        best = {
          entity,
          entityIndex: index,
          spectrum,
          spectrumIndex,
          pageValue,
          distance,
          hasExactMatch,
        };
      }
    }
  }

  const hasFiniteRetentionTime = typeof retentionTime === 'number' && Number.isFinite(retentionTime);

  if (!best) {
    const fallbackEntity = candidateEntries[0]?.entity || mzEntities[0];
    const fallbackEntityIndex = candidateEntries[0]?.index ?? 0;
    const fallbackSpectrum = getLcmsPageCandidates(fallbackEntity)[0] || null;
    return {
      retentionTimeRaw,
      retentionTime,
      polarity,
      entity: fallbackEntity,
      entityIndex: fallbackEntityIndex,
      spectrum: fallbackSpectrum,
      sourceFallback,
      pageFallback: hasFiniteRetentionTime,
    };
  }

  return {
    retentionTimeRaw,
    retentionTime,
    polarity,
    entity: best.entity,
    entityIndex: best.entityIndex,
    spectrum: best.spectrum,
    sourceFallback,
    pageFallback: hasFiniteRetentionTime && !best.hasExactMatch,
  };
};

export const buildLcmsMsPageJcamp = (
  entities: AnyRecord[] = [],
  request: LcmsPageRequest = {},
): LcmsMsPageJcampResult => {
  const selection = selectLcmsMsPage(entities, request);
  const {
    retentionTimeRaw,
    retentionTime,
    polarity,
    entity,
    entityIndex,
    spectrum,
    sourceFallback,
    pageFallback,
  } = selection;
  const pageHeader = retentionTimeRaw || stringifyLcmsPageValue(
    spectrum?.pageValue ?? spectrum?.page ?? spectrum?.pageSymbol,
  );

  if (!entity || !spectrum) {
    const emptyResult: LcmsMsPageJcampResult = {
      jcamp: '',
      selection: {
        retentionTime: retentionTimeRaw,
        polarity,
        msSourceChosen: null,
        pageChosen: null,
        hasPageHeader: false,
        fallbackApplied: sourceFallback || pageFallback,
      },
    };
    return emptyResult;
  }

  const { x, y } = getSpectrumDataPairs(spectrum);
  const points = x.map((xValue, index) => `${xValue}, ${y[index]}`);
  const minX = x.length > 0 ? Math.min(...x) : null;
  const maxX = x.length > 0 ? Math.max(...x) : null;
  const minY = y.length > 0 ? Math.min(...y) : null;
  const maxY = y.length > 0 ? Math.max(...y) : null;
  const xUnit = spectrum?.xUnit || entity?.xUnit || entity?.info?.XUNITS || 'm/z';
  const yUnit = spectrum?.yUnit || entity?.yUnit || entity?.info?.YUNITS || 'Intensity';
  const scanMode = spectrum?.scanMode || entity?.scanMode || entity?.info?.SCAN_MODE || entity?.info?.SCANMODE || '';
  const title = spectrum?.title || entity?.title || entity?.info?.TITLE || 'Spectrum';
  const pageChosen = stringifyLcmsPageValue(
    spectrum?.pageValue ?? spectrum?.page ?? spectrum?.pageSymbol,
  );

  const lines = [
    `##TITLE=${title}`,
    '##JCAMP-DX=5.00',
    '##DATA TYPE=MASS SPECTRUM',
    '##DATA CLASS=XYPOINTS',
    '##ORIGIN=Chemspectra',
    '##OWNER=',
    `##XUNITS=${xUnit}`,
    `##YUNITS=${yUnit}`,
  ];
  if (scanMode) lines.push(`##SCAN_MODE=${scanMode}`);
  if (pageHeader) lines.push(`##PAGE=${pageHeader}`);
  lines.push(`##NPOINTS=${points.length}`);
  if (minX != null) lines.push(`##FIRSTX=${x[0]}`);
  if (maxX != null) lines.push(`##LASTX=${x[x.length - 1]}`);
  if (minX != null) lines.push(`##MINX=${minX}`);
  if (maxX != null) lines.push(`##MAXX=${maxX}`);
  if (minY != null) lines.push(`##MINY=${minY}`);
  if (maxY != null) lines.push(`##MAXY=${maxY}`);
  if (y.length > 0) lines.push(`##FIRSTY=${y[0]}`);
  lines.push('##XYDATA=(XY..XY)');
  lines.push(...points);
  lines.push('##END=');

  const jcamp = `${lines.join('\n')}\n`;
  const selectionLog = {
    retentionTime: retentionTimeRaw,
    polarity,
    msSourceChosen: describeLcmsMsSource(entity, entityIndex),
    pageChosen: {
      requested: retentionTimeRaw,
      selected: pageChosen,
      numericRequested: typeof retentionTime === 'number' && Number.isFinite(retentionTime)
        ? retentionTime
        : null,
    },
    hasPageHeader: pageHeader ? jcamp.includes(`##PAGE=${pageHeader}`) : false,
    fallbackApplied: sourceFallback || pageFallback,
  };

  return { jcamp, selection: selectionLog };
};
