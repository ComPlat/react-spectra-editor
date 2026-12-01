import type { AnyRecord } from '../../../types/index';

export interface LcMsInfo {
  kind: string;
  polarity: string;
}

export interface SplitLcMsEntities {
  ticEntities: AnyRecord[];
  mzEntities: AnyRecord[];
  uvvisEntities: AnyRecord[];
  unknownEntities: AnyRecord[];
  dataEntities: AnyRecord[];
  allEntities: AnyRecord[];
}

const collectCategories = (entity: AnyRecord): unknown[] => {
  const categories: unknown[] = [];
  if (Array.isArray(entity.features)) {
    entity.features.forEach((feature: AnyRecord) => {
      if (feature?.csCategory) {
        categories.push(...([] as unknown[]).concat(feature.csCategory));
      }
    });
  }
  if (entity.feature?.csCategory) {
    categories.push(...([] as unknown[]).concat(entity.feature.csCategory));
  }
  if (entity.csCategory) {
    categories.push(...([] as unknown[]).concat(entity.csCategory));
  }
  return categories;
};

const getEntityValue = (entity: AnyRecord, path: string, fallback = ''): unknown => {
  const parts = path.split('.');
  let current: any = entity;
  for (let i = 0; i < parts.length; i += 1) {
    if (!current) return fallback;
    current = current[parts[i]];
  }
  return current ?? fallback;
};

const normalizeUnit = (value: unknown): string => String(value || '').toUpperCase().replace(/\s+/g, '');
const normalizeText = (value: unknown): string => String(value || '').toUpperCase();
const parseNumeric = (value: unknown): number | null => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  const text = String(value || '').trim();
  if (!text) return null;
  const match = text.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
  if (!match) return null;
  const parsed = Number(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
};

const firstSpectrum = (entity: AnyRecord): AnyRecord | null => (
  entity?.spectra?.[0] || entity?.feature || entity?.features?.[0] || null
);

const getFirstTicX = (entity: AnyRecord): number | null => {
  const spectrum = firstSpectrum(entity);
  const x0 = spectrum?.data?.[0]?.x?.[0];
  return parseNumeric(x0);
};

const getMzPage = (entity: AnyRecord): number | null => {
  const spectrum = firstSpectrum(entity);
  return parseNumeric(spectrum?.pageValue ?? spectrum?.page ?? spectrum?.pageSymbol);
};

export function getLcMsInfo(entity: AnyRecord = {}): LcMsInfo {
  if (entity.lcmsKind) {
    return {
      kind: entity.lcmsKind,
      polarity: entity.lcmsPolarity || 'neutral',
    };
  }

  const categories = collectCategories(entity);
  const normalizedCategories = categories.map(String).map((category) => category.toUpperCase());
  const scanMode = normalizeText(
    entity.scanMode
    || entity.SCAN_MODE
    || entity.SCANMODE
    || getEntityValue(entity, 'info.SCAN_MODE')
    || getEntityValue(entity, 'info.SCANMODE')
    || getEntityValue(entity, 'spectra.0.scanMode')
    || getEntityValue(entity, 'spectra.0.SCAN_MODE')
    || getEntityValue(entity, 'spectra.0.SCANMODE')
    || getEntityValue(entity, 'feature.scanMode')
    || getEntityValue(entity, 'feature.SCAN_MODE')
    || getEntityValue(entity, 'feature.SCANMODE')
    || getEntityValue(entity, 'features.0.scanMode')
    || getEntityValue(entity, 'features.0.SCAN_MODE')
    || getEntityValue(entity, 'features.0.SCANMODE'),
  );
  const hasNeg = normalizedCategories.some(
    (category) => category.includes('NEGATIVE') || category.startsWith('NEGATIV'),
  ) || scanMode.includes('NEGATIVE') || scanMode.includes('NEGATIV');
  const hasPos = normalizedCategories.some(
    (category) => category.includes('POSITIVE') || category.startsWith('POSITIV'),
  ) || scanMode.includes('POSITIVE') || scanMode.includes('POSITIV');
  let polarity = 'neutral';
  if (hasNeg) {
    polarity = 'negative';
  } else if (hasPos) {
    polarity = 'positive';
  }

  let kind: string | null = null;
  if (normalizedCategories.some((category) => category.includes('TIC'))) kind = 'tic';
  if (!kind && normalizedCategories.some((category) => category.includes('MZ'))) kind = 'mz';
  if (!kind && normalizedCategories.some((category) => category.includes('UVVIS'))) kind = 'uvvis';

  const dataType = String(
    entity.dataType
    || entity.DATATYPE
    || getEntityValue(entity, 'info.DATATYPE')
    || getEntityValue(entity, 'spectra.0.dataType')
    || getEntityValue(entity, 'spectra.0.DATATYPE')
    || getEntityValue(entity, 'feature.dataType')
    || getEntityValue(entity, 'feature.DATATYPE')
    || getEntityValue(entity, 'features.0.dataType')
    || getEntityValue(entity, 'features.0.DATATYPE'),
  ).toUpperCase();
  const type = normalizeText(
    entity.type
    || entity.TYPE
    || getEntityValue(entity, 'info.TYPE')
    || getEntityValue(entity, 'spectra.0.type')
    || getEntityValue(entity, 'spectra.0.TYPE')
    || getEntityValue(entity, 'feature.type')
    || getEntityValue(entity, 'feature.TYPE')
    || getEntityValue(entity, 'features.0.type')
    || getEntityValue(entity, 'features.0.TYPE'),
  );
  if (!kind && dataType.includes('MASS TIC')) kind = 'tic';
  if (!kind && dataType.includes('MASS SPECTRUM')) kind = 'mz';
  if (!kind && (dataType.includes('UV') || dataType.includes('UV-VIS'))) kind = 'uvvis';
  if (!kind && type.includes('CHROMATOGRAM')) kind = 'tic';
  if (!kind && type.includes('SPECTRUM') && dataType.includes('MASS')) kind = 'mz';

  const xUnit = normalizeUnit(
    entity.xUnit
    || getEntityValue(entity, 'spectra.0.xUnit')
    || getEntityValue(entity, 'feature.xUnit')
    || getEntityValue(entity, 'features.0.xUnit'),
  );
  const yUnit = normalizeUnit(
    entity.yUnit
    || getEntityValue(entity, 'spectra.0.yUnit')
    || getEntityValue(entity, 'feature.yUnit')
    || getEntityValue(entity, 'features.0.yUnit'),
  );
  if (!kind && xUnit.includes('M/Z')) kind = 'mz';
  if (!kind && (xUnit.includes('TIME') || xUnit.includes('MINUTE')) && (
    yUnit.includes('INTENSITY') || yUnit.includes('COUNT')
  )) {
    kind = 'tic';
  }

  if (entity.lcmsPolarity) {
    polarity = entity.lcmsPolarity;
  }

  return { kind: kind || 'unknown', polarity };
}

const alignMzPolarityWithTic = (ticEntities: AnyRecord[], mzEntities: AnyRecord[]): void => {
  const ticByPolarity: Record<string, number> = {};
  ticEntities.forEach((tic) => {
    const info = getLcMsInfo(tic);
    const x = getFirstTicX(tic);
    if (info.polarity && x != null) {
      ticByPolarity[info.polarity] = x;
    }
  });

  const ticPolarityKeys = Object.keys(ticByPolarity);
  if (ticPolarityKeys.length < 2) return;

  for (let i = 0; i < mzEntities.length; i += 1) {
    const entity = mzEntities[i];
    const mzPage = getMzPage(entity);
    if (mzPage != null) {
      let nearestPolarity: string | null = null;
      let nearestDistance = Infinity;
      ticPolarityKeys.forEach((polarity) => {
        const ticX = ticByPolarity[polarity];
        const distance = Math.abs(mzPage - ticX);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestPolarity = polarity;
        }
      });

      if (nearestPolarity) {
        entity.lcmsPolarity = nearestPolarity;
      }
    }
  }
};

export function splitAndReindexEntities(entities: AnyRecord[] = []): SplitLcMsEntities {
  const tic: AnyRecord[] = [];
  const mz: AnyRecord[] = [];
  const uvvis: AnyRecord[] = [];
  const unknown: AnyRecord[] = [];

  const normalizedEntities = entities.map((entity) => ({ ...entity }));

  normalizedEntities.forEach((e) => {
    const info = getLcMsInfo(e);
    e.lcmsKind = info.kind;
    e.lcmsPolarity = info.polarity;
    if (info.kind === 'tic') tic.push(e);
    else if (info.kind === 'mz') mz.push(e);
    else if (info.kind === 'uvvis') uvvis.push(e);
    else unknown.push(e);
  });

  alignMzPolarityWithTic(tic, mz);

  const polarityRank: Record<string, number> = { positive: 0, negative: 1, neutral: 2 };
  const byPolarity = (a: AnyRecord, b: AnyRecord): number => {
    const aInfo = getLcMsInfo(a);
    const bInfo = getLcMsInfo(b);
    return (polarityRank[aInfo.polarity] ?? 99) - (polarityRank[bInfo.polarity] ?? 99);
  };

  tic.sort(byPolarity).forEach((e, i) => {
    e.curveIdx = i;
  });
  mz.sort(byPolarity).forEach((e, i) => {
    e.curveIdx = i;
  });

  return {
    ticEntities: tic,
    mzEntities: mz,
    uvvisEntities: uvvis,
    unknownEntities: unknown,
    dataEntities: [...mz, ...uvvis, ...unknown],
    allEntities: normalizedEntities,
  };
}

export const isLcMsGroup = (entities: AnyRecord[] = []): boolean => {
  if (!entities || !Array.isArray(entities) || entities.length === 0) {
    return false;
  }
  const counts: Record<string, number> = { tic: 0, mz: 0, uvvis: 0 };
  entities.forEach((e) => {
    const { kind } = getLcMsInfo(e);
    if (counts[kind] !== undefined) counts[kind] += 1;
  });
  return counts.uvvis > 0 && (counts.tic > 0 || counts.mz > 0);
};

export default splitAndReindexEntities;
