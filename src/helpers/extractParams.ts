import Format from './format';
import { getLcMsInfo } from './extractEntityLCMS';
import type { AnyRecord } from '../types/index';

const getScanIdx = (entity?: AnyRecord | null, scanState?: AnyRecord | null): number => {
  const { target, isAuto } = scanState || {};
  const { features = {}, spectra = [] } = entity || {};
  const defaultFeature = features.editPeak || features.autoPeak || features[0] || {};
  const hasEdit = !!defaultFeature?.scanEditTarget;
  const defaultIdx = isAuto || !hasEdit
    ? defaultFeature?.scanAutoTarget
    : defaultFeature?.scanEditTarget;
  const defaultCount = +spectra.length;
  let idx = +(target || defaultIdx || 0);
  if (idx > defaultCount) idx = defaultCount;
  return Math.max(idx - 1, 0);
};

const extractSharedParams = (
  entity?: AnyRecord | null,
  thresholdState?: AnyRecord | null,
  scanIdx = 0,
): {
  spectra: AnyRecord[];
  feature: AnyRecord;
  hasEdit: boolean;
  integration: AnyRecord | undefined;
  multiplicity: AnyRecord | undefined;
} => {
  const { spectra = [], features = {}, layout } = entity || {};
  // Viewers dispatch this feature as RESETALL's payload, which sets the layout from
  // operation.layout -- so an entity with no peak feature yet must still carry its
  // own layout, as extractLcmsParams' feature does.
  const emptyFeature = { operation: { layout } };
  const autoPeak = features.autoPeak || features[scanIdx] || features[0] || emptyFeature;
  const editPeak = features.editPeak || features[scanIdx] || features[0] || emptyFeature;
  const hasEdit = !!editPeak?.data?.[0]?.x?.length;

  const feature = hasEdit && thresholdState?.isEdit ? editPeak : autoPeak;
  const { integration, multiplicity } = features;
  return {
    spectra, feature, hasEdit, integration, multiplicity,
  };
};

const extractLcmsParams = (entity: AnyRecord): {
  topic: { x: number[]; y: number[] };
  feature: AnyRecord;
} => {
  const { features, layout } = entity;
  let topicX: number[] = [];
  let topicY: number[] = [];
  const entityInfo = getLcMsInfo(entity);

  let featuresArray: AnyRecord[] = [];
  if (Array.isArray(features)) {
    featuresArray = features;
  } else if (features && typeof features === 'object') {
    featuresArray = Object.values(features);
  }

  if (entityInfo.kind === 'tic') {
    const ticFeature = featuresArray.find((spectrum) => spectrum?.data?.[0]?.x?.length > 0);
    if (ticFeature?.data?.[0]) {
      const { x, y } = ticFeature.data[0];
      topicX = x;
      topicY = y;
    }
  } else {
    featuresArray.forEach((spectrum) => {
      if (!spectrum?.data?.[0]) return;
      const { y } = spectrum.data[0];
      const { pageValue } = spectrum;
      topicX.push(pageValue);
      topicY.push(Math.max(...y));
    });
  }

  return {
    topic: { x: topicX, y: topicY },
    feature: {
      maxY: topicY.length ? Math.max(...topicY) : 0,
      operation: { layout },
      data: [{ x: topicX, y: topicY }],
      isPeaktable: false,
    },
  };
};

const extractMsParams = (
  entity: AnyRecord,
  thresholdState?: AnyRecord | null,
  scanState?: AnyRecord | null,
  forceLcms = false,
): AnyRecord => {
  const { layout } = entity;
  if (Format.isMsLayout(layout) && !forceLcms) {
    const scanIdx = getScanIdx(entity, scanState);
    const { spectra, feature, hasEdit } = extractSharedParams(entity, thresholdState, scanIdx);
    const topic = spectra?.[scanIdx]?.data?.[0] || { x: [], y: [] };
    return { topic, feature, hasEdit };
  }
  const { spectra, features } = entity;
  const { topic, feature } = extractLcmsParams(entity);
  return {
    entity, spectra, features, topic, feature,
  };
};

const extractNonMsParams = (
  entity: AnyRecord,
  thresholdState?: AnyRecord | null,
): AnyRecord => {
  const scanIdx = 0;
  const {
    spectra, feature, hasEdit, integration, multiplicity,
  } = extractSharedParams(entity, thresholdState, scanIdx);
  const topic = spectra?.[0]?.data?.[0] || { x: [], y: [] };
  return {
    topic, feature, hasEdit, integration, multiplicity,
  };
};

const extractParams = (
  entity: AnyRecord,
  thresholdState?: AnyRecord | null,
  scanState?: AnyRecord | null,
  options: { forceLcms?: boolean } = {},
): AnyRecord => {
  const { forceLcms = false } = options;
  const shouldUseLcmsPath = forceLcms || Format.isLCMsLayout(entity.layout);
  return (Format.isMsLayout(entity.layout) || shouldUseLcmsPath)
    ? extractMsParams(entity, thresholdState, scanState, shouldUseLcmsPath)
    : extractNonMsParams(entity, thresholdState);
};

export { extractParams }; // eslint-disable-line
