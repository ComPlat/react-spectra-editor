/* eslint-disable prefer-object-spread, default-param-last, no-nested-ternary */
// The editor dev page: the editor with the test fixtures as sample spectra, and host callbacks
// that only log. A development and CI tool (the Cypress specs open it), served by
// `yarn start:dev`; never compiled into dist.
import React from 'react';
import { createRoot } from 'react-dom/client';

import {
  InputBase, Grid, Button,
} from '@mui/material';

import ReactQuill from 'react-quill';

import { SpectraEditor, FN, store } from '../app';
import type { LcmsPageRequest, SpectraOperation } from '../app';
import { getLcMsInfo } from '../helpers/extractEntityLCMS';
import { snapRtToAxis } from '../reducers/reducer_hplc_ms/utils';
import { normalizeShiftForFormatting } from '../helpers/shift';
import curveDisplayName from '../helpers/curve_name';
import type { AnyRecord } from '../types/index';
import nmr1HJcamp from '../__tests__/fixtures/nmr1h_jcamp';
import nmr1H2Jcamp from '../__tests__/fixtures/nmr1h_2_jcamp';
import nmr13CDeptJcamp from '../__tests__/fixtures/nmr13c_dept_jcamp';
import nmr13CJcamp from '../__tests__/fixtures/nmr13c_jcamp';
import nmr19FJcamp from '../__tests__/fixtures/nmr19f_jcamp';
import nmr31PJcamp from '../__tests__/fixtures/nmr31p_jcamp';
import nmr15NJcamp from '../__tests__/fixtures/nmr15n_jcamp';
import nmr29SiJcamp from '../__tests__/fixtures/nmr29si_jcamp';
import irJcamp from '../__tests__/fixtures/ir_jcamp';
import compareIr1Jcamp from '../__tests__/fixtures/compare_ir_1_jcamp';
import compareIr2Jcamp from '../__tests__/fixtures/compare_ir_2_jcamp';
import ramanJcamp from '../__tests__/fixtures/raman_jcamp';
import msJcamp from '../__tests__/fixtures/ms_jcamp';
import lcmsJcamp from '../__tests__/fixtures/lc_ms_jcamp';
import lcmsJcamp2 from '../__tests__/fixtures/lc_ms_jcamp_2';
import hplcMsTicPosJcamp from '../__tests__/fixtures/lc_ms_jcamp_tic_pos';
import hplcMsTicNegJcamp from '../__tests__/fixtures/lc_ms_jcamp_tic_neg';
import hplcMsUvvisJcamp from '../__tests__/fixtures/lc_ms_jcamp_uvvis';
import lcMsTicChemstationJcamp from '../__tests__/fixtures/lc_ms_jcamp_tic_chemstation';
import lcMsMzChemstationJcamp from '../__tests__/fixtures/lc_ms_jcamp_mz_chemstation';
import lcMsUvvisChemstationJcamp from '../__tests__/fixtures/lc_ms_jcamp_uvvis_chemstation';
import nmrResult from '../__tests__/fixtures/nmr_result';
import irResult from '../__tests__/fixtures/ir_result';
import Phenylalanin from '../__tests__/fixtures/phenylalanin';
import compareUvVisJcamp from '../__tests__/fixtures/compare_uv_vis_jcamp';
import uvVisJcamp from '../__tests__/fixtures/uv_vis_jcamp';
import hplcUVVisJcamp from '../__tests__/fixtures/hplc_uvvis_jcamp';
import hplcUVVisJcamp2 from '../__tests__/fixtures/hplc_uvvis_jcamp_2';
import tgaJcamp from '../__tests__/fixtures/tga_jcamp';
import dscJcamp from '../__tests__/fixtures/dsc_jcamp';
import xrdJcamp1 from '../__tests__/fixtures/xrd_jcamp_1';
import xrdJcamp2 from '../__tests__/fixtures/xrd_jcamp_2';
import cyclicVoltaJcamp1 from '../__tests__/fixtures/cyclic_voltammetry_1';
import cyclicVoltaJcamp2 from '../__tests__/fixtures/cyclic_voltammetry_2';
import cyclicVoltaJcamp3 from '../__tests__/fixtures/cyclic_voltammetry_3';
import cdsJcamp from '../__tests__/fixtures/cds_jcamp';
import secJcamp1 from '../__tests__/fixtures/sec_1_jcamp';
import secJcamp2 from '../__tests__/fixtures/sec_2_jcamp';
import secJcamp3 from '../__tests__/fixtures/sec_3_jcamp';
import secJcamp4 from '../__tests__/fixtures/sec_4_jcamp';
import aifJcamp1 from '../__tests__/fixtures/aif_jcamp_1';
import aifJcamp2 from '../__tests__/fixtures/aif_jcamp_2';
import gcJcamp1 from '../__tests__/fixtures/gc_1_jcamp';
import gcJcamp2 from '../__tests__/fixtures/gc_2_jcamp';
import gcJcamp3 from '../__tests__/fixtures/gc_3_jcamp';
import emissionsJcamp from '../__tests__/fixtures/emissions_jcamp';
import dlsAcfJcamp from '../__tests__/fixtures/dls_acf_jcamp';
import dlsIntensityJcamp from '../__tests__/fixtures/dls_intensity_jcamp';
import plainJcamp from '../__tests__/fixtures/plain_layout_jcamp';
import { q1H, qIR, q13C } from '../__tests__/fixtures/qDescValue';
import '../__tests__/style/svg.css';

interface LcmsDemoRequest {
  requestId: number;
  retentionTime?: number | null;
  polarity?: string;
  trigger: string;
  createdAt: number;
}

declare global {
  interface Window {
    __spectraStore?: typeof store;
    __lcmsDemoRequests?: LcmsDemoRequest[];
  }
}

interface DemoWriteIrState {
  typ: string;
  desc: string;
  predictions: boolean | AnyRecord;
  molecule: string;
  showOthers: boolean;
  descChanged: any;
  lcmsDynamicMultiEntities: AnyRecord[] | null;
  lcmsChemstationDynamicMultiEntities: AnyRecord[] | null;
}

const pickSelectedSpectrumFromPayload = (payload?: AnyRecord | null): AnyRecord => {
  const spectraList = payload?.spectra_list;
  if (!Array.isArray(spectraList)) return payload || {};
  if (spectraList.length === 0) return {};
  const selectedIdx = Number.isFinite(payload?.curveSt?.curveIdx) ? payload?.curveSt?.curveIdx : 0;
  return spectraList[selectedIdx] || spectraList[0] || {};
};

// With several graphs, say which one the written text comes from (same name
// as the graph selection panel). LC/MS panes are one measurement, not graphs.
const withGraphName = (desc: string, payload: AnyRecord, layout: string): string => {
  const { listCurves } = store.getState().curve;
  if (!desc || !Array.isArray(listCurves) || listCurves.length < 2) return desc;
  if (FN.isLCMsLayout(layout)) return desc;
  const curveIdx = Number.isFinite(payload?.curveSt?.curveIdx) ? payload.curveSt.curveIdx : 0;
  return `${curveDisplayName(listCurves[curveIdx], curveIdx)}: ${desc}`;
};

const nmr1HEntity = FN.ExtractJcamp(nmr1HJcamp);
const nmr1HEntity2 = FN.ExtractJcamp(nmr1H2Jcamp);
const nmr13CEntity = FN.ExtractJcamp(nmr13CJcamp);
const nmr13CDeptEntity = FN.ExtractJcamp(nmr13CDeptJcamp);
const nmr19FEntity = FN.ExtractJcamp(nmr19FJcamp);
const nmr31PEntity = FN.ExtractJcamp(nmr31PJcamp);
const nmr15NEntity = FN.ExtractJcamp(nmr15NJcamp);
const nmr29SiEntity = FN.ExtractJcamp(nmr29SiJcamp);
const irEntity = FN.ExtractJcamp(irJcamp);
const compIr1Entity = FN.ExtractJcamp(compareIr1Jcamp);
const compIr2Entity = FN.ExtractJcamp(compareIr2Jcamp);
const ramanEntity = FN.ExtractJcamp(ramanJcamp);
const msEntity = FN.ExtractJcamp(msJcamp);
const lcmsEntity = FN.ExtractJcamp(lcmsJcamp);
const lcmsEntity2 = FN.ExtractJcamp(lcmsJcamp2);
const hplcMsTicPosEntity = FN.ExtractJcamp(hplcMsTicPosJcamp);
const hplcMsTicNegEntity = FN.ExtractJcamp(hplcMsTicNegJcamp);
const hplcMsUvvisEntity = FN.ExtractJcamp(hplcMsUvvisJcamp);
const hplcMsTicChemstationEntity = FN.ExtractJcamp(lcMsTicChemstationJcamp);
const hplcMsMzChemstationEntity = FN.ExtractJcamp(lcMsMzChemstationJcamp);
const hplcMsUvvisChemstationEntity = FN.ExtractJcamp(lcMsUvvisChemstationJcamp);
const uvVisEntity = FN.ExtractJcamp(uvVisJcamp);
const compUvVisEntity = FN.ExtractJcamp(compareUvVisJcamp);
const hplcUVVisEntity = FN.ExtractJcamp(hplcUVVisJcamp);
const hplcUVVisEntity2 = FN.ExtractJcamp(hplcUVVisJcamp2);
const tgaEntity = FN.ExtractJcamp(tgaJcamp);
const dscEntity = FN.ExtractJcamp(dscJcamp);
const xrdEntity1 = FN.ExtractJcamp(xrdJcamp1);
const xrdEntity2 = FN.ExtractJcamp(xrdJcamp2);
const cyclicVoltaEntity1 = FN.ExtractJcamp(cyclicVoltaJcamp1);
const cyclicVoltaEntity2 = FN.ExtractJcamp(cyclicVoltaJcamp2);
const cyclicVoltaEntity3 = FN.ExtractJcamp(cyclicVoltaJcamp3);
const cdsEntity = FN.ExtractJcamp(cdsJcamp);
const secEntity1 = FN.ExtractJcamp(secJcamp1);
const secEntity2 = FN.ExtractJcamp(secJcamp2);
const secEntity3 = FN.ExtractJcamp(secJcamp3);
const secEntity4 = FN.ExtractJcamp(secJcamp4);
const aifEntity1 = FN.ExtractJcamp(aifJcamp1);
const aifEntity2 = FN.ExtractJcamp(aifJcamp2);
const gcEntity1 = FN.ExtractJcamp(gcJcamp1);
const gcEntity2 = FN.ExtractJcamp(gcJcamp2);
const gcEntity3 = FN.ExtractJcamp(gcJcamp3);
const emissionsEntity = FN.ExtractJcamp(emissionsJcamp);
const dlsAcfEntity = FN.ExtractJcamp(dlsAcfJcamp);
const dlsIntensityEntity = FN.ExtractJcamp(dlsIntensityJcamp);
const plainEntity = FN.ExtractJcamp(plainJcamp);

const cloneData = <T, >(value: T): T => JSON.parse(JSON.stringify(value));

const parseNumericPage = (feature?: AnyRecord | null): number | null => {
  const candidates = [feature?.pageValue, feature?.page, feature?.pageSymbol];
  for (let i = 0; i < candidates.length; i += 1) {
    const raw = candidates[i];
    if (raw != null) {
      if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
      const text = String(raw).split('\n')[0].trim();
      const match = text.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
      if (match) {
        const value = Number(match[0]);
        if (Number.isFinite(value)) return value;
      }
    }
  }
  return null;
};

const getCurveFeatures = (curve?: AnyRecord | null): AnyRecord[] => {
  if (Array.isArray(curve?.features)) return curve.features;
  if (curve?.features && typeof curve.features === 'object') {
    return Object.values(curve.features);
  }
  return [];
};

const selectClosestMsFeature = (
  retentionTime?: number | null,
  polarity?: string | null,
): { curve: AnyRecord; feature: AnyRecord } | null => {
  const featurePool = [
    ...getCurveFeatures(lcmsEntity).map((feature) => ({ curve: lcmsEntity, feature })),
    ...getCurveFeatures(lcmsEntity2).map((feature) => ({ curve: lcmsEntity2, feature })),
  ].filter((entry) => Number.isFinite(parseNumericPage(entry.feature)));
  if (featurePool.length === 0) return null;
  const normalizedPolarity = polarity ? String(polarity).toLowerCase() : null;
  const filteredPool = normalizedPolarity
    ? featurePool.filter((entry) => getLcMsInfo(entry.curve).polarity === normalizedPolarity)
    : featurePool;
  const pool = filteredPool.length > 0 ? filteredPool : featurePool;
  if (pool.length === 0) return null;
  if (retentionTime == null || !Number.isFinite(retentionTime)) return pool[0];
  return pool.reduce((best, entry) => {
    const bestRt = parseNumericPage(best.feature);
    const currentRt = parseNumericPage(entry.feature);
    if (bestRt == null || !Number.isFinite(bestRt)) return entry;
    if (currentRt == null || !Number.isFinite(currentRt)) return best;
    return Math.abs(currentRt - retentionTime) < Math.abs(bestRt - retentionTime) ? entry : best;
  }, pool[0]);
};

const buildLcmsStandaloneMultiEntities = (
  retentionTime?: number | null,
  polarity?: string | null,
): AnyRecord[] => {
  const selected = selectClosestMsFeature(retentionTime, polarity);
  const selectedMsCurve = selected?.curve || lcmsEntity;
  const allFeatures = getCurveFeatures(selectedMsCurve);

  const msCurve = cloneData(selectedMsCurve);
  const spectrArr = Array.isArray(msCurve.spectra) ? msCurve.spectra : [];
  const nFeat = allFeatures.length;
  const nSpec = spectrArr.length;
  const primaryIdx = selected?.feature != null && allFeatures.indexOf(selected.feature) >= 0
    ? allFeatures.indexOf(selected.feature)
    : 0;

  let rawLen = Math.min(nFeat, nSpec);
  if (primaryIdx >= rawLen) {
    rawLen = Math.min(primaryIdx + 1, nFeat, nSpec);
  }
  const safePrimary = Math.min(primaryIdx, Math.max(0, rawLen - 1));
  const allIndices = Array.from({ length: rawLen }, (_, i) => i);
  const orderedIdx = [safePrimary, ...allIndices.filter((i) => i !== safePrimary)];

  msCurve.features = orderedIdx.map((i) => cloneData(allFeatures[i]));
  msCurve.spectra = orderedIdx.map((i) => cloneData(spectrArr[i]));

  const multi = [
    cloneData(hplcMsTicPosEntity),
    cloneData(hplcMsTicNegEntity),
    cloneData(hplcMsUvvisEntity),
    msCurve,
  ];
  const pol = polarity ? String(polarity).toLowerCase() : 'positive';
  const ticEntityForPolarity = pol === 'negative' ? multi[1] : multi[0];
  const ticXs = ticEntityForPolarity?.features?.[0]?.data?.[0]?.x || [];
  const rtNum = (retentionTime != null && Number.isFinite(retentionTime))
    ? retentionTime
    : parseNumericPage({
      pageValue: retentionTime,
      page: retentionTime,
      pageSymbol: retentionTime,
    });
  const snapped = Array.isArray(ticXs)
    && ticXs.length > 0
    && rtNum != null
    && Number.isFinite(rtNum)
    ? snapRtToAxis(rtNum, ticXs)
    : null;
  if (snapped != null && Number.isFinite(snapped)) {
    if (msCurve.features[0]) {
      msCurve.features[0].pageValue = snapped;
      msCurve.features[0].page = String(snapped);
      msCurve.features[0].pageSymbol = String(snapped);
    }
    if (msCurve.spectra?.[0]) {
      msCurve.spectra[0].pageValue = snapped;
      msCurve.spectra[0].page = String(snapped);
      msCurve.spectra[0].pageSymbol = String(snapped);
    }
  }
  return multi;
};

const getInitialLcmsRetentionTime = (): number | null => {
  const ticX = hplcMsTicPosEntity?.features?.[0]?.data?.[0]?.x;
  return Array.isArray(ticX) && Number.isFinite(ticX[0]) ? ticX[0] : null;
};

const selectClosestChemstationMzFeature = (retentionTime?: number | null): AnyRecord | null => {
  const allFeatures = getCurveFeatures(hplcMsMzChemstationEntity);
  if (allFeatures.length === 0) return null;
  if (retentionTime == null || !Number.isFinite(retentionTime)) return allFeatures[0];
  return allFeatures.reduce((best, feature) => {
    const bestRt = parseNumericPage(best);
    const currentRt = parseNumericPage(feature);
    if (bestRt == null || !Number.isFinite(bestRt)) return feature;
    if (currentRt == null || !Number.isFinite(currentRt)) return best;
    return Math.abs(currentRt - retentionTime) < Math.abs(bestRt - retentionTime) ? feature : best;
  }, allFeatures[0]);
};

const buildChemstationStandaloneMultiEntities = (retentionTime?: number | null): AnyRecord[] => {
  const allFeatures = getCurveFeatures(hplcMsMzChemstationEntity);
  const selectedFeature = selectClosestChemstationMzFeature(retentionTime);
  const featureIdx = selectedFeature != null && allFeatures.indexOf(selectedFeature) >= 0
    ? allFeatures.indexOf(selectedFeature)
    : 0;

  const msCurve = cloneData(hplcMsMzChemstationEntity);
  const spectrArr = Array.isArray(msCurve.spectra) ? msCurve.spectra : [];
  const safeIdx = Math.min(featureIdx, Math.max(allFeatures.length - 1, 0));
  msCurve.features = [cloneData(allFeatures[safeIdx])];
  msCurve.spectra = spectrArr[safeIdx]
    ? [cloneData(spectrArr[safeIdx])]
    : [cloneData(allFeatures[safeIdx])];

  const ticXs = hplcMsTicChemstationEntity?.features?.[0]?.data?.[0]?.x || [];
  const rtNum = (retentionTime != null && Number.isFinite(retentionTime))
    ? retentionTime
    : parseNumericPage(msCurve.features[0]);
  const snapped = Array.isArray(ticXs)
    && ticXs.length > 0
    && rtNum != null
    && Number.isFinite(rtNum)
    ? snapRtToAxis(rtNum, ticXs)
    : null;
  if (snapped != null && Number.isFinite(snapped)) {
    msCurve.features[0].pageValue = snapped;
    msCurve.features[0].page = String(snapped);
    msCurve.features[0].pageSymbol = String(snapped);
    if (msCurve.spectra[0]) {
      msCurve.spectra[0].pageValue = snapped;
      msCurve.spectra[0].page = String(snapped);
      msCurve.spectra[0].pageSymbol = String(snapped);
    }
  }

  return [
    cloneData(hplcMsTicChemstationEntity),
    msCurve,
    cloneData(hplcMsUvvisChemstationEntity),
  ];
};

const getInitialChemstationRetentionTime = (): number | null => {
  const ticX = hplcMsTicChemstationEntity?.features?.[0]?.data?.[0]?.x;
  return Array.isArray(ticX) && Number.isFinite(ticX[0]) ? ticX[0] : null;
};

class DemoWriteIr extends React.Component<Record<string, never>, DemoWriteIrState> {
  private lcmsRequestCounter: number;

  constructor(props: Record<string, never>) {
    super(props);

    this.state = {
      typ: 'nmr 1h',
      desc: '',
      predictions: false,
      molecule: '',
      showOthers: false,
      descChanged: '',
      lcmsDynamicMultiEntities: null,
      lcmsChemstationDynamicMultiEntities: null,
    };

    this.onClick = this.onClick.bind(this);
    this.writeMpy = this.writeMpy.bind(this);
    this.writePeak = this.writePeak.bind(this);
    this.formatPks = this.formatPks.bind(this);
    this.formatMpy = this.formatMpy.bind(this);
    this.savePeaks = this.savePeaks.bind(this);
    this.predictOp = this.predictOp.bind(this);
    this.updatInput = this.updatInput.bind(this);
    this.loadEntity = this.loadEntity.bind(this);
    this.loadQuill = this.loadQuill.bind(this);
    this.onShowOthers = this.onShowOthers.bind(this);
    this.loadOthers = this.loadOthers.bind(this);
    this.onDescriptionChanged = this.onDescriptionChanged.bind(this);
    this.loadMultiEntities = this.loadMultiEntities.bind(this);
    this.handleLcmsPageRequest = this.handleLcmsPageRequest.bind(this);
    this.lcmsRequestCounter = 0;
  }

  componentDidUpdate(_prevProps: Record<string, never>, prevState: DemoWriteIrState) {
    const { typ } = this.state;
    const { typ: prevTyp } = prevState;
    if (typ === 'lcms' && prevTyp !== 'lcms') {
      const initialRt = getInitialLcmsRetentionTime();
      this.handleLcmsPageRequest({
        retentionTime: initialRt,
        polarity: 'positive',
        trigger: 'initial_load',
      });
    }
    if (typ === 'lcms chemstation' && prevTyp !== 'lcms chemstation') {
      const initialRt = getInitialChemstationRetentionTime();
      this.handleLcmsPageRequest({
        retentionTime: initialRt,
        polarity: 'positive',
        trigger: 'initial_load',
      });
    }
  }

  handleLcmsPageRequest(request: LcmsPageRequest) {
    const { typ } = this.state;
    if (typ !== 'lcms' && typ !== 'lcms chemstation') return;
    const retentionTime = request?.retentionTime;
    const polarity = request?.polarity;
    const trigger = request?.trigger || 'unknown';
    this.lcmsRequestCounter += 1;
    const requestId = this.lcmsRequestCounter;
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line no-underscore-dangle
      const history = Array.isArray(window.__lcmsDemoRequests) ? window.__lcmsDemoRequests : [];
      history.push({
        requestId,
        retentionTime,
        polarity,
        trigger,
        createdAt: Date.now(),
      });
      // eslint-disable-next-line no-underscore-dangle
      window.__lcmsDemoRequests = history;
    }
    setTimeout(() => {
      if (requestId !== this.lcmsRequestCounter) return;
      if (typ === 'lcms chemstation') {
        this.setState({
          lcmsChemstationDynamicMultiEntities: buildChemstationStandaloneMultiEntities(
            retentionTime,
          ),
        });
        return;
      }
      this.setState({
        lcmsDynamicMultiEntities: buildLcmsStandaloneMultiEntities(retentionTime, polarity),
      });
    }, 250);
  }

  onShowOthers() {
    this.setState({ showOthers: true });
  }

  onDescriptionChanged(content: any) {
    // console.log(content)
    this.setState({ descChanged: content });
  }

  onClick(typ: string) {
    return () => {
      const isLcms = typ === 'lcms';
      const isChemstation = typ === 'lcms chemstation';
      const initialRt = getInitialLcmsRetentionTime();
      const initialChemstationRt = getInitialChemstationRetentionTime();
      this.setState({
        typ,
        desc: '',
        predictions: false,
        molecule: '',
        lcmsDynamicMultiEntities: isLcms
          ? buildLcmsStandaloneMultiEntities(initialRt)
          : null,
        lcmsChemstationDynamicMultiEntities: isChemstation
          ? buildChemstationStandaloneMultiEntities(initialChemstationRt)
          : null,
      });
    };
  }

  // The entity of the curve the payload was written for, so a multi-curve
  // write uses that curve's own metadata (frequency, boundaries, ...).
  entityForPayload(payload: AnyRecord, layout: string): AnyRecord {
    const multiEntities = this.loadMultiEntities();
    const curveIdx = Number.isFinite(payload?.curveSt?.curveIdx) ? payload.curveSt.curveIdx : 0;
    if (FN.isLCMsLayout(layout) || multiEntities.length < 2) return this.loadEntity();
    return multiEntities[curveIdx] || this.loadEntity();
  }

  loadEntity(): AnyRecord {
    const { typ } = this.state;
    switch (typ) {
      case 'nmr 1h':
        return nmr1HEntity;
      case 'nmr 13c':
        return nmr13CEntity;
      case 'nmr 13c dept':
        return nmr13CDeptEntity;
      case 'nmr 19f':
        return nmr19FEntity;
      case 'nmr 31p':
        return nmr31PEntity;
      case 'nmr 15n':
        return nmr15NEntity;
      case 'nmr 29si':
        return nmr29SiEntity;
      case 'ir':
        return irEntity;
      case 'raman':
        return ramanEntity;
      case 'uv/vis':
        return uvVisEntity;
      case 'hplc uv/vis':
        return hplcUVVisEntity;
      case 'tga':
        return tgaEntity;
      case 'dsc':
        return dscEntity;
      case 'xrd':
      case 'multi xrd':
        return xrdEntity1;
      case 'multi':
        return nmr1HEntity;
      case 'multi hplc':
        return hplcUVVisEntity;
      case 'multi ir':
        return compIr1Entity;
      case 'cyclic volta':
        return cyclicVoltaEntity2;
      case 'cds':
        return cdsEntity;
      case 'sec':
        return secEntity1;
      case 'aif':
        return aifEntity1;
      case 'emissions':
        return emissionsEntity;
      case 'dls acf':
        return dlsAcfEntity;
      case 'dls intensity':
        return dlsIntensityEntity;
      case 'gc':
        return gcEntity1;
      case 'ms':
        return msEntity;
      case 'lcms':
        return lcmsEntity;
      case 'lcms chemstation':
        return hplcMsUvvisChemstationEntity;
      case 'plain':
        return plainEntity;
      default:
        return msEntity;
    }
  }

  loadMultiEntities(): AnyRecord[] {
    const {
      typ,
      lcmsDynamicMultiEntities,
      lcmsChemstationDynamicMultiEntities,
    } = this.state;
    const chemstationMultiEntities = lcmsChemstationDynamicMultiEntities
      || buildChemstationStandaloneMultiEntities(getInitialChemstationRetentionTime());
    switch (typ) {
      case 'cyclic volta':
        return [cyclicVoltaEntity1, cyclicVoltaEntity2, cyclicVoltaEntity3];
      case 'multi':
        return [nmr1HEntity, nmr1HEntity2];
      case 'multi hplc':
        return [hplcUVVisEntity, hplcUVVisEntity2];
      case 'multi ir':
        return [compIr1Entity, compIr2Entity];
      case 'multi xrd':
        return [xrdEntity1, xrdEntity2];
      case 'sec':
        return [secEntity1, secEntity2, secEntity3, secEntity4];
      case 'aif':
        return [aifEntity1, aifEntity2];
      case 'gc':
        return [gcEntity1, gcEntity2, gcEntity3];
      case 'lcms':
        return lcmsDynamicMultiEntities
          || buildLcmsStandaloneMultiEntities(getInitialLcmsRetentionTime());
      case 'lcms chemstation':
        return chemstationMultiEntities;
      default:
        return [];
    }
  }

  loadQuill() {
    const { typ } = this.state;
    switch (typ) {
      case 'nmr 1h':
        return q1H;
      case 'nmr 13c':
        return q13C;
      case 'nmr 13c dept':
        return q13C;
      case 'ir':
        return qIR;
      case 'nmr 19f':
      case 'nmr 31p':
      case 'nmr 15n':
      case 'nmr 29si':
      case 'raman':
      case 'uv/vis':
      case 'hplc uv/vis':
      case 'tga':
      case 'dsc':
      case 'xrd':
      case 'ms':
      case 'lcms':
      case 'lcms chemstation':
      case 'cyclic volta':
      case 'cds':
      case 'sec':
      case 'aif':
      case 'emissions':
      case 'dls acf':
      case 'dls intensity':
      case 'gc':
      default:
        return false;
    }
  }

  loadOthers() {
    const { showOthers, typ } = this.state;
    const isIr = typ === 'ir';
    const isXRD = typ === 'xrd';
    const others = showOthers ? (
      isIr ? [compIr1Entity, compIr2Entity] : (
        isXRD ? [xrdEntity2] : [compUvVisEntity])) : [];

    return {
      others,
      addOthersCb: this.onShowOthers,
    };
  }

  rmDollarSign(target: string): string {
    return target.replace(/\$/g, '');
  }

  formatPks({
    peaks, layout, shift, isAscend, decimal, isIntensity, integration, waveLength,
    cyclicvoltaSt, curveSt, entity: curveEntity,
  }: AnyRecord): string {
    const entity = curveEntity || this.loadEntity();
    const safeLayout = layout || entity?.layout;
    const { features } = entity;
    const { temperature } = entity;
    const { maxY, minY } = Array.isArray(features) ? {} : (features.editPeak || features.autoPeak);
    const boundary = { maxY, minY };
    const shiftForFormatting = normalizeShiftForFormatting(shift);
    const body = FN.peaksBody({
      peaks,
      layout: safeLayout,
      decimal,
      shift: shiftForFormatting,
      isAscend,
      isIntensity,
      boundary,
      integration,
      waveLength,
      temperature,
      hplcMsSt: store.getState().hplcMs,
    });
    const wrapper = FN.peaksWrapper(safeLayout, shiftForFormatting);
    let desc = this.rmDollarSign(wrapper.head) + body + wrapper.tail;
    if (
      FN.isCyclicVoltaLayout(safeLayout)
      && cyclicvoltaSt?.spectraList
      && curveSt?.listCurves
    ) {
      const { spectraList } = cyclicvoltaSt;
      const { curveIdx, listCurves } = curveSt;
      const selectedVolta = spectraList[curveIdx];
      const selectedCurve = listCurves[curveIdx];
      if (!selectedVolta || !selectedCurve?.feature) return desc;
      const { feature } = selectedCurve;
      const { scanRate } = feature;
      const data = {
        scanRate,
        voltaData: {
          listPeaks: selectedVolta.list,
          xyData: feature.data[0],
        },
      };
      const inlineData = FN.inlineNotation(layout, data);
      const { formattedString } = inlineData;
      desc = formattedString;
    }
    return desc;
  }

  formatMpy({
    multiplicity, integration, shift, isAscend, decimal, layout, entity: curveEntity,
  }: AnyRecord): string {
    // obsv freq
    const entity = curveEntity || this.loadEntity();
    const { features } = entity;
    const { observeFrequency } = Array.isArray(features)
      ? features[0]
      : (features.editPeak || features.autoPeak);
    // May be a number, a string or a (nested) array depending on the JCAMP.
    let freq = Array.isArray(observeFrequency) ? observeFrequency[0] : observeFrequency;
    if (Array.isArray(freq)) [freq] = freq;
    const freqStr = freq ? `${parseInt(freq, 10)} MHz, ` : '';
    // multiplicity
    const { refArea, refFactor } = integration;
    const shiftVal = multiplicity.shift;
    const ms = multiplicity.stack;
    const is = integration.stack;

    const macs = ms.map((m: AnyRecord) => {
      const { peaks, mpyType, xExtent } = m;
      const { xL, xU } = xExtent;
      const it = is.filter((i: AnyRecord) => i.xL === xL && i.xU === xU)[0] || { area: 0 };
      const area = (it.area * refFactor) / refArea;
      const center = FN.calcMpyCenter(peaks, shiftVal, mpyType);
      const safeCenter = Number.isFinite(center) ? center : 0;
      const xs = m.peaks.map((p: AnyRecord) => p.x).sort((a: number, b: number) => a - b);
      const [aIdx, bIdx] = isAscend ? [0, xs.length - 1] : [xs.length - 1, 0];
      const hasValidRange = xs.length > 0 && Number.isFinite(shiftVal);
      const mxA = (mpyType === 'm' && hasValidRange)
        ? (xs[aIdx] - shiftVal).toFixed(decimal)
        : safeCenter.toFixed(decimal);
      const mxB = (mpyType === 'm' && hasValidRange)
        ? (xs[bIdx] - shiftVal).toFixed(decimal)
        : safeCenter.toFixed(decimal);
      return Object.assign({}, m, {
        area, center, mxA, mxB,
      });
    }).sort((a: AnyRecord, b: AnyRecord) => (isAscend ? a.center - b.center : b.center - a.center));
    const str = macs.map((m: AnyRecord) => {
      const c = m.center;
      const type = m.mpyType;
      const it = Math.round(m.area);
      const js = m.js.map((j: number) => `J = ${j.toFixed(1)} Hz`).join(', ');
      const atomCount = layout === '1H' ? `, ${it}H` : '';
      const location = type === 'm' ? `${m.mxA}–${m.mxB}` : `${c.toFixed(decimal)}`;
      return m.js.length === 0
        ? `${location} (${type}${atomCount})`
        : `${location} (${type}, ${js}${atomCount})`;
    }).join(', ');
    const shiftRef = shift?.ref || {};
    const { label, value, name } = shiftRef;
    const hasValidShiftRef = !!label && Number.isFinite(value) && typeof name === 'string';
    const solvent = hasValidShiftRef
      ? `${name.split('(')[0].trim()} [${value.toFixed(decimal)} ppm], `
      : '';
    return `${layout} NMR (${freqStr}${solvent}ppm) δ = ${str}.`;
  }

  writeMpy(payload: AnyRecord) {
    const {
      layout, shift, isAscend, decimal, multiplicity, integration,
    } = pickSelectedSpectrumFromPayload(payload);
    if (!FN.isNmrLayout(layout)) return;
    const entity = this.entityForPayload(payload, layout);
    const desc = this.formatMpy({
      multiplicity, integration, shift, isAscend, decimal, layout, entity,
    });
    this.setState({ desc: withGraphName(desc, payload, layout) });
  }

  writePeak(payload: AnyRecord) {
    const {
      peaks, layout, shift, isAscend, decimal, isIntensity, integration, waveLength,
      cyclicvoltaSt, curveSt,
    } = pickSelectedSpectrumFromPayload(payload);
    const entity = this.entityForPayload(payload, layout);
    const desc = this.formatPks({
      peaks,
      layout,
      shift,
      isAscend,
      decimal,
      isIntensity,
      integration,
      waveLength,
      cyclicvoltaSt,
      curveSt,
      entity,
    });
    this.setState({ desc: withGraphName(desc, payload, layout) });
  }

  savePeaks(payload: AnyRecord) {
    const {
      peaks, layout, shift, isAscend, decimal, isIntensity, waveLength,
    } = pickSelectedSpectrumFromPayload(payload);
    const entity = this.entityForPayload(payload, layout);
    const safeLayout = layout || entity?.layout;
    const { features } = entity;
    const { temperature } = entity;
    const { maxY, minY } = Array.isArray(features)
      ? features[0]
      : (features.editPeak || features.autoPeak);
    const boundary = { maxY, minY };
    const shiftForFormatting = normalizeShiftForFormatting(shift);
    const body = FN.peaksBody({
      peaks,
      layout: safeLayout,
      decimal,
      shift: shiftForFormatting,
      isAscend,
      isIntensity,
      boundary,
      waveLength,
      temperature,
      hplcMsSt: store.getState().hplcMs,
    });
    let message = `Peaks: ${body}\n`;
    if (shift?.ref?.label) {
      const label = this.rmDollarSign(shift.ref.label);
      message += '- - - - - - - - - - -\n';
      message += `Shift solvent = ${label}, ${shift.ref.value}ppm\n`;
    }
    console.info(message); // eslint-disable-line no-console
    this.setState({ desc: message });
  }

  predictOp({
    multiplicity, curveSt,
  }: AnyRecord) {
    const { curveIdx } = curveSt;
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    const { stack, shift } = selectedMultiplicity;
    stack.forEach((stk: AnyRecord) => {
      const { mpyType, peaks } = stk;
      FN.CalcMpyCenter(peaks, shift, mpyType);
    });
    const { typ } = this.state;
    const predictions = { running: true };

    this.setState({ predictions });
    // simulate fetching...
    const result = typ === 'ir' ? irResult : nmrResult;
    setTimeout(() => {
      this.setState({ predictions: result });
    }, 2000);
  }

  updatInput(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const molecule = e.target.value;
    this.setState({ molecule });
  }

  render() {
    const {
      desc, predictions, molecule, typ, descChanged,
    } = this.state;
    const entity = this.loadEntity();
    this.loadQuill();

    const multiEntities = this.loadMultiEntities();

    let operations: SpectraOperation[] = [
      { name: 'write peaks', value: this.writePeak },
      { name: 'save', value: this.savePeaks },
    ].filter((r) => Boolean(r.value));
    if (FN.isNmrLayout(entity.layout)) {
      operations = [
        { name: 'write multiplicity', value: this.writeMpy },
        ...operations,
      ];
    }

    const refreshCb = () => {
      console.info('Refresh simulation requested.'); // eslint-disable-line no-console
    };

    const forecast = {
      btnCb: this.predictOp,
      refreshCb,
      inputCb: this.updatInput,
      molecule,
      predictions,
    };

    const molSvg = ['nmr 1h', 'ir', 'cyclic volta'].indexOf(typ) >= 0 ? Phenylalanin.path : '';
    const others = this.loadOthers();

    return (
      <div style={{ width: Math.round(window.innerWidth * 0.96) }}>
        <div style={{ margin: '0 0 15px 55px' }}>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 1h')}
          >
            NMR 1H
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 13c')}
          >
            NMR 13C
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 13c dept')}
          >
            NMR 13C DEPT
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 19f')}
          >
            NMR 19F
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 31p')}
          >
            NMR 31P
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 15n')}
          >
            NMR 15N
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('nmr 29si')}
          >
            NMR 29Si
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('ir')}
          >
            IR
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('raman')}
          >
            RAMAN
          </Button>
          <Button
            id="btn-uv-vis"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('uv/vis')}
          >
            UV/VIS
          </Button>
          <Button
            id="btn-hplc"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('hplc uv/vis')}
          >
            HPLC UV/VIS
          </Button>
          <Button
            id="btn-tga"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('tga')}
          >
            TGA
          </Button>
          <Button
            id="btn-dsc"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('dsc')}
          >
            DSC
          </Button>
          <Button
            id="btn-xrd"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('xrd')}
          >
            XRD
          </Button>
          <Button
            id="btn-cv"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('cyclic volta')}
          >
            CV
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('cds')}
          >
            CDS
          </Button>
          <Button
            id="btn-sec"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('sec')}
          >
            SEC
          </Button>
          <Button
            id="btn-sec"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('gc')}
          >
            GC
          </Button>
          <Button
            id="btn-sod"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('aif')}
          >
            SORPTION-DESORPTION
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('emissions')}
          >
            EMISSIONS
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('dls acf')}
          >
            DLS ACF
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('dls intensity')}
          >
            DLS intensity
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('ms')}
          >
            MS
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('lcms')}
          >
            LC/MS OpenLab
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('lcms chemstation')}
          >
            LC/MS Chemstation
          </Button>
          <Button
            id="btn-plain"
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('plain')}
          >
            PLAIN
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('multi')}
          >
            Multi NMR
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('multi ir')}
          >
            Multi IR
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('multi hplc')}
          >
            Multi HPLC
          </Button>
          <Button
            variant="contained"
            style={{ margin: '0 10px 0 10px' }}
            onClick={this.onClick('multi xrd')}
          >
            Multi XRD
          </Button>
        </div>
        <SpectraEditor
          entity={entity}
          multiEntities={multiEntities}
          onLcmsPageRequest={this.handleLcmsPageRequest}
          others={others}
          editorOnly={false}
          descriptions={desc}
          canChangeDescription
          onDescriptionChanged={this.onDescriptionChanged}
          molSvg={molSvg}
          exactMass="123.0"
          userManualLink={{ cv: 'https://www.chemotion.net/chemotionsaurus/docs/eln/chemspectra/cvanalysis' }}
          forecast={forecast}
          operations={operations}
        />
        <div>
          <span>Description Changed</span>
          <ReactQuill
            className="card-sv-quill"
            value={descChanged}
            modules={{ toolbar: false }}
            readOnly
          />
        </div>
        <Grid container>
          <Grid item xs={10}>
            <InputBase
              style={{ margin: '0 0 0 63px' }}
              placeholder="Description"
              multiline
              fullWidth
              rows={2}
              margin="dense"
              value={desc}
            />
          </Grid>
        </Grid>
      </div>
    );
  }
}

// - - - DOM - - -
document.title = 'Spectra editor (dev page)';
createRoot(document.getElementById('root') as HTMLElement).render(<DemoWriteIr />);

if (typeof window !== 'undefined') {
  // eslint-disable-next-line no-underscore-dangle
  window.__spectraStore = store;
  // eslint-disable-next-line no-underscore-dangle
  window.__lcmsDemoRequests = [];
}
