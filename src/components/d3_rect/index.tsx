/* eslint-disable no-mixed-operators, react/no-unused-prop-types */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Topic2Seed, Feature2Peak, ToThresEndPts, ToShiftPeaks,
} from '../../helpers/chem';
import { resetAll } from '../../actions/manager';
import { selectUiSweep, scrollUiWheel, clickUiTarget } from '../../actions/ui';
import RectFocus from './rect_focus';
import ContainerSize from '../../helpers/container_size';
import type { Size } from '../../helpers/container_size';
import {
  drawMain, drawLabel, drawDisplay, drawDestroy,
} from '../common/draw';
import { LIST_UI_SWEEP_TYPE, LIST_NON_BRUSH_TYPES } from '../../constants/list_ui';
import type { Point2D } from '../../helpers/converter';
import type { AnyRecord, RootState } from '../../types/index';

// Fallback size, and the aspect used when the host leaves the height open - see
// ContainerSize.
const W = Math.round(window.innerWidth * 0.90 * 9 / 12); // ROI
const H = Math.round(window.innerHeight * 0.90 * 0.85); // ROI

export interface ViewerRectOwnProps {
  topic: AnyRecord;
  feature: AnyRecord;
  cLabel: string;
  xLabel: string;
  yLabel: string;
  isHidden: boolean;
}

interface ViewerRectStateProps {
  seed: Point2D[];
  peak: Point2D[];
  decimalSt: number | string;
  tTrEndPts: Point2D[];
  tSfPeaks: Point2D[];
  sweepExtentSt: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiNoBrushSt: boolean;
}

interface ViewerRectDispatchProps {
  resetAllAct: typeof resetAll;
  clickUiTargetAct: typeof clickUiTarget;
  selectUiSweepAct: typeof selectUiSweep;
  scrollUiWheelAct: typeof scrollUiWheel;
}

type ViewerRectProps = ViewerRectOwnProps & ViewerRectStateProps & ViewerRectDispatchProps;

class ViewerRect extends React.Component<ViewerRectProps> {
  rootKlass: string;

  containerRef: React.RefObject<HTMLDivElement>;

  focus: RectFocus;

  size: ContainerSize;

  constructor(props: ViewerRectProps) {
    super(props);

    this.rootKlass = '.d3Rect';
    this.containerRef = React.createRef<HTMLDivElement>();
    this.focus = this.createFocus({ width: W, height: H });

    this.normChange = this.normChange.bind(this);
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

  componentDidUpdate(prevProps: ViewerRectProps): void {
    const {
      seed, peak,
      tTrEndPts, tSfPeaks, isHidden, decimalSt,
      sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt,
    } = this.props;
    this.normChange(prevProps);
    this.handleResize();

    const filterSeed = seed;
    const filterPeak = peak;

    this.focus.update({
      filterSeed,
      filterPeak,
      tTrEndPts,
      tSfPeaks,
      decimal: decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt,
    });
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
  createFocus(size: Size): RectFocus {
    const { clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct } = this.props;
    return new RectFocus({
      W: size.width, H: size.height, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct,
    });
  }

  // Draws the chart from scratch at its container's size: on mount (resetting the feature's
  // edit state, as the first draw always has) and whenever the container is resized.
  mountChart(shouldReset: boolean): void {
    const {
      seed, peak, cLabel, xLabel, yLabel, feature,
      tTrEndPts, tSfPeaks, isHidden, decimalSt,
      sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt,
      resetAllAct,
    } = this.props;
    const width = this.size.measureWidth();
    drawDestroy(this.rootKlass);
    const size = this.size.target(width);
    if (shouldReset) resetAllAct(feature);

    this.focus = this.createFocus(size);
    drawMain(this.rootKlass, size.width, size.height);
    this.focus.create({
      filterSeed: seed,
      filterPeak: peak,
      tTrEndPts,
      tSfPeaks,
      decimal: decimalSt,
      sweepExtentSt,
      isUiAddIntgSt,
      isUiNoBrushSt,
    });
    drawLabel(this.rootKlass, cLabel, xLabel, yLabel);
    drawDisplay(this.rootKlass, isHidden);
  }

  normChange(prevProps: ViewerRectProps): void {
    const { feature, resetAllAct } = this.props;
    const oldFeature = prevProps.feature;
    if (oldFeature !== feature) {
      resetAllAct(feature);
    }
  }

  render(): React.ReactElement {
    return (
      <div className="d3Rect" ref={this.containerRef} />
    );
  }
}

const mapStateToProps = (state: RootState, props: ViewerRectOwnProps): ViewerRectStateProps => (
  {
    seed: Topic2Seed(state, props) as Point2D[],
    peak: Feature2Peak(state, props) as Point2D[],
    decimalSt: state.submit.decimal,
    tTrEndPts: ToThresEndPts(state, props) as Point2D[],
    tSfPeaks: ToShiftPeaks(state, props) as Point2D[],
    sweepExtentSt: state.ui.sweepExtent,
    isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
    isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
  }
);

const mapDispatchToProps = (dispatch: Dispatch): ViewerRectDispatchProps => (
  bindActionCreators({
    resetAllAct: resetAll,
    clickUiTargetAct: clickUiTarget,
    selectUiSweepAct: selectUiSweep,
    scrollUiWheelAct: scrollUiWheel,
  }, dispatch)
);

export default connect<
  ViewerRectStateProps,
  ViewerRectDispatchProps,
  ViewerRectOwnProps,
  RootState
>(mapStateToProps, mapDispatchToProps)(ViewerRect);
