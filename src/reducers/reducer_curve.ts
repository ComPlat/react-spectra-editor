/* eslint-disable prefer-object-spread, default-param-last, max-len */
import { CURVE } from '../constants/action_type';
import { extractParams } from '../helpers/extractParams';
import { getLcMsInfo, isLcMsGroup } from '../helpers/extractEntityLCMS';
import { LIST_LAYOUT } from '../constants/list_layout';
import { Convert2MaxMinPeak } from '../helpers/chem';
import Format from '../helpers/format';
import type { AnyRecord, AppAction } from '../types/index';

export interface CurveItem extends AnyRecord {
  layout: string;
  lcmsKind: string;
  lcmsPolarity: string | null;
  topic: any;
  feature: any;
  hasEdit: any;
  integration: any;
  multiplicity: any;
  simulation: any;
  maxminPeak: any;
  color: string;
  curveIdx: number;
  features: any;
  entity: AnyRecord;
  spectra: any;
}

export interface CurveState {
  listCurves: CurveItem[];
  curveIdx: number;
  isShowAllCurve: boolean;
  isNormalized: boolean;
}

const initialState: CurveState = {
  listCurves: [],
  curveIdx: 0,
  isShowAllCurve: false,
  isNormalized: false,
};

const resolveCurveIdx = (
  entitiesLength: number,
  state: CurveState,
  explicitIdx?: number,
): number => {
  if (typeof explicitIdx === 'number' && Number.isFinite(explicitIdx)) {
    const maxIdx = Math.max(0, entitiesLength - 1);
    return Math.min(Math.max(0, explicitIdx), maxIdx);
  }
  if (state.curveIdx >= 0 && state.curveIdx < entitiesLength) {
    return state.curveIdx;
  }
  return 0;
};

const setAllCurves = (state: CurveState, action: AppAction): CurveState => {
  // The payload is the array of entities; a host's initial curve index comes in `meta`.
  const { payload } = action;
  const explicitIdx = action.meta?.curveIdx;
  if (!Array.isArray(payload)) return { ...state, curveIdx: 0, listCurves: [] };

  const isLcmsGroup = isLcMsGroup(payload);
  const entities: CurveItem[] = payload.map((entity: AnyRecord, idx: number) => {
    const lcmsInfo = getLcMsInfo(entity);
    const layout = (isLcmsGroup && lcmsInfo.kind !== 'unknown')
      ? LIST_LAYOUT.LC_MS
      : entity.layout;
    const extracted = extractParams(entity, { isEdit: true }, null, {
      forceLcms: isLcmsGroup && lcmsInfo.kind !== 'unknown',
    });
    const {
      topic, feature, hasEdit, integration, multiplicity, features, entity: entityFromExtract, spectra,
    } = extracted as AnyRecord;

    let finalFeatures = features;
    if (!finalFeatures || (Array.isArray(finalFeatures) && finalFeatures.length === 0)) {
      finalFeatures = entityFromExtract?.features || entity.features || [];
    }

    const maxminPeak = Convert2MaxMinPeak(layout, feature, 0);
    const color = Format.mutiEntitiesColors(idx);
    const finalEntity = entityFromExtract || entity;
    const simulation = finalEntity.features && finalEntity.features.simulation;
    return {
      layout,
      lcmsKind: lcmsInfo.kind,
      lcmsPolarity: lcmsInfo.polarity,
      topic,
      feature,
      hasEdit,
      integration,
      multiplicity,
      simulation,
      maxminPeak,
      color,
      curveIdx: idx,
      features: finalFeatures,
      entity: finalEntity,
      spectra: spectra || entity.spectra,
    };
  });

  const curveIdx = resolveCurveIdx(entities.length, state, explicitIdx);

  return {
    ...state,
    curveIdx,
    listCurves: entities,
  };
};

const curveReducer = (state: CurveState = initialState, action: AppAction): CurveState => {
  switch (action.type) {
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { curveIdx: action.payload });
    case CURVE.SET_ALL_CURVES:
      return setAllCurves(state, action);
    case CURVE.SET_SHOULD_SHOW_ALL_CURVES:
      return Object.assign({}, state, { isShowAllCurve: action.payload });
    case CURVE.SET_NORMALIZED:
      return Object.assign({}, state, { isNormalized: !!action.payload });
    default:
      return state;
  }
};

export default curveReducer;
