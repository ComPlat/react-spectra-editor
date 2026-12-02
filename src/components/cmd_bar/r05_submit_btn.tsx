/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition, function-call-argument-newline */
import React from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

import {
  Convert2Scan, Convert2Thres,
} from '../../helpers/chem';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle } from './common';
import {
  extractPeaksEdit,
  formatLcmsPeaksForBackend,
  formatLcmsIntegralsForBackend,
  getLcmsMzPageData,
} from '../../helpers/extractPeaksEdit';
import Format from '../../helpers/format';
import { shiftEntryAtIndex, listEntryAtIndex } from '../../helpers/shift';
import { submittedPredictions } from '../../helpers/forecast';
import type { EditPeakState } from '../../helpers/converter';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

const getAxesSelection = (axesUnitsSt: AnyRecord, curveIdx?: number): {
  xUnit: string;
  yUnit: string;
} => {
  const axes = axesUnitsSt?.axes;
  if (!Array.isArray(axes) || axes.length === 0) return { xUnit: '', yUnit: '' };
  const idx = Number.isFinite(curveIdx) ? (curveIdx as number) : 0;
  return axes[idx] || axes[0] || {
    xUnit: '',
    yUnit: '',
  };
};

const resolveAxisLabels = (
  xLabel: string,
  yLabel: string,
  axesUnitsSt: AnyRecord,
  curveIdx?: number,
) => {
  const { xUnit, yUnit } = getAxesSelection(axesUnitsSt, curveIdx);
  return {
    xLabel: xUnit === '' ? xLabel : xUnit,
    yLabel: yUnit === '' ? yLabel : yUnit,
  };
};

const getBaseCurrentUnit = (label: unknown): string => (/mA/i.test(String(label)) ? 'mA' : 'A');

const buildCvAxisYLabel = (yLabel: unknown, cyclicvoltaSt: AnyRecord): string => {
  const baseUnit = getBaseCurrentUnit(yLabel);
  const areaUnit = cyclicvoltaSt?.areaUnit || 'cm²';
  if (cyclicvoltaSt?.useCurrentDensity) {
    return `Current density in ${baseUnit}/${areaUnit}`;
  }
  return `Current in ${baseUnit}`;
};

export const computeCvYScaleFactor = (
  feature: AnyRecord | null | undefined,
  cyclicvoltaSt: AnyRecord | null | undefined,
): number => {
  if (!cyclicvoltaSt?.useCurrentDensity) return 1.0;
  const rawArea = Number(cyclicvoltaSt.areaValue === '' ? 1.0 : cyclicvoltaSt.areaValue) || 1.0;
  const areaUnit = cyclicvoltaSt.areaUnit || 'cm²';
  const safeArea = rawArea > 0 ? rawArea : 1.0;
  // areaInCm2 already converts mm² → cm², so factor is A/cm². Do NOT divide by 100 again.
  const areaInCm2 = areaUnit === 'mm²' ? (safeArea / 100.0) : safeArea;
  let factor = 1.0 / areaInCm2;
  const baseY = feature && feature.yUnit ? String(feature.yUnit) : 'A';
  if (/mA/i.test(baseY)) {
    factor *= 1000.0;
  }
  return factor;
};

const defaultThreshold: { value: number | boolean; [key: string]: any } = {
  isEdit: true,
  value: false,
  upper: false,
  lower: false,
};

const LCMS_INTEGRATIONS_EXPORT_MODES = ['percent', 'area', 'both'];
const isLcmsIntegrationsExportMode = (v: unknown): v is string => (
  typeof v === 'string' && LCMS_INTEGRATIONS_EXPORT_MODES.includes(v)
);

const resolveLcmsIntegrationsExportForSubmit = (
  analysis: AnyRecord | null | undefined,
  hplcMsSt: AnyRecord | null | undefined,
): string => {
  if (isLcmsIntegrationsExportMode(analysis?.lcmsIntegrationsExport)) {
    return analysis.lcmsIntegrationsExport;
  }
  if (analysis?.lcmsIncludeIntegrationArea === true) {
    return 'both';
  }
  if (isLcmsIntegrationsExportMode(hplcMsSt?.lcmsIntegrationsExport)) {
    return hplcMsSt.lcmsIntegrationsExport;
  }
  return 'percent';
};

const emptyIntegration = {
  stack: [],
  refArea: 1,
  refFactor: 1,
  shift: 0,
  edited: false,
};

const emptyMultiplicity = {
  stack: [],
  shift: 0,
  smExtext: false,
  edited: false,
};

const hasBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

const resolveOptionalBooleanFlags = (analysis: AnyRecord | null | undefined): AnyRecord => {
  const flags: AnyRecord = {};
  if (hasBoolean(analysis?.keepPred)) flags.keepPred = analysis.keepPred;
  if (hasBoolean(analysis?.simulatenmr)) flags.simulatenmr = analysis.simulatenmr;
  return flags;
};

interface BuildSpectrumPayloadParams {
  feature: AnyRecord;
  curveIdx: number;
  editPeakSt: EditPeakState;
  thresList: Array<{ value: number | boolean; [key: string]: any }>;
  shiftSt: AnyRecord;
  layoutSt: string;
  scanSt: AnyRecord;
  integrationSt: AnyRecord;
  multiplicitySt: AnyRecord;
  waveLengthSt: AnyRecord;
  cyclicvoltaSt: AnyRecord;
  axesUnitsSt: AnyRecord;
  detectorSt: AnyRecord;
  dscMetaData: AnyRecord;
  isAscend: boolean;
  isIntensity: boolean;
  analysis: AnyRecord | undefined;
  decimalSt: number | string;
}

const buildSpectrumPayload = ({
  feature,
  curveIdx,
  editPeakSt,
  thresList,
  shiftSt,
  layoutSt,
  scanSt,
  integrationSt,
  multiplicitySt,
  waveLengthSt,
  cyclicvoltaSt,
  axesUnitsSt,
  detectorSt,
  dscMetaData,
  isAscend,
  isIntensity,
  analysis,
  decimalSt,
}: BuildSpectrumPayloadParams): AnyRecord => {
  const threshold = thresList?.[curveIdx] || thresList?.[0] || defaultThreshold;
  const editPeakAtIndex = Object.assign({}, editPeakSt, { selectedIdx: curveIdx });
  const peaksEdit = extractPeaksEdit(
    feature,
    editPeakAtIndex,
    threshold,
    shiftSt,
    layoutSt,
    curveIdx,
  );
  const scan = Convert2Scan(feature, scanSt);
  const thres = Convert2Thres(feature, threshold);
  const shift = shiftEntryAtIndex(shiftSt, curveIdx);
  const integration = listEntryAtIndex(
    integrationSt?.integrations, curveIdx, emptyIntegration,
  );
  const multiplicity = listEntryAtIndex(
    multiplicitySt?.multiplicities, curveIdx, emptyMultiplicity,
  );
  const { xLabel, yLabel } = resolveAxisLabels(
    feature?.xUnit,
    feature?.yUnit,
    axesUnitsSt,
    curveIdx,
  );
  const axisYLabel = Format.isCyclicVoltaLayout(layoutSt)
    ? buildCvAxisYLabel(yLabel, cyclicvoltaSt)
    : yLabel;
  const axisDisplay = {
    xLabel,
    yLabel: axisYLabel,
  };
  const cvDisplay = Format.isCyclicVoltaLayout(layoutSt) ? {
    mode: cyclicvoltaSt?.useCurrentDensity ? 'density' : 'current',
    yScaleFactor: computeCvYScaleFactor(feature, cyclicvoltaSt),
  } : null;
  const cyclicvoltaPayload = {
    ...cyclicvoltaSt,
    axisDisplay,
    cvDisplay,
  };
  const optionalBooleanFlags = resolveOptionalBooleanFlags(analysis);

  return {
    peaks: peaksEdit,
    layout: layoutSt,
    xUnit: xLabel,
    shift,
    scan,
    thres,
    isAscend,
    isIntensity,
    analysis,
    decimal: decimalSt,
    integration,
    multiplicity,
    waveLength: waveLengthSt,
    cyclicvoltaSt: cyclicvoltaPayload,
    curveSt: { curveIdx },
    axesUnitsSt,
    detectorSt,
    dscMetaData,
    feature,
    ...optionalBooleanFlags,
  };
};

const onClickCb = (
  operationValue: (payload: AnyRecord) => void,
  isAscend: boolean,
  isIntensity: boolean,
  layoutSt: string,
  shiftSt: AnyRecord,
  forecastSt: AnyRecord,
  decimalSt: number | string,
  integrationSt: AnyRecord,
  multiplicitySt: AnyRecord,
  waveLengthSt: AnyRecord,
  cyclicvoltaSt: AnyRecord,
  curveSt: AnyRecord | undefined,
  axesUnitsSt: AnyRecord,
  detectorSt: AnyRecord,
  dscMetaData: AnyRecord,
  curveList: AnyRecord[],
  editPeakSt: EditPeakState,
  thresList: Array<{ value: number | boolean; [key: string]: any }>,
  scanSt: AnyRecord,
  feature: AnyRecord,
  hplcMsSt: AnyRecord,
  sweepExtentSt: AnyRecord | undefined,
) => (
  () => {
    const analysis = forecastSt.predictions;
    const defaultCurves = feature ? [{ feature }] : [];
    let curves: AnyRecord[] = Array.isArray(curveList) && curveList.length > 0
      ? curveList
      : defaultCurves;
    if (layoutSt === 'LC/MS') {
      curves = curves.filter((c) => c.lcmsKind === 'uvvis');
      if (curves.length === 0) curves = defaultCurves;
    }
    const fallbackIdx = Number.isFinite(curveSt?.curveIdx) ? (curveSt?.curveIdx as number) : 0;
    const indicesToSend = curves.length > 0
      ? curves.map((_, index) => index)
      : [fallbackIdx];
    let lcmsGlobalFields: AnyRecord | null = null;
    if (layoutSt === 'LC/MS') {
      const lcmsIntegrationsExport = resolveLcmsIntegrationsExportForSubmit(
        analysis,
        hplcMsSt,
      );
      lcmsGlobalFields = {
        lcms_peaks: formatLcmsPeaksForBackend(hplcMsSt),
        lcms_integrals: formatLcmsIntegralsForBackend(hplcMsSt),
        lcms_integrations_export: lcmsIntegrationsExport,
        lcms_peaks_text: Format.formatedLCMS(hplcMsSt, isAscend, Number(decimalSt), {
          lcmsIntegrationsExport,
        }),
        lcms_uvvis_wavelength: hplcMsSt?.uvvis?.selectedWaveLength ?? null,
        lcms_mz_page: hplcMsSt?.tic?.currentPageValue ?? null,
        lcms_mz_page_data: getLcmsMzPageData(hplcMsSt),
      };
    }
    const spectraList = indicesToSend.map((curveIdx) => {
      const curve = curves[curveIdx] || {};
      const curveFeature = curve.feature || feature;
      const spectrumPayload = buildSpectrumPayload({
        feature: curveFeature,
        curveIdx,
        editPeakSt,
        thresList,
        shiftSt,
        layoutSt,
        scanSt,
        integrationSt,
        multiplicitySt,
        waveLengthSt,
        cyclicvoltaSt,
        axesUnitsSt,
        detectorSt,
        dscMetaData,
        isAscend,
        isIntensity,
        analysis: submittedPredictions(forecastSt, curveIdx, indicesToSend.length),
        decimalSt,
      });
      if (lcmsGlobalFields && curve.lcmsKind === 'uvvis') {
        return { ...spectrumPayload, ...lcmsGlobalFields };
      }
      return spectrumPayload;
    });
    const selectedIdx = Number.isFinite(curveSt?.curveIdx) ? (curveSt?.curveIdx as number) : 0;
    const selectedSpectrumPayload = spectraList[selectedIdx] || spectraList[0] || {};
    const payload: AnyRecord = {
      ...selectedSpectrumPayload,
      spectra_list: spectraList,
    };
    if (lcmsGlobalFields) {
      Object.assign(payload, lcmsGlobalFields);
    }
    if (Number.isFinite(curveSt?.curveIdx)) {
      payload.curveSt = { curveIdx: curveSt?.curveIdx };
    }
    if (sweepExtentSt?.xExtent || sweepExtentSt?.yExtent) {
      payload.sweepExtent = sweepExtentSt;
    }
    operationValue(payload);
  }
);

interface BtnSubmitOwnProps {
  feature: AnyRecord;
  isAscend: boolean;
  isIntensity: boolean;
  operation: AnyRecord | boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

interface BtnSubmitProps extends BtnSubmitOwnProps {
  classes: Record<string, string>;
  editPeakSt: EditPeakState;
  thresList: Array<{ value: number | boolean; [key: string]: any }>;
  layoutSt: string;
  shiftSt: AnyRecord;
  scanSt: AnyRecord;
  forecastSt: AnyRecord;
  decimalSt: number | string;
  integrationSt: AnyRecord;
  multiplicitySt: AnyRecord;
  waveLengthSt: AnyRecord;
  cyclicvoltaSt: AnyRecord;
  curveSt?: AnyRecord;
  curveList: AnyRecord[];
  axesUnitsSt: AnyRecord;
  detectorSt: AnyRecord;
  metaSt: AnyRecord;
  hplcMsSt?: AnyRecord;
  sweepExtentSt?: AnyRecord;
}

const BtnSubmit = ({
  classes, operation, feature, isAscend, isIntensity,
  editPeakSt, thresList, layoutSt, shiftSt, scanSt, forecastSt,
  decimalSt, integrationSt, multiplicitySt,
  waveLengthSt, cyclicvoltaSt, curveSt, curveList, axesUnitsSt, detectorSt,
  metaSt,
  hplcMsSt = {},
  sweepExtentSt,
  disabled, className, children,
}: BtnSubmitProps) => {
  // const disBtn = peaksEdit.length === 0 || statusSt.btnSubmit || disabled;
  const { dscMetaData } = metaSt;
  const isCvLayout = Format.isCyclicVoltaLayout(layoutSt);
  const { xLabel, yLabel } = resolveAxisLabels(
    feature?.xUnit,
    feature?.yUnit,
    axesUnitsSt,
    curveSt?.curveIdx,
  );
  const axisYLabel = isCvLayout ? buildCvAxisYLabel(yLabel, cyclicvoltaSt) : yLabel;
  const axisDisplay = {
    xLabel,
    yLabel: axisYLabel,
  };
  const cvDisplay = isCvLayout ? {
    mode: cyclicvoltaSt?.useCurrentDensity ? 'density' : 'current',
    yScaleFactor: computeCvYScaleFactor(feature, cyclicvoltaSt),
  } : null;
  const cyclicvoltaPayload = {
    ...cyclicvoltaSt,
    axisDisplay,
    cvDisplay,
  };

  if (!operation || typeof operation === 'boolean') return null;

  return (
    <Tooltip title={<span className="txt-sv-tp">{operation.name || 'Submit'}</span>}>
      <MuButton
        className={
          classNames(
            'btn-sv-bar-submit',
            className,
          )
        }
        color="primary"
        disabled={disabled}
        onClick={onClickCb(
          operation.value, isAscend, isIntensity,
          layoutSt, shiftSt, forecastSt, decimalSt,
          integrationSt, multiplicitySt, waveLengthSt,
          cyclicvoltaPayload, curveSt, axesUnitsSt, detectorSt, dscMetaData,
          curveList, editPeakSt, thresList, scanSt, feature, hplcMsSt, sweepExtentSt,
        )}
      >
        {children || <PlayCircleOutlineIcon className={classes.icon} />}
      </MuButton>
    </Tooltip>
  );
};

const mapStateToProps = (state: RootState) => ({
  editPeakSt: state.editPeak.present as EditPeakState,
  thresList: state.threshold.list as Array<{ value: number | boolean; [key: string]: any }>,
  layoutSt: state.layout as string,
  shiftSt: state.shift as AnyRecord,
  scanSt: state.scan as AnyRecord,
  forecastSt: state.forecast as AnyRecord,
  decimalSt: state.submit.decimal as number | string,
  integrationSt: state.integration.present as AnyRecord,
  multiplicitySt: state.multiplicity.present as AnyRecord,
  waveLengthSt: state.wavelength as AnyRecord,
  cyclicvoltaSt: state.cyclicvolta as AnyRecord,
  curveSt: state.curve as AnyRecord,
  curveList: state.curve.listCurves as AnyRecord[],
  axesUnitsSt: state.axesUnits as AnyRecord,
  detectorSt: state.detector as AnyRecord,
  metaSt: state.meta as AnyRecord,
  hplcMsSt: (state.hplcMs as AnyRecord) || {},
  sweepExtentSt: state.ui.sweepExtent as AnyRecord,
});

export default connect(
  mapStateToProps,
)(withStyles(styles)(BtnSubmit));
