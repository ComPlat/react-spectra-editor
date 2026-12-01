/* eslint-disable no-mixed-operators, react/no-unused-prop-types */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Topic2Seed, Feature2Peak, ToThresEndPts, ToShiftPeaks, ToFrequency,
  GetComparisons,
} from '../../helpers/chem';
import { resetAll } from '../../actions/manager';
import { selectUiSweep, scrollUiWheel, clickUiTarget } from '../../actions/ui';
import {
  addVisualSplitLine, removeVisualSplitLine, splitIntegration,
} from '../../actions/integration';
import LineFocus from './line_focus';
import type { LineChartPoint } from './line_focus';
import ContainerSize from '../../helpers/container_size';
import type { Size } from '../../helpers/container_size';
import {
  drawMain, drawLabel, drawDisplay, drawDestroy,
} from '../common/draw';
import { LIST_UI_SWEEP_TYPE, LIST_NON_BRUSH_TYPES } from '../../constants/list_ui';
import { LIST_ROOT_SVG_GRAPH } from '../../constants/list_graph';
import Cfg from '../../helpers/cfg';
import { addNewCylicVoltaPairPeak, addCylicVoltaMaxPeak, addCylicVoltaMinPeak } from '../../actions/cyclic_voltammetry';
import type { EditPeakState, Point2D } from '../../helpers/converter';
import type { AnyRecord, RootState } from '../../types/index';

// Fallback size, and the aspect used when the host leaves the height open - see
// ContainerSize.
const W = Math.round(window.innerWidth * 0.90 * 9 / 12); // ROI
const H = Math.round(window.innerHeight * 0.90 * 0.85); // ROI

export interface ViewerLineOwnProps {
  topic: AnyRecord;
  feature: AnyRecord;
  cLabel: string;
  xLabel: string;
  yLabel: string;
  isHidden: boolean;
  comparisons?: AnyRecord[];
}

interface ViewerLineStateProps {
  seed: LineChartPoint[];
  peak: Point2D[];
  freq: boolean | number;
  comparisons: AnyRecord[];
  tTrEndPts: LineChartPoint[];
  tSfPeaks: Point2D[];
  editPeakSt: EditPeakState;
  layoutSt: string;
  yInvertedSt: boolean;
  integrationSt: AnyRecord;
  mtplySt: AnyRecord;
  sweepExtentSt: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiSplitIntgSt: boolean;
  isUiVisualSplitIntgSt: boolean;
  isUiNoBrushSt: boolean;
  wavelength: AnyRecord;
  axesUnitsSt: AnyRecord;
  uiSt: AnyRecord;
}

interface ViewerLineDispatchProps {
  resetAllAct: typeof resetAll;
  clickUiTargetAct: typeof clickUiTarget;
  selectUiSweepAct: typeof selectUiSweep;
  scrollUiWheelAct: typeof scrollUiWheel;
  splitIntegrationAct: typeof splitIntegration;
  addVisualSplitLineAct: typeof addVisualSplitLine;
  removeVisualSplitLineAct: typeof removeVisualSplitLine;
  addNewCylicVoltaPairPeakAct: typeof addNewCylicVoltaPairPeak;
  addCylicVoltaMaxPeakAct: typeof addCylicVoltaMaxPeak;
  addCylicVoltaMinPeakAct: typeof addCylicVoltaMinPeak;
}

type ViewerLineProps = ViewerLineOwnProps & ViewerLineStateProps & ViewerLineDispatchProps;

class ViewerLine extends React.Component<ViewerLineProps> {
  rootKlass: string;

  containerRef: React.RefObject<HTMLDivElement>;

  focus: LineFocus;

  size: ContainerSize;

  constructor(props: ViewerLineProps) {
    super(props);

    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.containerRef = React.createRef<HTMLDivElement>();
    this.focus = this.createFocus({ width: W, height: H });

    this.normChange = this.normChange.bind(this);
    this.syncFocusActions = this.syncFocusActions.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.size = new ContainerSize(
      () => this.containerRef.current,
      { width: W, height: H },
      this.handleResize,
    );
  }

  componentDidMount(): void {
    this.size.observe();
    this.mountChart(true);
  }

  componentDidUpdate(prevProps: ViewerLineProps): void {
    const {
      seed, peak, cLabel, xLabel, yLabel, freq, comparisons,
      tTrEndPts, tSfPeaks, editPeakSt, layoutSt, integrationSt, mtplySt,
      sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
      isHidden, wavelength, axesUnitsSt, uiSt, yInvertedSt,
    } = this.props;
    this.syncFocusActions();
    this.normChange(prevProps);
    this.handleResize();

    let xxLabel = xLabel;
    let yyLabel = yLabel;

    if (axesUnitsSt) {
      const { axes } = axesUnitsSt;
      const { xUnit, yUnit } = axes[0];
      xxLabel = xUnit === '' ? xLabel : xUnit;
      yyLabel = yUnit === '' ? yLabel : yUnit;
    }

    const filterSeed = seed;
    const filterPeak = peak;

    this.focus.update({
      filterSeed,
      filterPeak,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      wavelength,
      uiSt,
      yInvertedSt,
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
  }

  componentWillUnmount(): void {
    drawDestroy(this.rootKlass);
    this.size.disconnect();
  }

  handleResize(): void {
    if (this.size.hasChanged()) this.mountChart(false);
  }

  // The focus lays its scales out once, from the size it is built with: a new size needs a
  // new focus.
  createFocus(size: Size): LineFocus {
    const {
      clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, splitIntegrationAct,
      addVisualSplitLineAct, removeVisualSplitLineAct,
    } = this.props;
    return new LineFocus({
      W: size.width,
      H: size.height,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct,
    });
  }

  // Draws the chart from scratch at its container's size: on mount (resetting the feature's
  // edit state, as the first draw always has) and whenever the container is resized.
  mountChart(shouldReset: boolean): void {
    const {
      seed, peak, cLabel, xLabel, yLabel, feature, freq, comparisons,
      tTrEndPts, tSfPeaks, editPeakSt, layoutSt, integrationSt, mtplySt,
      sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
      isHidden, wavelength, axesUnitsSt,
      resetAllAct, uiSt, yInvertedSt,
    } = this.props;
    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);
    if (shouldReset) resetAllAct(feature);

    this.focus = this.createFocus(size);
    this.syncFocusActions();

    let xxLabel = xLabel;
    let yyLabel = yLabel;

    if (axesUnitsSt) {
      const { axes } = axesUnitsSt;
      const { xUnit, yUnit } = axes[0];
      xxLabel = xUnit === '' ? xLabel : xUnit;
      yyLabel = yUnit === '' ? yLabel : yUnit;
    }

    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      filterSeed: seed,
      filterPeak: peak,
      freq,
      comparisons,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      integrationSt,
      mtplySt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      wavelength,
      uiSt,
      yInvertedSt,
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
  }

  syncFocusActions(): void {
    if (!this.focus) return;
    const {
      clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct,
      splitIntegrationAct, addVisualSplitLineAct, removeVisualSplitLineAct,
    } = this.props;
    Object.assign(this.focus, {
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct,
    });
  }

  normChange(prevProps: ViewerLineProps): void {
    const { feature, resetAllAct } = this.props;
    const oldFeature = prevProps.feature;
    if (oldFeature !== feature) {
      resetAllAct(feature);
    }
  }

  render(): React.ReactElement {
    return (
      <div className={LIST_ROOT_SVG_GRAPH.LINE} ref={this.containerRef} />
    );
  }
}

const mapStateToProps = (state: RootState, props: ViewerLineOwnProps): ViewerLineStateProps => (
  {
    seed: Topic2Seed(state, props) as LineChartPoint[],
    peak: Feature2Peak(state, props) as Point2D[],
    freq: ToFrequency(state, props) as boolean | number,
    comparisons: GetComparisons(state, props) as AnyRecord[],
    tTrEndPts: ToThresEndPts(state, props) as LineChartPoint[],
    tSfPeaks: ToShiftPeaks(state, props) as Point2D[],
    editPeakSt: state.editPeak.present,
    layoutSt: state.layout,
    yInvertedSt: Cfg.showInvertY(state.layout) && state.yInverted,
    integrationSt: state.integration.present,
    mtplySt: state.multiplicity.present,
    sweepExtentSt: state.ui.sweepExtent,
    isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
    isUiSplitIntgSt: Cfg.showIntegSplitTools(state.layout)
      && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
    isUiVisualSplitIntgSt: Cfg.showIntegSplitTools(state.layout)
      && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
    isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
    wavelength: state.wavelength,
    axesUnitsSt: state.axesUnits,
    uiSt: state.ui,
  }
);

const mapDispatchToProps = (dispatch: Dispatch): ViewerLineDispatchProps => (
  bindActionCreators({
    resetAllAct: resetAll,
    clickUiTargetAct: clickUiTarget,
    selectUiSweepAct: selectUiSweep,
    scrollUiWheelAct: scrollUiWheel,
    splitIntegrationAct: splitIntegration,
    addVisualSplitLineAct: addVisualSplitLine,
    removeVisualSplitLineAct: removeVisualSplitLine,
    addNewCylicVoltaPairPeakAct: addNewCylicVoltaPairPeak,
    addCylicVoltaMaxPeakAct: addCylicVoltaMaxPeak,
    addCylicVoltaMinPeakAct: addCylicVoltaMinPeak,
  }, dispatch)
);

export default connect<
  ViewerLineStateProps,
  ViewerLineDispatchProps,
  ViewerLineOwnProps,
  RootState
>(mapStateToProps, mapDispatchToProps)(ViewerLine);
