import * as d3 from 'd3';
import type { D3Tip } from 'd3-tip';
import {
  InitScale, InitAxisCall, InitTip,
} from '../../helpers/init';
import MountBrush from '../../helpers/brush';
import {
  MountGrid, MountAxis, MountAxisLabelX, MountAxisLabelY, MountRef,
  MountClip, MountMainFrame, MountThresLine, MountBars,
} from '../../helpers/mount';
import { TfRescale, MountCompass } from '../../helpers/compass';
import { PksEdit } from '../../helpers/converter';
import type { EditPeakState, Point2D } from '../../helpers/converter';
import { LIST_LAYOUT } from '../../constants/list_layout';
import Format from '../../helpers/format';
import type { AnyRecord } from '../../types/index';

declare const InstallTrigger: unknown;

export interface RectFocusProps {
  W: number;
  H: number;
  clickUiTargetAct: (...args: any[]) => any;
  selectUiSweepAct: (...args: any[]) => any;
  scrollUiWheelAct: (...args: any[]) => any;
}

export interface RectFocusRenderParams {
  filterSeed: Point2D[];
  filterPeak: Point2D[];
  tTrEndPts: Point2D[];
  tSfPeaks: Point2D[];
  decimal?: number | string;
  sweepExtentSt?: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiNoBrushSt: boolean;
}

class RectFocus {
  rootKlass: string;

  margin: { t: number; b: number; l: number; r: number };

  w: number;

  h: number;

  clickUiTargetAct: (...args: any[]) => any;

  selectUiSweepAct: (...args: any[]) => any;

  scrollUiWheelAct: (...args: any[]) => any;

  brush: d3.BrushBehavior<unknown>;

  axis: AnyRecord | null;

  thresLine: d3.Selection<SVGPathElement, unknown, HTMLElement, any> | null;

  grid: AnyRecord | null;

  ref: d3.Selection<SVGGElement, unknown, HTMLElement, any> | null;

  ccPattern: AnyRecord | null;

  data: Point2D[];

  dataPks: Point2D[];

  tTrEndPts: Point2D[] | null;

  tSfPeaks: Point2D[] | null;

  root: any;

  svg: any;

  bars: d3.Selection<SVGGElement, unknown, HTMLElement, any> | null;

  scales: {
    x: d3.ScaleLinear<number, number>;
    y: d3.ScaleLinear<number, number>;
  };

  axisCall: {
    x: d3.Axis<d3.NumberValue>;
    y: d3.Axis<d3.NumberValue>;
  };

  pathCall: d3.Line<Point2D> | null;

  tip: D3Tip | null;

  factor: number;

  currentExtent: AnyRecord | null;

  layout: string;

  decimal: number;

  isFirefox: boolean;

  constructor(props: RectFocusProps) {
    const {
      W, H, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct,
    } = props;

    this.rootKlass = '.d3Rect';
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5,
    };
    this.w = W - this.margin.l - this.margin.r;
    this.h = H - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.brush = d3.brush();

    this.axis = null;
    this.thresLine = null;
    this.grid = null;
    this.ref = null;
    this.ccPattern = null;
    this.data = [];
    this.dataPks = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.bars = null;
    this.scales = InitScale(this, false);
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.layout = LIST_LAYOUT.MS;
    this.decimal = 3;

    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawBar = this.drawBar.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.isFirefox = typeof InstallTrigger !== 'undefined';
  }

  setTip(): void {
    this.tip = InitTip();
    this.root.call(this.tip);
  }

  setDataParams(
    data: Point2D[],
    peaks: Point2D[],
    tTrEndPts: Point2D[],
    tSfPeaks: Point2D[],
    decimal?: number | string,
  ): void {
    this.data = [...data];
    this.dataPks = [...peaks];
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    if (decimal !== undefined) {
      this.decimal = Format.clampDecimalPlaces(decimal);
    }
  }

  updatePathCall(xt: d3.ScaleLinear<number, number>, yt: d3.ScaleLinear<number, number>): void {
    this.pathCall = d3.line<Point2D>()
      .x((d) => xt(d.x))
      .y((d) => yt(d.y));
  }

  setConfig(sweepExtentSt?: AnyRecord): void {
    // Domain Calculate
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };

    if (!xExtent || !yExtent) {
      const xes = (d3.extent(this.data, (d) => d.x) as [number, number]).sort((a, b) => a - b);
      xExtent = { xL: xes[0] - 10, xU: xes[1] + 10 };
      const btm = 0; // MS baseline is always 0.
      const top = d3.max(this.data, (d) => d.y) as number;
      const height = top - btm;
      yExtent = {
        yL: (btm - this.factor * height),
        yU: (top + this.factor * height),
      };
    }

    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);

    // rescale for zoom
    const { xt, yt } = TfRescale(this);

    // Axis Call
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);

    this.currentExtent = { xExtent, yExtent };
  }

  posHeight(gnd: number, val: number): number {
    const h = gnd - val;
    return h >= 0 ? h : 0;
  }

  barColor(y: number, yRef: number): string {
    return y >= yRef ? 'steelblue' : '#aaa';
  }

  drawBar(): void {
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);

    // tTrEndPts only decides barColor's above/below-threshold fill -- an empty list
    // (no threshold, no feature.thresRef) means there is nothing to compare against,
    // not that there is nothing to draw. -Infinity keeps every bar's default color
    // instead of skipping enter/exit/transform entirely, which left the chart blank
    // on mount or stale (un-removed, un-repositioned) on a later update/zoom.
    const tTrEndPts = this.tTrEndPts || [];
    const yRef = tTrEndPts.length ? tTrEndPts[0].y : -Infinity;
    const msMaxY = d3.max(this.data, (row) => row.y) || 0;

    const bars = this.bars!.selectAll<SVGRectElement, Point2D>('rect')
      .data(this.data);

    bars.exit()
      .attr('class', 'exit')
      .remove();

    const gnd = yt(0);
    bars.enter()
      .append('rect')
      .attr('class', 'enter-bar')
      .attr('width', 1.5)
      .merge(bars)
      .attr('fill', (d) => this.barColor(d.y, yRef))
      .attr('height', (d) => this.posHeight(gnd, yt(d.y)))
      .attr('id', (d) => `mpp${Math.round(1000 * d.x)}`)
      .attr('transform', (d) => `translate(${xt(d.x)}, ${yt(d.y)})`)
      .on('mouseover', (event: any, d: Point2D) => {
        d3.select(`#mpp${Math.round(1000 * d.x)}`)
          .attr('stroke-opacity', '1.0');
        d3.select(`#bpt${Math.round(1000 * d.x)}`)
          .style('fill', 'blue');
        const tipParams = {
          d, layout: this.layout, msMaxY, xDigits: this.decimal,
        };
        this.tip?.show(tipParams, event.target);
      })
      .on('mouseout', (event: any, d: Point2D) => {
        d3.select(`#mpp${Math.round(1000 * d.x)}`)
          .attr('stroke-opacity', '1.0');
        d3.select(`#bpt${Math.round(1000 * d.x)}`)
          .style('fill', 'red');
        const tipParams = {
          d, layout: this.layout, msMaxY, xDigits: this.decimal,
        };
        this.tip?.hide(tipParams, event.target);
      });
  }

  drawThres(): void {
    if (this.tTrEndPts && this.tTrEndPts.length > 0) {
      this.thresLine?.attr('d', this.pathCall!(this.tTrEndPts));
      this.thresLine?.attr('visibility', 'visible');
    } else {
      this.thresLine?.attr('visibility', 'hidden');
    }
  }

  drawGrid(): void {
    this.grid!.x.call(this.axisCall.x
      .tickSize(-this.h))
      .selectAll('line')
      .attr('stroke', '#ddd')
      .attr('stroke-opacity', 0.6)
      .attr('fill', 'none');
    this.grid!.y.call(this.axisCall.y
      .tickSize(-this.w))
      .selectAll('line')
      .attr('stroke', '#ddd')
      .attr('stroke-opacity', 0.6)
      .attr('fill', 'none');
  }

  mergedPeaks(editPeakSt?: EditPeakState | null): Point2D[] {
    if (!editPeakSt) return this.dataPks;
    this.dataPks = PksEdit(this.dataPks, editPeakSt);
    return this.dataPks;
  }

  create({
    filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal,
    sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt,
  }: RectFocusRenderParams): void {
    this.svg = d3.select('.d3Svg');
    MountMainFrame(this, 'focus');
    MountClip(this);

    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal);
    MountCompass(this);

    this.axis = MountAxis(this);
    [this.thresLine] = MountThresLine(this, 'green');
    this.grid = MountGrid(this);
    this.ref = MountRef(this);
    this.bars = MountBars(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
  }

  update({
    filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal,
    sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt,
  }: RectFocusRenderParams): void {
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, decimal);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawBar();
      this.drawThres();
      this.drawGrid();
    }
    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
  }
}

export default RectFocus;
