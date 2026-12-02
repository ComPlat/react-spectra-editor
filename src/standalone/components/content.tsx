import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import { SpectraEditor, FN } from '../../app';

import { saveFileInit, refreshFileInit } from '../actions/action_file';
import { predictInit, predictToWriteInit } from '../actions/action_predict';
import { updateDesc } from '../actions/action_desc';
import { addOthersInit } from '../actions/action_jcamp';
import { RmDollarSign } from '../utils/helper';
import type { StandaloneRootState } from '../reducers/index';
import type { FileState } from '../reducers/reducer_file';
import type { MolState } from '../reducers/reducer_mol';
import type { PredictState } from '../reducers/reducer_predict';
import type { Point2D } from '../../helpers/converter';
import type { CarbonMultiplicityState } from '../../helpers/carbonFeatures';
import type { AnyRecord } from '../../types/index';

const titleStyle: React.CSSProperties = {
  backgroundColor: '#f5f7fa',
  border: '1px solid #e4e7eb',
  borderRadius: 12,
  margin: '24px 0',
  padding: '48px 24px',
  textAlign: 'center',
};

const headingStyle: React.CSSProperties = {
  color: '#1f2933',
  fontSize: '1.75rem',
  fontWeight: 600,
  margin: '0 0 12px',
};

const leadStyle: React.CSSProperties = {
  color: '#52606d',
  fontSize: 16,
  lineHeight: 1.5,
  margin: '0 auto 16px',
  maxWidth: 640,
};

const containerStyle: React.CSSProperties = {
  margin: '16px 0 0',
};

const editorStyle: React.CSSProperties = {
  border: '1px solid #cbd2d9',
  borderRadius: 8,
  boxSizing: 'border-box',
  color: '#1f2933',
  display: 'block',
  font: 'inherit',
  fontSize: 14,
  margin: '12px 0 0',
  minHeight: 64,
  padding: '8px 12px',
  resize: 'vertical',
  width: '100%',
};

const renderTitle = (editorOnly: boolean) => (
  <div style={titleStyle}>
    <h1 style={headingStyle}>Welcome to ChemSpectra</h1>
    <p style={leadStyle}>
      {
        editorOnly
          ? 'Add a spectrum file and click Submit to view and edit it.'
          : 'Add a spectrum file, optionally with a molfile for predictions, and click Submit to view and edit it.'
      }
    </p>
    <a
      target="_blank"
      rel="noopener noreferrer"
      href="https://github.com/ComPlat/react-spectra-editor/blob/master/docs/user-manual.md"
    >
      User manual
    </a>
  </div>
);

interface CurveState {
  curveIdx: number;
}

// The editor's submit button calls an operation with
// { spectra_list: [perCurvePayload, ...], curveSt: { curveIdx } }. Each per-curve
// payload already holds the selected shift, integration and multiplicity as single
// entries. Pick the selected curve's payload and rebuild the index-keyed slices
// ({ shifts: [] } etc.) that formatPks, formatMpy and the FN helpers read.
const toSlice = (entry: AnyRecord | undefined, key: string, curveIdx: number) => {
  if (!entry || Array.isArray(entry[key])) return entry;
  const list: AnyRecord[] = [];
  list[curveIdx] = entry;
  return { [key]: list };
};

const resolveOperationParams = (params: AnyRecord): AnyRecord => {
  const spectraList: AnyRecord[] = Array.isArray(params?.spectra_list) ? params.spectra_list : [];
  const curveIdx: number = params?.curveSt?.curveIdx ?? 0;
  const spectrum: AnyRecord = spectraList[curveIdx] || spectraList[0] || {};
  return {
    ...spectrum,
    shift: toSlice(spectrum.shift, 'shifts', curveIdx),
    integration: toSlice(spectrum.integration, 'integrations', curveIdx),
    multiplicity: toSlice(spectrum.multiplicity, 'multiplicities', curveIdx),
    curveSt: { curveIdx },
  };
};

// The save request for the selected curve. A curve the editor holds no shift, integration
// or multiplicity entry for (its lists shorter than the curve list) is saved with its peaks
// as they are and with '{}', which the backend reads as "none", rather than with another
// curve's data or the string "undefined".
const buildSavePayload = (params: AnyRecord, mass: number | false) => {
  const {
    peaks, shift, scan, thres, analysis, integration,
    multiplicity, waveLength, cyclicvoltaSt, curveSt,
    dscMetaData,
  } = resolveOperationParams(params);
  const { curveIdx } = curveSt as CurveState;
  const selectedShift = shift?.shifts?.[curveIdx];
  const fPeaks = selectedShift ? FN.rmRef(peaks, shift, curveIdx) : peaks;

  return {
    peakStr: FN.toPeakStr(fPeaks),
    shift: selectedShift,
    mass,
    scan,
    thres,
    predict: JSON.stringify(analysis),
    integration: JSON.stringify(integration?.integrations?.[curveIdx] ?? {}),
    multiplicity: JSON.stringify(multiplicity?.multiplicities?.[curveIdx] ?? {}),
    waveLength: JSON.stringify(waveLength),
    cyclicvolta: JSON.stringify(cyclicvoltaSt),
    dscMetaData: JSON.stringify(dscMetaData),
  };
};

interface FormatPksParams {
  peaks: Point2D[];
  layout: string;
  shift: AnyRecord;
  isAscend: boolean;
  decimal: number;
  isIntensity: boolean;
  integration: AnyRecord;
  curveSt: CurveState;
  waveLength: AnyRecord;
}

interface FormatMpyParams {
  multiplicity: CarbonMultiplicityState;
  integration: AnyRecord;
  shift: AnyRecord;
  isAscend: boolean;
  decimal: number;
  layout: string;
  curveSt: CurveState;
}

interface CheckWriteOpParams {
  peaks: Point2D[];
  layout: string;
  shift: AnyRecord;
  isAscend: boolean;
  decimal: number;
}

interface RefreshOpParams {
  peaks: Point2D[];
  scan: unknown;
  shift: AnyRecord;
  thres: unknown;
  analysis: unknown;
  integration: AnyRecord;
  multiplicity: CarbonMultiplicityState;
  curveSt: CurveState;
}

interface PredictOpParams {
  peaks: Point2D[];
  layout: string;
  shift: AnyRecord;
  multiplicity: CarbonMultiplicityState;
  curveSt: CurveState;
}

interface ContentProps {
  molSt: MolState;
  fileSt: FileState;
  predictSt: PredictState | boolean;
  descSt: string;
  othersSt: AnyRecord[];
  saveFileInitAct: typeof saveFileInit;
  refreshFileInitAct: typeof refreshFileInit;
  predictInitAct: typeof predictInit;
  predictToWriteInitAct: typeof predictToWriteInit;
  updateDescAct: typeof updateDesc;
  editorOnly: boolean;
  addOthersInitAct: typeof addOthersInit;
}

class Content extends React.Component<ContentProps> {
  constructor(props: ContentProps) {
    super(props);

    this.writeMpy = this.writeMpy.bind(this);
    this.writePeak = this.writePeak.bind(this);
    this.formatPks = this.formatPks.bind(this);
    this.formatMpy = this.formatMpy.bind(this);
    this.checkWriteOp = this.checkWriteOp.bind(this);
    this.saveOp = this.saveOp.bind(this);
    this.refreshOp = this.refreshOp.bind(this);
    this.predictOp = this.predictOp.bind(this);
    // this.updatInput = this.updatInput.bind(this);
    this.buildOpsByLayout = this.buildOpsByLayout.bind(this);
    this.buildForecast = this.buildForecast.bind(this);
    this.buildOthers = this.buildOthers.bind(this);
  }

  getPeaksByLayout(
    peaks: Point2D[],
    layout: string,
    multiplicity: CarbonMultiplicityState,
    curveIdx = 0,
  ) {
    if (['IR'].indexOf(layout) >= 0) return peaks;
    if (['13C'].indexOf(layout) >= 0) return FN.CarbonFeatures(peaks, multiplicity);
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    const { stack, shift } = selectedMultiplicity;
    const nmrMpyCenters = stack.map((stk: AnyRecord) => {
      const { mpyType } = stk;
      const centers = stk.peaks;
      return {
        x: FN.CalcMpyCenter(centers, shift, mpyType),
        y: 0,
      };
    });

    const defaultCenters = [{ x: -1000.0, y: 0 }];
    return nmrMpyCenters.length > 0 ? nmrMpyCenters : defaultCenters;
  }

  formatPks({
    peaks, layout, shift, isAscend, decimal, isIntensity, integration, curveSt, waveLength,
  }: FormatPksParams): string {
    const { fileSt } = this.props;
    const { jcamp, jcampList } = fileSt;
    let data: AnyRecord | null = null;
    if (jcamp) {
      data = FN.buildData(jcamp as AnyRecord);
    } else if (jcampList) {
      const { curveIdx } = curveSt;
      const selectedJcamp = jcampList[curveIdx];
      data = FN.buildData(selectedJcamp as AnyRecord);
    }
    const { entity } = data || {};
    const { features } = entity || {};
    const { temperature } = entity || {};
    const { maxY, minY } = Array.isArray(features) ? {} : (features.editPeak || features.autoPeak);
    const boundary = { maxY, minY };
    const { curveIdx: atIndex = 0 } = curveSt || {};
    const body = FN.peaksBody({ peaks, layout, decimal, shift, isAscend, isIntensity, boundary, integration, atIndex, waveLength, temperature }); // eslint-disable-line
    const wrapper = FN.peaksWrapper(layout, shift, atIndex);
    const desc = RmDollarSign(wrapper.head) + body + wrapper.tail;
    return desc;
  }

  formatMpy({
    multiplicity, integration, shift, isAscend, decimal, layout, curveSt,
  }: FormatMpyParams): string {
    const { curveIdx } = curveSt;
    // obsv freq
    const { fileSt } = this.props;
    const { entity } = FN.buildData(fileSt.jcamp as AnyRecord);
    const { features } = entity || {};
    const { observeFrequency } = Array.isArray(features)
      ? features[0]
      : (features.editPeak || features.autoPeak);
    const freq = observeFrequency;
    const freqStr = freq ? `${parseInt(freq, 10)} MHz, ` : '';
    // multiplicity
    const { integrations } = integration;
    const selectedIntegration = integrations[curveIdx];
    const { refArea, refFactor } = selectedIntegration;
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    const shiftVal = selectedMultiplicity.shift;
    const ms = selectedMultiplicity.stack;
    const is = selectedIntegration.stack;

    const macs = ms.map((m: AnyRecord) => {
      const { peaks, mpyType, xExtent } = m;
      const { xL, xU } = xExtent;
      const it = is.filter((i: AnyRecord) => i.xL === xL && i.xU === xU)[0] || { area: 0 };
      const area = (it.area * refFactor) / refArea;
      const center = FN.calcMpyCenter(peaks, shiftVal, mpyType);
      const xs = m.peaks.map((p: AnyRecord) => p.x).sort((a: number, b: number) => a - b);
      const [aIdx, bIdx] = isAscend ? [0, xs.length - 1] : [xs.length - 1, 0];
      const mxA = mpyType === 'm' ? (xs[aIdx] - shiftVal).toFixed(decimal) : 0;
      const mxB = mpyType === 'm' ? (xs[bIdx] - shiftVal).toFixed(decimal) : 0;
      return {
        ...m, area, center, mxA, mxB,
      };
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

    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];
    const { label, value, name } = selectedShift.ref;
    const solvent = label ? `${name.split('(')[0].trim()} [${value.toFixed(decimal)} ppm], ` : '';
    return `${layout} NMR (${freqStr}${solvent}ppm) δ = ${str}.`;
  }

  writeMpy(params: AnyRecord): void {
    const {
      layout, shift, isAscend, decimal,
      multiplicity, integration, curveSt,
    } = resolveOperationParams(params);
    if (['1H', '13C', '19F'].indexOf(layout) < 0) return;
    const desc = this.formatMpy({
      multiplicity, integration, shift, isAscend, decimal, layout, curveSt,
    });
    const { updateDescAct } = this.props;
    updateDescAct(desc);
  }

  writePeak(params: AnyRecord): void {
    const {
      peaks, layout, shift, isAscend, decimal, isIntensity, integration, curveSt, waveLength,
    } = resolveOperationParams(params);
    const desc = this.formatPks({
      peaks, layout, shift, isAscend, decimal, isIntensity, integration, curveSt, waveLength,
    });
    const { updateDescAct } = this.props;
    updateDescAct(desc);
  }

  checkWriteOp({
    peaks, layout, shift, isAscend, decimal,
  }: CheckWriteOpParams): void {
    const {
      predictToWriteInitAct, molSt, fileSt,
    } = this.props;
    const molfile = molSt.src;
    const cleanPeaks = FN.rmShiftFromPeaks(peaks, shift);
    predictToWriteInitAct({
      molfile,
      layout,
      shift,
      isAscend,
      decimal,
      peaks: cleanPeaks,
      spectrum: fileSt.src,
    });
  }

  saveOp(params: AnyRecord): void {
    const { saveFileInitAct, molSt } = this.props;
    saveFileInitAct(buildSavePayload(params, molSt.mass));
  }

  refreshOp({
    peaks, scan, shift, thres, analysis, integration, multiplicity, curveSt,
  }: RefreshOpParams): void {
    const {
      refreshFileInitAct, molSt,
    } = this.props;
    const { mass } = molSt;
    const fPeaks = FN.rmRef(peaks, shift);
    const peakStr = FN.toPeakStr(fPeaks);
    const predict = JSON.stringify(analysis);

    const { curveIdx } = curveSt;
    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];
    const { integrations } = integration;
    const selectedIntegration = integrations[curveIdx];
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];

    refreshFileInitAct({
      peakStr,
      shift: selectedShift,
      mass,
      scan,
      thres,
      predict,
      integration: JSON.stringify(selectedIntegration),
      multiplicity: JSON.stringify(selectedMultiplicity),
    });
  }

  predictOp({
    peaks, layout, shift, multiplicity, curveSt,
  }: PredictOpParams): void {
    const { predictInitAct, molSt, fileSt } = this.props;
    const molfile = molSt.src;

    const { curveIdx } = curveSt;

    const targetPeaks = this.getPeaksByLayout(peaks, layout, multiplicity, curveIdx);

    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];

    predictInitAct({
      molfile, peaks: targetPeaks, layout, shift: selectedShift, spectrum: fileSt.src,
    });
  }

  // updatInput(e) {
  //   const molecule = e.target.value;
  //   this.setState({ molecule });
  // }

  buildForecast() {
    const { molSt, predictSt } = this.props;

    const predictObj = {
      btnCb: this.predictOp,
      refreshCb: this.refreshOp,
      molecule: molSt.src ? molSt.src.name : '',
      predictions: predictSt,
    };
    return predictObj;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  buildOpsByLayout(entity: AnyRecord, editorOnly: boolean) {
    let ops = [
      { name: 'write peaks', value: this.writePeak },
      { name: 'save', value: this.saveOp },
    ];
    if (['1H', '13C', '19F'].indexOf(entity.layout) >= 0) {
      ops = [
        { name: 'write multiplicity', value: this.writeMpy },
        ...ops,
      ];
    }
    return ops;
    // { name: 'check & write', value: this.checkWriteOp },
  }

  buildOthers() {
    const { addOthersInitAct, othersSt } = this.props;

    return {
      others: othersSt,
      addOthersCb: addOthersInitAct,
    };
  }

  render() {
    const {
      fileSt, descSt, editorOnly, molSt,
    } = this.props;
    if (!fileSt) return renderTitle(editorOnly);

    const {
      entity, xLabel, yLabel, isExist,
    } = FN.buildData(fileSt.jcamp as AnyRecord);

    let currEntity = entity;
    let currXLabel = xLabel;
    let currYLabel = yLabel;

    let multiEntities: AnyRecord[] = [];
    if (!isExist) {
      const { jcampList } = fileSt;
      if (!jcampList || jcampList.length === 0) return renderTitle(editorOnly);
      multiEntities = jcampList.map((jcamp) => {
        const {
          entity: itemEntity, xLabel: itemXLabel, yLabel: itemYLabel,
        } = FN.buildData(jcamp as AnyRecord);
        currEntity = itemEntity;
        currXLabel = itemXLabel;
        currYLabel = itemYLabel;
        return itemEntity as AnyRecord;
      });
    }

    // if (!isExist) return renderTitle(editorOnly);

    const { svg } = molSt;
    const operations = this.buildOpsByLayout(currEntity as AnyRecord, editorOnly);
    const forecast = this.buildForecast();
    const others = this.buildOthers();

    return (
      <div style={containerStyle}>
        <SpectraEditor
          entity={currEntity as AnyRecord}
          multiEntities={multiEntities}
          others={others}
          xLabel={currXLabel}
          yLabel={currYLabel}
          forecast={forecast}
          operations={operations}
          editorOnly={editorOnly}
          molSvg={svg}
        />
        <div>
          <textarea
            rows={2}
            aria-label="Written peaks"
            placeholder="Written peaks and multiplicities appear here"
            style={editorStyle}
            value={descSt}
            readOnly
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state: StandaloneRootState) => (
  {
    molSt: state.mol,
    fileSt: state.file,
    predictSt: state.predict,
    descSt: state.desc,
    othersSt: state.jcamp.others,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    saveFileInitAct: saveFileInit,
    refreshFileInitAct: refreshFileInit,
    predictInitAct: predictInit,
    predictToWriteInitAct: predictToWriteInit,
    updateDescAct: updateDesc,
    addOthersInitAct: addOthersInit,
  }, dispatch)
);

export { buildSavePayload }; // exported for tests

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Content);
