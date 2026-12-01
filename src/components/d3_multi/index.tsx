/* eslint-disable no-mixed-operators, react/no-unused-prop-types */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Topic2Seed, Feature2Peak, ToThresEndPts, ToShiftPeaks,
  Feature2MaxMinPeak,
} from '../../helpers/chem';
import Format from '../../helpers/format';
import Cfg from '../../helpers/cfg';
import ContainerSize from '../../helpers/container_size';
import type { Size } from '../../helpers/container_size';
import { resetAll } from '../../actions/manager';
import { selectUiSweep, scrollUiWheel, clickUiTarget } from '../../actions/ui';
import {
  addVisualSplitLine, removeVisualSplitLine, splitIntegration,
} from '../../actions/integration';
import { LIST_UI_SWEEP_TYPE, LIST_NON_BRUSH_TYPES } from '../../constants/list_ui';
import { LIST_ROOT_SVG_GRAPH } from '../../constants/list_graph';
import { addNewCylicVoltaPairPeak, addCylicVoltaMaxPeak, addCylicVoltaMinPeak } from '../../actions/cyclic_voltammetry';

import MultiFocus from './multi_focus';
import type { MultiChartPoint } from './multi_focus';

import {
  drawMain, drawLabel, drawDisplay, drawDestroy, drawArrowOnCurve,
} from '../common/draw';
import { maxY } from '../../helpers/normalize';
import type { EditPeakState, Point2D } from '../../helpers/converter';
import type { AnyRecord, RootState } from '../../types/index';

// Fallback size, and the aspect used when the host leaves the height open - see
// ContainerSize. 9/12 matches the `xs={9}` chart column of MultiJcampsViewer, the only
// host of this viewer.
const W = Math.round(window.innerWidth * 0.90 * 9 / 12); // ROI
const H = Math.round(window.innerHeight * 0.90 * 0.85); // ROI

const hasActiveZoom = (sweepExtentSt?: AnyRecord | null): boolean => {
  if (!sweepExtentSt) return false;
  return !!(sweepExtentSt.xExtent || sweepExtentSt.yExtent);
};

const canSkipReset = (
  sweepExtentSt: AnyRecord | null | undefined,
  layoutSt: string,
  feature: AnyRecord | null | undefined,
): boolean => (
  hasActiveZoom(sweepExtentSt) && layoutSt === feature?.operation?.layout
);

export interface ViewerMultiOwnProps {
  entities: AnyRecord[];
  topic: AnyRecord;
  feature: AnyRecord;
  xLabel: string;
  yLabel: string;
  cLabel?: string;
  isHidden?: boolean;
}

interface ViewerMultiStateProps {
  curveSt: AnyRecord;
  uiSt: AnyRecord;
  seed: MultiChartPoint[];
  peak: Point2D[];
  tTrEndPts: MultiChartPoint[];
  tSfPeaks: Point2D[];
  editPeakSt: EditPeakState;
  layoutSt: string;
  yInvertedSt: boolean;
  sweepExtentSt: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiSplitIntgSt: boolean;
  isUiVisualSplitIntgSt: boolean;
  isUiNoBrushSt: boolean;
  cyclicvoltaSt: AnyRecord;
  shiftSt: AnyRecord;
  maxminPeakSt: AnyRecord;
  integrationSt: AnyRecord;
  mtplySt: AnyRecord;
  axesUnitsSt: AnyRecord;
}

interface ViewerMultiDispatchProps {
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

type ViewerMultiProps = ViewerMultiOwnProps & ViewerMultiStateProps & ViewerMultiDispatchProps;

class ViewerMulti extends React.Component<ViewerMultiProps> {
  rootKlass: string;

  containerRef: React.RefObject<HTMLDivElement>;

  focus: MultiFocus;

  size: ContainerSize;

  constructor(props: ViewerMultiProps) {
    super(props);

    const {
      entities, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, splitIntegrationAct,
      addVisualSplitLineAct, removeVisualSplitLineAct,
    } = this.props;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.containerRef = React.createRef<HTMLDivElement>();

    this.focus = new MultiFocus({
      W,
      H,
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct,
    });

    this.normChange = this.normChange.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.syncFocusActions = this.syncFocusActions.bind(this);
    this.size = new ContainerSize(
      () => this.containerRef.current,
      { width: W, height: H },
      this.handleResize,
    );
  }

  componentDidMount(): void {
    this.size.observe();
    this.mountChart(this.props, true);
  }

  componentDidUpdate(prevProps: ViewerMultiProps): void {
    const {
      entities, curveSt,
      seed, peak, cLabel, xLabel, yLabel,
      tTrEndPts, tSfPeaks, editPeakSt, layoutSt,
      sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
      isHidden, cyclicvoltaSt, shiftSt,
      integrationSt, mtplySt, axesUnitsSt,
      uiSt, yInvertedSt,
    } = this.props;
    this.syncFocusActions();
    this.normChange(prevProps);

    this.handleResize();
    const hasRelevantChange = prevProps.entities !== entities
      || prevProps.curveSt !== curveSt
      || prevProps.seed !== seed
      || prevProps.peak !== peak
      || prevProps.tTrEndPts !== tTrEndPts
      || prevProps.tSfPeaks !== tSfPeaks
      || prevProps.editPeakSt !== editPeakSt
      || prevProps.layoutSt !== layoutSt
      || prevProps.sweepExtentSt !== sweepExtentSt
      || prevProps.isUiNoBrushSt !== isUiNoBrushSt
      || prevProps.isHidden !== isHidden
      || prevProps.cyclicvoltaSt !== cyclicvoltaSt
      || prevProps.integrationSt !== integrationSt
      || prevProps.mtplySt !== mtplySt
      || prevProps.axesUnitsSt !== axesUnitsSt
      || prevProps.uiSt !== uiSt
      || prevProps.yInvertedSt !== yInvertedSt
      || prevProps.cLabel !== cLabel
      || prevProps.xLabel !== xLabel
      || prevProps.yLabel !== yLabel;
    if (!hasRelevantChange) return;

    const { xxLabel, yyLabel } = this.resolveAxisLabels(this.props);

    this.focus.update({
      entities,
      curveSt,
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      uiSt,
      yInvertedSt,
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
    drawArrowOnCurve(this.rootKlass, isHidden || !Format.isAIFLayout(layoutSt));
  }

  componentWillUnmount(): void {
    drawDestroy(this.rootKlass);
    this.size.disconnect();
  }

  handleResize(): void {
    if (this.size.hasChanged()) this.mountChart(this.props, false);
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

  resolveAxisLabels(props: ViewerMultiProps): { xxLabel: string; yyLabel: string } {
    const {
      curveSt, xLabel, yLabel, axesUnitsSt, cyclicvoltaSt,
    } = props;
    let xxLabel = xLabel;
    let yyLabel = yLabel;

    if (axesUnitsSt) {
      const { curveIdx } = curveSt;
      const { axes } = axesUnitsSt;
      const selectedAxes = axes[curveIdx] || { xUnit: '', yUnit: '' };
      const { xUnit, yUnit } = selectedAxes;
      xxLabel = xUnit === '' ? xLabel : xUnit;
      yyLabel = yUnit === '' ? yLabel : yUnit;
    }

    if (cyclicvoltaSt && cyclicvoltaSt.useCurrentDensity) {
      const areaUnit = cyclicvoltaSt.areaUnit || 'cm²';
      const baseUnit = /mA/i.test(String(yyLabel)) ? 'mA' : 'A';
      yyLabel = `Current density in ${baseUnit}/${areaUnit}`;
    }
    // MultiFocus only normalises against a working curve with a positive peak; label
    // the axis as percent only when it does.
    if (curveSt && curveSt.isNormalized && !Format.isCyclicVoltaLayout(props.layoutSt)
      && (maxY(props.seed) ?? 0) > 0) {
      yyLabel = 'Normalized intensity in %';
    }
    return { xxLabel, yyLabel };
  }

  normChange(prevProps: ViewerMultiProps): void {
    const { feature, resetAllAct, entities } = this.props;
    const oldEntities = prevProps.entities;
    // `entities` is the store's curve list, which layer_init rebuilds only when the
    // spectra's content changes: a new list is always new data, even of the same size.
    if (oldEntities !== entities) {
      resetAllAct(feature);
    }
  }

  createMultiFocus(size: Size, props: ViewerMultiProps): MultiFocus {
    const {
      entities, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct,
      splitIntegrationAct, addVisualSplitLineAct, removeVisualSplitLineAct,
    } = props;
    return new MultiFocus({
      W: size.width,
      H: size.height,
      entities,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      splitIntegrationAct,
      addVisualSplitLineAct,
      removeVisualSplitLineAct,
    });
  }

  mountChart(props: ViewerMultiProps, shouldReset = false): void {
    const {
      curveSt,
      seed, peak, cLabel, feature,
      tTrEndPts, tSfPeaks, editPeakSt, layoutSt,
      sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
      isHidden, resetAllAct, cyclicvoltaSt, shiftSt,
      integrationSt, mtplySt, uiSt, yInvertedSt,
    } = props;

    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);

    if (shouldReset && !canSkipReset(sweepExtentSt, layoutSt, feature)) {
      resetAllAct(feature);
    }

    const { xxLabel, yyLabel } = this.resolveAxisLabels(props);

    this.focus = this.createMultiFocus(size, props);
    this.syncFocusActions();

    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      curveSt,
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      editPeakSt,
      layoutSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiSplitIntgSt,
      isUiVisualSplitIntgSt,
      isUiNoBrushSt,
      cyclicvoltaSt,
      shiftSt,
      integrationSt,
      mtplySt,
      uiSt,
      yInvertedSt,
    });
    drawLabel(this.rootKlass, cLabel, xxLabel, yyLabel);
    drawDisplay(this.rootKlass, isHidden);
    drawArrowOnCurve(this.rootKlass, isHidden || !Format.isAIFLayout(layoutSt));
  }

  render(): React.ReactElement {
    const { layoutSt } = this.props;
    const isCyclicVolta = Format.isCyclicVoltaLayout(layoutSt);
    return (
      <div
        className={LIST_ROOT_SVG_GRAPH.LINE}
        ref={this.containerRef}
        style={isCyclicVolta ? { height: '100%' } : undefined}
      />
    );
  }
}

const mapStateToProps = (state: RootState, props: ViewerMultiOwnProps): ViewerMultiStateProps => (
  {
    curveSt: state.curve,
    uiSt: state.ui,
    seed: Topic2Seed(state, props) as MultiChartPoint[],
    peak: Feature2Peak(state, props) as Point2D[],
    tTrEndPts: ToThresEndPts(state, props) as MultiChartPoint[],
    tSfPeaks: ToShiftPeaks(state, props) as Point2D[],
    editPeakSt: state.editPeak.present,
    layoutSt: state.layout,
    yInvertedSt: Cfg.showInvertY(state.layout) && state.yInverted,
    sweepExtentSt: state.ui.sweepExtent,
    isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
    isUiSplitIntgSt: Cfg.showIntegSplitTools(state.layout)
      && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_SPLIT,
    isUiVisualSplitIntgSt: Cfg.showIntegSplitTools(state.layout)
      && state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_VISUAL_SPLIT,
    isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
    cyclicvoltaSt: state.cyclicvolta,
    shiftSt: state.shift,
    maxminPeakSt: Feature2MaxMinPeak(state, props) as AnyRecord,
    integrationSt: state.integration.present,
    mtplySt: state.multiplicity.present,
    axesUnitsSt: state.axesUnits,
  }
);

const mapDispatchToProps = (dispatch: Dispatch): ViewerMultiDispatchProps => (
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
  ViewerMultiStateProps,
  ViewerMultiDispatchProps,
  ViewerMultiOwnProps,
  RootState
>(mapStateToProps, mapDispatchToProps)(ViewerMulti);
