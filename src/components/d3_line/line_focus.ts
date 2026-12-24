/* eslint-disable prefer-object-spread, no-mixed-operators */
import * as d3 from 'd3';
import type { D3Tip } from 'd3-tip';
import {
  InitScale, InitAxisCall, InitTip,
} from '../../helpers/init';
import {
  MountPath, MountGrid, MountAxis, MountAxisLabelX, MountAxisLabelY, MountRef,
  MountClip, MountMainFrame, MountTags, MountThresLine, MountComparePath,
} from '../../helpers/mount';
import MountBrush from '../../helpers/brush';
import { TfRescale, MountCompass } from '../../helpers/compass';
import {
  buildIntegrationBarData,
  drawIntegrationAUC,
  drawVisualSplitLinesForFocus,
  handleIntegrationClick,
  handleIntegrationMouseMove,
} from '../../helpers/integration_focus';
import type { IntegrationGroupEntry } from '../../helpers/integration_focus';
import type { IntegrationItem } from '../../helpers/integration';
import { clearIntegrationSplitPreview } from '../../helpers/integration_split';
import { PksEdit } from '../../helpers/converter';
import type { EditPeakState, Point2D } from '../../helpers/converter';
import { itgIdTag, mpyIdTag } from '../../helpers/focus';
import {
  calcArea,
} from '../../helpers/integration';
import { calcMpyCenter } from '../../helpers/multiplicity_calc';
import Format from '../../helpers/format';
import Cfg from '../../helpers/cfg';
import { LIST_LAYOUT } from '../../constants/list_layout';
import type { AnyRecord } from '../../types/index';

declare const InstallTrigger: unknown;

export interface LineChartPoint extends Point2D {
  k?: number;
}

interface MultiplicityEntry {
  xExtent: { xL: number; xU: number };
  [key: string]: any;
}

export interface LineFocusProps {
  W: number;
  H: number;
  clickUiTargetAct: (...args: any[]) => any;
  selectUiSweepAct: (...args: any[]) => any;
  scrollUiWheelAct: (...args: any[]) => any;
  splitIntegrationAct?: (...args: any[]) => any;
  addVisualSplitLineAct?: (...args: any[]) => any;
  removeVisualSplitLineAct?: (...args: any[]) => any;
  uiSt?: AnyRecord;
}

export interface LineFocusRenderParams {
  filterSeed: LineChartPoint[];
  filterPeak: Point2D[];
  tTrEndPts: LineChartPoint[];
  tSfPeaks: Point2D[];
  freq: boolean | number;
  comparisons?: AnyRecord[];
  editPeakSt: EditPeakState;
  layoutSt: string;
  integrationSt: AnyRecord;
  mtplySt: AnyRecord;
  sweepExtentSt?: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiSplitIntgSt: boolean;
  isUiVisualSplitIntgSt: boolean;
  isUiNoBrushSt: boolean;
  wavelength?: AnyRecord | null;
  uiSt?: AnyRecord;
  yInvertedSt?: boolean;
}

class LineFocus {
  jcampIdx: number;

  rootKlass: string;

  margin: { t: number; b: number; l: number; r: number };

  uiSt?: AnyRecord;

  graphIndex: number | undefined;

  w: number;

  h: number;

  clickUiTargetAct: (...args: any[]) => any;

  selectUiSweepAct: (...args: any[]) => any;

  scrollUiWheelAct: (...args: any[]) => any;

  splitIntegrationAct?: (...args: any[]) => any;

  addVisualSplitLineAct?: (...args: any[]) => any;

  removeVisualSplitLineAct?: (...args: any[]) => any;

  brush: d3.BrushBehavior<unknown>;

  brushX: d3.BrushBehavior<unknown>;

  axis: AnyRecord | null;

  path: d3.Selection<SVGPathElement, unknown, HTMLElement, any> | null;

  thresLineUp: d3.Selection<SVGPathElement, unknown, HTMLElement, any> | null;

  thresLineDw: d3.Selection<SVGPathElement, unknown, HTMLElement, any> | null;

  grid: AnyRecord | null;

  tags: AnyRecord | null;

  ref: d3.Selection<SVGGElement, unknown, HTMLElement, any> | null;

  ccPattern: AnyRecord | null;

  data: LineChartPoint[];

  dataPks: Point2D[];

  tTrEndPts: LineChartPoint[] | null;

  tSfPeaks: Point2D[] | null;

  root: any;

  svg: any;

  scales!: {
    x: d3.ScaleLinear<number, number>;
    y: d3.ScaleLinear<number, number>;
  };

  axisCall: {
    x: d3.Axis<d3.NumberValue>;
    y: d3.Axis<d3.NumberValue>;
  };

  pathCall: d3.Line<LineChartPoint> | null;

  tip: D3Tip | null;

  factor: number;

  currentExtent: AnyRecord | null;

  shouldUpdate: AnyRecord;

  freq: boolean | number;

  layout: string;

  isUiAddIntgSt: boolean;

  isUiSplitIntgSt: boolean;

  isUiVisualSplitIntgSt: boolean;

  integrationSplitTargets: AnyRecord | null;

  firstIntegrationPoint: AnyRecord | null;

  isFirefox: boolean;

  wavelength: AnyRecord | null | undefined;

  constructor(props: LineFocusProps) {
    const {
      W, H, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, uiSt,
      splitIntegrationAct, addVisualSplitLineAct, removeVisualSplitLineAct,
    } = props;

    this.jcampIdx = 0;
    this.rootKlass = '.d3Line';
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5,
    };
    this.uiSt = uiSt;
    this.graphIndex = uiSt?.zoom?.graphIndex;
    this.w = W - this.margin.l - this.margin.r;
    this.h = H - this.margin.t - this.margin.b;
    this.clickUiTargetAct = clickUiTargetAct;
    this.selectUiSweepAct = selectUiSweepAct;
    this.scrollUiWheelAct = scrollUiWheelAct;
    this.splitIntegrationAct = splitIntegrationAct;
    this.addVisualSplitLineAct = addVisualSplitLineAct;
    this.removeVisualSplitLineAct = removeVisualSplitLineAct;
    this.brush = d3.brush();
    this.brushX = d3.brushX();

    this.axis = null;
    this.path = null;
    this.thresLineUp = null;
    this.thresLineDw = null;
    this.grid = null;
    this.tags = null;
    this.ref = null;
    this.ccPattern = null;
    this.data = [];
    this.dataPks = [];
    this.tTrEndPts = null;
    this.tSfPeaks = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.freq = false;
    this.layout = LIST_LAYOUT.H1;
    this.isUiAddIntgSt = false;
    this.isUiSplitIntgSt = false;
    this.isUiVisualSplitIntgSt = false;
    this.integrationSplitTargets = null;
    this.firstIntegrationPoint = null;

    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawThres = this.drawThres.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.drawAUC = this.drawAUC.bind(this);
    this.drawPeaks = this.drawPeaks.bind(this);
    this.drawRef = this.drawRef.bind(this);
    this.drawInteg = this.drawInteg.bind(this);
    this.drawMtply = this.drawMtply.bind(this);
    this.drawComparisons = this.drawComparisons.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.onClickIntegrationTarget = this.onClickIntegrationTarget.bind(this);
    this.onIntegrationMouseMove = this.onIntegrationMouseMove.bind(this);
    this.clearSplitPreview = this.clearSplitPreview.bind(this);
    this.drawVisualSplitLines = this.drawVisualSplitLines.bind(this);
    this.mergedPeaks = this.mergedPeaks.bind(this);
    this.isFirefox = typeof InstallTrigger !== 'undefined';

    this.wavelength = null;
  }

  getShouldUpdate(nextEpSt: EditPeakState, nextItSt: AnyRecord, nextMySt: AnyRecord): void {
    const {
      prevXt, prevYt, prevEpSt, prevLySt, prevItSt, prevMySt,
      prevTePt, prevDtPk, prevSfPk, prevData,
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameEpSt = prevEpSt === nextEpSt;
    const sameLySt = prevLySt === this.layout;
    const sameItSt = prevItSt === nextItSt;
    const sameMySt = prevMySt === nextMySt;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameDtPk = prevDtPk === this.dataPks.length;
    const sameSfPk = prevSfPk === this.tSfPeaks
      || (
        Array.isArray(prevSfPk)
        && Array.isArray(this.tSfPeaks)
        && prevSfPk.length === this.tSfPeaks.length
        && prevSfPk.every((peak: Point2D, idx: number) => peak === this.tSfPeaks![idx])
      );
    const sameData = prevData === this.data.length;
    const sameRef = prevEpSt.prevOffset === nextEpSt.prevOffset;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY, sameEpSt, sameLySt, sameItSt, sameMySt, // eslint-disable-line
        sameTePt, sameDtPk, sameSfPk, sameData, sameRef, // eslint-disable-line
      },
    );
  }

  resetShouldUpdate(prevEpSt: EditPeakState, prevItSt: AnyRecord, prevMySt: AnyRecord): void {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevDtPk = this.dataPks.length;
    const prevSfPk = this.tSfPeaks;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt, prevYt, prevEpSt, prevLySt, prevItSt, prevMySt, // eslint-disable-line
        prevTePt, prevDtPk, prevSfPk, prevData, // eslint-disable-line
      },
    );
  }

  setTip(): void {
    this.tip = InitTip();
    this.root.call(this.tip);
  }

  setDataParams(
    data: LineChartPoint[],
    peaks: Point2D[],
    tTrEndPts: LineChartPoint[],
    tSfPeaks: Point2D[],
    freq: boolean | number,
    layout: string,
    wavelength?: AnyRecord | null,
  ): void {
    this.data = [...data];
    this.dataPks = [...peaks];
    this.tTrEndPts = tTrEndPts;
    this.tSfPeaks = tSfPeaks;
    this.freq = freq;
    this.layout = layout;
    this.wavelength = wavelength;
  }

  updatePathCall(xt: d3.ScaleLinear<number, number>, yt: d3.ScaleLinear<number, number>): void {
    this.pathCall = d3.line<LineChartPoint>()
      .x((d) => xt(d.x))
      .y((d) => yt(d.y));
  }

  setConfig(sweepExtentSt?: AnyRecord): void {
    // Domain Calculate
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };

    if (!xExtent || !yExtent) {
      const xes = (d3.extent(this.data, (d) => d.x) as [number, number]).sort((a, b) => a - b);
      xExtent = { xL: xes[0], xU: xes[1] };
      const btm = d3.min(this.data, (d) => d.y) as number;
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

  drawLine(): void {
    const { sameXY, sameRef, sameSfPk } = this.shouldUpdate;
    if (sameXY && sameRef && sameSfPk) return;

    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.path?.attr('d', this.pathCall!(this.data));
  }

  drawThres(): void {
    if (this.tTrEndPts && this.tTrEndPts.length > 0) {
      this.thresLineUp?.attr('d', this.pathCall!(this.tTrEndPts));
      this.thresLineUp?.attr('visibility', 'visible');
      const [left, right] = this.tTrEndPts;
      const dwMirrorEndPts = [
        Object.assign({}, left, { y: -left.y }),
        Object.assign({}, right, { y: -right.y }),
      ];
      this.thresLineDw?.attr('d', this.pathCall!(dwMirrorEndPts));
      this.thresLineDw?.attr('visibility', 'visible');
    } else {
      this.thresLineUp?.attr('visibility', 'hidden');
      this.thresLineDw?.attr('visibility', 'hidden');
    }
  }

  drawGrid(): void {
    const { sameXY, sameSfPk } = this.shouldUpdate;
    if (sameXY && sameSfPk) return;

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

  onClickTarget(event: any, data: AnyRecord): void {
    event.stopPropagation();
    event.preventDefault();
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak);
  }

  clearSplitPreview(): void {
    clearIntegrationSplitPreview(this);
  }

  onIntegrationMouseMove(event: any, data: AnyRecord, shift: number, ignoreRef: boolean): void {
    handleIntegrationMouseMove(this, event, data, shift, ignoreRef);
  }

  onClickIntegrationTarget(event: any, data: AnyRecord): void {
    handleIntegrationClick(this, event, data, (clickEvent, clickData) => {
      this.onClickTarget(clickEvent, clickData);
    });
  }

  drawVisualSplitLines(stack: IntegrationItem[], shift: number, ignoreRef: boolean): void {
    drawVisualSplitLinesForFocus(this, stack, shift, ignoreRef);
  }

  drawAUC(stack: IntegrationItem[], shift = 0): void {
    drawIntegrationAUC(this, stack, shift);
  }

  mergedPeaks(editPeakSt?: EditPeakState | null): Point2D[] {
    if (!editPeakSt) return this.dataPks;
    this.dataPks = PksEdit(this.dataPks, editPeakSt);
    return this.dataPks;
  }

  drawPeaks(editPeakSt?: EditPeakState | null): void {
    const {
      sameXY, sameEpSt, sameDtPk, sameSfPk,
    } = this.shouldUpdate;

    if (!Format.isCyclicVoltaLayout(this.layout)
    && sameXY && sameEpSt && sameDtPk && sameSfPk) return;

    // rescale for zoom
    const { xt, yt } = TfRescale(this);
    const dPks = this.mergedPeaks(editPeakSt);

    const mpp = this.tags!.pPath.selectAll('path').data(dPks);
    mpp.exit()
      .attr('class', 'exit')
      .remove();
    const clearPeakLabels = () => {
      const bpTxt = this.tags!.bpTxt.selectAll('text').data([]);
      bpTxt.exit()
        .attr('class', 'exit')
        .remove();
    };

    const linePath: Point2D[] = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 },
    ];
    // const faktor = layoutSt === LIST_LAYOUT.IR ? -1 : 1;
    const lineSymbol = d3.line<Point2D>()
      .x((d) => d.x)
      .y((d) => d.y)(linePath);

    mpp.enter()
      .append('path')
      .attr('d', lineSymbol)
      .attr('class', 'enter-peak')
      .attr('fill', 'red')
      .attr('stroke', 'pink')
      .attr('stroke-width', 3)
      .attr('stroke-opacity', 0.0)
      .merge(mpp)
      .attr('id', (d: Point2D) => `mpp${Math.round(1000 * d.x)}`)
      .attr('transform', (d: Point2D) => `translate(${xt(d.x)}, ${yt(d.y)})`)
      .on('mouseover', (event: any, d: Point2D) => {
        d3.select(`#mpp${Math.round(1000 * d.x)}`)
          .attr('stroke-opacity', '1.0');
        d3.select(`#bpt${Math.round(1000 * d.x)}`)
          .style('fill', 'blue');
        const tipParams = { d, layout: this.layout };
        this.tip?.show(tipParams, event.target);
      })
      .on('mouseout', (event: any, d: Point2D) => {
        d3.select(`#mpp${Math.round(1000 * d.x)}`)
          .attr('stroke-opacity', '0.0');
        d3.select(`#bpt${Math.round(1000 * d.x)}`)
          .style('fill', 'red');
        const tipParams = { d, layout: this.layout };
        this.tip?.hide(tipParams, event.target);
      })
      .on('click', (event: any, d: Point2D) => this.onClickTarget(event, d));

    const ignoreRef = Format.isHplcUvVisLayout(this.layout);
    if (ignoreRef) {
      const bpTxt = this.tags!.bpTxt.selectAll('text').data(dPks);
      bpTxt.exit()
        .attr('class', 'exit')
        .remove();

      bpTxt.enter()
        .append('text')
        .attr('class', 'peak-text')
        .attr('font-family', 'Helvetica')
        .style('font-size', '12px')
        .attr('fill', '#228B22')
        .style('text-anchor', 'middle')
        .merge(bpTxt)
        .attr('id', (d: Point2D) => `mpp${Math.round(1000 * d.x)}`)
        .text((d: Point2D) => d.x.toFixed(2))
        .attr('transform', (d: Point2D) => `translate(${xt(d.x)}, ${yt(d.y) - 25})`)
        .on('click', (event: any, d: Point2D) => this.onClickTarget(event, d));
    } else {
      // Only HPLC labels its peaks: clear what an HPLC spectrum before this one drew.
      clearPeakLabels();
    }
  }

  drawInteg(integrationState: AnyRecord): void {
    const {
      sameXY, sameLySt, sameItSt, sameData,
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameItSt && sameData) return;

    const clearIntegralPaths = () => {
      const empty: AnyRecord[] = [];
      const igbp = this.tags!.igbPath.selectAll('path').data(empty);
      igbp.exit()
        .attr('class', 'exit')
        .remove();
      const igcp = this.tags!.igcPath.selectAll('path').data(empty);
      igcp.exit()
        .attr('class', 'exit')
        .remove();
      const igtp = this.tags!.igtPath.selectAll('text').data(empty);
      igtp.exit()
        .attr('class', 'exit')
        .remove();
    };
    const clearAUC = () => {
      const auc = this.tags!.aucPath.selectAll('path').data([]);
      auc.exit()
        .attr('class', 'exit')
        .remove();
    };

    const { selectedIdx, integrations } = integrationState;
    const selectedIntegration = integrations[selectedIdx];
    if (selectedIntegration === false || selectedIntegration === undefined) {
      clearIntegralPaths();
      clearAUC();
      return;
    }

    const {
      stack, refArea, refFactor, shift,
    } = selectedIntegration;

    const isDisable = Cfg.btnCmdIntg(this.layout);
    const ignoreRef = Format.isHplcUvVisLayout(this.layout);
    const itgs: IntegrationItem[] = isDisable ? [] : stack;
    const { showIntegSplit, igBarData } = buildIntegrationBarData(this.layout, itgs);
    Object.assign(this, {
      integrationSplitTargets: { stack: itgs, shift, ignoreRef },
    });

    const igbp = this.tags!.igbPath.selectAll('path').data(igBarData);
    igbp.exit()
      .attr('class', 'exit')
      .remove();
    const igcp = this.tags!.igcPath.selectAll('path').data(igBarData);
    igcp.exit()
      .attr('class', 'exit')
      .remove();

    const igtp = this.tags!.igtPath.selectAll('text').data(itgs);
    igtp.exit()
      .attr('class', 'exit')
      .remove();

    if (itgs.length === 0 || isDisable) {
      clearIntegralPaths();
      clearAUC();
      this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
      return;
    }

    // HPLC shows areas under the curve and NMR shows integral bars: clear the other kind,
    // which a spectrum of the other layout may have drawn.
    if (ignoreRef) {
      clearIntegralPaths();
      this.drawAUC(stack, shift);
    } else {
      clearAUC();
      // rescale for zoom
      const { xt } = TfRescale(this);

      const dh = 50;
      const integBar = (data: IntegrationItem | IntegrationGroupEntry) => (
        d3.line()([
          [xt(data.xL - shift), dh],
          [xt(data.xL - shift), dh - 10],
          [xt(data.xL - shift), dh - 5],
          [xt(data.xU - shift), dh - 5],
          [xt(data.xU - shift), dh - 10],
          [xt(data.xU - shift), dh],
        ])
      );

      igbp.enter()
        .append('path')
        .attr('class', 'igbp')
        .attr('fill', 'none')
        .attr('stroke', '#228B22')
        .attr('stroke-width', 2)
        .merge(igbp)
        .attr('id', (d: IntegrationItem | IntegrationGroupEntry) => `igbp${itgIdTag(d)}`)
        .attr('d', (d: IntegrationItem | IntegrationGroupEntry) => integBar(d))
        .on('mouseover', (event: any, d: IntegrationItem | IntegrationGroupEntry) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: IntegrationItem | IntegrationGroupEntry) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', '#228B22');
          if (showIntegSplit) this.clearSplitPreview();
        })
        .on('mousemove', showIntegSplit
          ? (event: any, d: AnyRecord) => this.onIntegrationMouseMove(event, d, shift, ignoreRef)
          : null)
        .on('click', (event: any, d: AnyRecord) => this.onClickIntegrationTarget(event, d));

      const integCurve = (border: IntegrationItem | IntegrationGroupEntry) => {
        const { xL, xU } = border;
        const [nXL, nXU] = [xL - shift, xU - shift];
        const ps = this.data.filter((d) => d.x > nXL && d.x < nXU);
        const kMax = this.data[this.data.length - 1].k as number;
        if (!ps[0]) return null;
        const kRef = ps[0].k as number;
        if (!this.reverseXAxis(this.layout)) {
          return d3.line<LineChartPoint>()
            .x((d) => xt(d.x))
            .y((d) => 100 - (kRef - (d.k as number)) * 400 / kMax)(ps);
        }
        return d3.line<LineChartPoint>()
          .x((d) => xt(d.x))
          .y((d) => 300 - ((d.k as number) - kRef) * 400 / kMax)(ps);
      };

      igcp.enter()
        .append('path')
        .attr('class', 'igcp')
        .attr('fill', 'none')
        .attr('stroke', '#228B22')
        .attr('stroke-width', 2)
        .merge(igcp)
        .attr('id', (d: IntegrationItem | IntegrationGroupEntry) => `igbc${itgIdTag(d)}`)
        .attr('d', (d: IntegrationItem | IntegrationGroupEntry) => integCurve(d))
        .on('mouseover', (event: any, d: IntegrationItem | IntegrationGroupEntry) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: IntegrationItem | IntegrationGroupEntry) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', '#228B22');
          if (showIntegSplit) this.clearSplitPreview();
        })
        .on('mousemove', showIntegSplit
          ? (event: any, d: AnyRecord) => this.onIntegrationMouseMove(event, d, shift, ignoreRef)
          : null)
        .on('click', (event: any, d: AnyRecord) => this.onClickIntegrationTarget(event, d));

      igtp.enter()
        .append('text')
        .attr('class', 'igtp')
        .attr('font-family', 'Helvetica')
        .style('font-size', '12px')
        .attr('fill', '#228B22')
        .style('text-anchor', 'middle')
        .merge(igtp)
        .attr('id', (d: IntegrationItem) => `igtp${itgIdTag(d)}`)
        .text((d: IntegrationItem) => calcArea(d, refArea, refFactor, ignoreRef))
        .attr('transform', (d: IntegrationItem) => `translate(${xt((d.xL + d.xU) / 2 - shift)}, ${dh - 12})`)
        .on('mouseover', (event: any, d: IntegrationItem) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: IntegrationItem) => {
          d3.select(`#igbp${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d)}`)
            .style('fill', '#228B22');
          if (showIntegSplit) this.clearSplitPreview();
        })
        .on('mousemove', showIntegSplit
          ? (event: any, d: AnyRecord) => this.onIntegrationMouseMove(event, d, shift, ignoreRef)
          : null)
        .on('click', (event: any, d: AnyRecord) => this.onClickIntegrationTarget(event, d));
    }
    this.drawVisualSplitLines(showIntegSplit ? itgs : [], shift, ignoreRef);
  }

  clearMtply(): void {
    // Nothing to draw: still empty the layers, or the previous spectrum's multiplets stay drawn.
    this.tags!.mpybPath.selectAll('path').remove();
    this.tags!.mpyt1Path.selectAll('text').remove();
    this.tags!.mpyt2Path.selectAll('text').remove();
    this.tags!.mpypPath.selectAll('path').remove();
  }

  drawMtply(mtplySt: AnyRecord): void {
    const { sameXY, sameLySt, sameMySt } = this.shouldUpdate;
    if (sameXY && sameLySt && sameMySt) return;

    const { selectedIdx, multiplicities = [] } = mtplySt || {};
    const selectedMulti = multiplicities[selectedIdx] || {};

    const isDisable = Cfg.btnCmdMpy(this.layout);
    const hasMpy = !isDisable && selectedMulti?.stack?.length > 0;
    const stack: AnyRecord[] = hasMpy ? selectedMulti.stack : [];
    const smExtext = hasMpy ? selectedMulti.smExtext : false;
    const shift: number = hasMpy ? selectedMulti.shift : 0;
    const hasValidExtent = (extent: AnyRecord | null | undefined): boolean => (
      !!extent
      && Number.isFinite(extent.xL)
      && Number.isFinite(extent.xU)
    );
    const mpys: MultiplicityEntry[] = stack.filter((m): m is MultiplicityEntry => (
      hasValidExtent(m?.xExtent)
    ));
    if (mpys.length === 0 || isDisable) {
      this.clearMtply();
      return;
    }
    const activeExtent = hasValidExtent(smExtext) ? smExtext : mpys[0].xExtent;
    // rescale for zoom
    const { xt } = TfRescale(this);

    const mpyb = this.tags!.mpybPath.selectAll('path').data(mpys);
    mpyb.exit()
      .attr('class', 'exit')
      .remove();
    const mpyt1 = this.tags!.mpyt1Path.selectAll('text').data(mpys);
    mpyt1.exit()
      .attr('class', 'exit')
      .remove();
    const mpyt2 = this.tags!.mpyt2Path.selectAll('text').data(mpys);
    mpyt2.exit()
      .attr('class', 'exit')
      .remove();
    const nestedPeaks: MultiplicityEntry[][] = mpys.map((m) => {
      const { peaks, xExtent } = m;
      const safePeaks: AnyRecord[] = Array.isArray(peaks) ? peaks : [];
      return safePeaks
        .filter((p) => Number.isFinite(p?.x) && Number.isFinite(p?.y))
        .map((p) => Object.assign({}, p, { xExtent }));
    });
    const mPeaks: MultiplicityEntry[] = ([] as MultiplicityEntry[]).concat(...nestedPeaks);
    const mpyp = this.tags!.mpypPath.selectAll('path').data(mPeaks);
    mpyp.exit()
      .attr('class', 'exit')
      .remove();

    const height = this.h;
    const dh = Math.abs(0.06 * height);
    const mpyBar = (data: MultiplicityEntry) => (
      d3.line()([
        [xt(data.xExtent.xL - shift), height - dh],
        [xt(data.xExtent.xL - shift), height - dh - 10],
        [xt(data.xExtent.xL - shift), height - dh - 5],
        [xt(data.xExtent.xU - shift), height - dh - 5],
        [xt(data.xExtent.xU - shift), height - dh - 10],
        [xt(data.xExtent.xU - shift), height - dh],
      ])
    );

    const mpyColor = (d: MultiplicityEntry): string => {
      const { xL, xU } = d.xExtent;
      return (activeExtent.xL === xL && activeExtent.xU === xU) ? 'purple' : '#DA70D6';
    };

    mpyb.enter()
      .append('path')
      .attr('class', 'mpyb')
      .attr('fill', 'none')
      .attr('stroke-width', 2)
      .merge(mpyb)
      .attr('stroke', (d: MultiplicityEntry) => mpyColor(d))
      .attr('id', (d: MultiplicityEntry) => `mpyb${mpyIdTag(d)}`)
      .attr('d', (d: MultiplicityEntry) => mpyBar(d))
      .on('mouseover', (event: any, d: MultiplicityEntry) => {
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
      })
      .on('mouseout', (event: any, d: MultiplicityEntry) => {
        const dColor = mpyColor(d);
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', dColor);
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', dColor);
      })
      .on('click', (event: any, d: MultiplicityEntry) => this.onClickTarget(event, d));

    mpyt1.enter()
      .append('text')
      .attr('class', 'mpyt1')
      .attr('font-family', 'Helvetica')
      .style('font-size', '12px')
      .style('text-anchor', 'middle')
      .merge(mpyt1)
      .attr('fill', (d: MultiplicityEntry) => mpyColor(d))
      .attr('id', (d: MultiplicityEntry) => `mpyt1${mpyIdTag(d)}`)
      .text((d: MultiplicityEntry) => `${calcMpyCenter(d.peaks, shift, d.mpyType).toFixed(3)}`)
      .attr('transform', (d: MultiplicityEntry) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 12})`)
      .on('mouseover', (event: any, d: MultiplicityEntry) => {
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
      })
      .on('mouseout', (event: any, d: MultiplicityEntry) => {
        const dColor = mpyColor(d);
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', dColor);
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', dColor);
      })
      .on('click', (event: any, d: MultiplicityEntry) => this.onClickTarget(event, d));

    mpyt2.enter()
      .append('text')
      .attr('class', 'mpyt2')
      .attr('font-family', 'Helvetica')
      .style('font-size', '12px')
      .style('text-anchor', 'middle')
      .merge(mpyt2)
      .attr('fill', (d: MultiplicityEntry) => mpyColor(d))
      .attr('id', (d: MultiplicityEntry) => `mpyt2${mpyIdTag(d)}`)
      .text((d: MultiplicityEntry) => `(${d.mpyType})`)
      .attr('transform', (d: MultiplicityEntry) => `translate(${xt((d.xExtent.xL + d.xExtent.xU) / 2 - shift)}, ${height - dh + 24})`)
      .on('mouseover', (event: any, d: MultiplicityEntry) => {
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
      })
      .on('mouseout', (event: any, d: MultiplicityEntry) => {
        const dColor = mpyColor(d);
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', dColor);
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', dColor);
      })
      .on('click', (event: any, d: MultiplicityEntry) => this.onClickTarget(event, d));

    const mpypH = height - dh;
    const mpypPath = (pk: MultiplicityEntry): Point2D[] => (
      [
        { x: xt(pk.x - shift) - 0.5, y: mpypH - 5 },
        { x: xt(pk.x - shift) - 0.5, y: mpypH - 20 },
        { x: xt(pk.x - shift) + 0.5, y: mpypH - 20 },
        { x: xt(pk.x - shift) + 0.5, y: mpypH - 5 },
      ]
    );
    // const faktor = layoutSt === LIST_LAYOUT.IR ? -1 : 1;
    const lineSymbol = d3.line<Point2D>()
      .x((d) => d.x)
      .y((d) => d.y);

    mpyp.enter()
      .append('path')
      .attr('class', 'mpyp')
      .attr('fill', 'none')
      .merge(mpyp)
      .attr('stroke', (d: MultiplicityEntry) => mpyColor(d))
      .attr('d', (d: MultiplicityEntry) => lineSymbol(mpypPath(d)))
      .attr('id', (d: MultiplicityEntry) => `mpyp${mpyIdTag(d)}`)
      .on('mouseover', (event: any, d: MultiplicityEntry) => {
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', 'blue');
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', 'blue');
      })
      .on('mouseout', (event: any, d: MultiplicityEntry) => {
        const dColor = mpyColor(d);
        d3.selectAll(`#mpyb${mpyIdTag(d)}`)
          .attr('stroke', dColor);
        d3.selectAll(`#mpyt1${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyt2${mpyIdTag(d)}`)
          .style('fill', dColor);
        d3.selectAll(`#mpyp${mpyIdTag(d)}`)
          .attr('stroke', dColor);
      })
      .on('click', (event: any, d: MultiplicityEntry) => this.onClickTarget(event, d));
  }

  drawRef(): void {
    // rescale for zoom
    const { xt, yt } = TfRescale(this);

    const ccp = this.ref!.selectAll('path')
      .data(this.tSfPeaks || []);

    ccp.exit()
      .attr('class', 'exit')
      .remove();

    const linePath: Point2D[] = [
      { x: -0.5, y: 10 },
      { x: -4, y: -20 },
      { x: 4, y: -20 },
      { x: 0.5, y: 10 },
    ];
    const faktor = Format.isIrLayout(this.layout) ? -1 : 1;
    const lineSymbol = d3.line<Point2D>()
      .x((d) => d.x)
      .y((d) => faktor * d.y)(linePath);

    ccp.enter()
      .append('path')
      .attr('d', lineSymbol)
      .attr('class', 'enter-ref')
      .attr('fill', 'green')
      .attr('fill-opacity', 0.8)
      .merge(ccp as any)
      .attr('transform', (d: Point2D) => `translate(${xt(d.x)}, ${yt(d.y)})`);
  }

  drawComparisons(comparisons?: AnyRecord[] | null): null {
    d3.selectAll('.line-clip-compare').remove();
    if (!comparisons) return null;
    comparisons.forEach((c, idx) => {
      if (!c.show) return;
      const path = MountComparePath(this, Format.compareColors(idx), String(idx)); // #D5D8DC
      path.attr('d', this.pathCall!(c.data));
    });
    return null;
  }

  reverseXAxis(layoutSt: string): boolean {
    return !Format.isNonReversedXLayout(layoutSt);
  }

  create({
    filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, comparisons,
    editPeakSt, layoutSt, integrationSt, mtplySt,
    sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
    wavelength, uiSt, yInvertedSt = false,
  }: LineFocusRenderParams): void {
    this.uiSt = uiSt;
    this.graphIndex = uiSt?.zoom?.graphIndex;
    this.svg = d3.select('.d3Svg');
    MountMainFrame(this, 'focus');
    MountClip(this);

    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.setTip();
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, layoutSt, wavelength);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();
    MountCompass(this);

    this.axis = MountAxis(this);
    this.path = MountPath(this, 'steelblue');
    [this.thresLineUp, this.thresLineDw] = MountThresLine(this, 'green');
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    this.ref = MountRef(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawRef();
      this.drawPeaks(editPeakSt);
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
      this.drawComparisons(comparisons);
    }
    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(editPeakSt, integrationSt, mtplySt);
  }

  update({
    filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, comparisons,
    editPeakSt, layoutSt, integrationSt, mtplySt, uiSt,
    sweepExtentSt, isUiAddIntgSt, isUiSplitIntgSt, isUiVisualSplitIntgSt, isUiNoBrushSt,
    wavelength, yInvertedSt = false,
  }: LineFocusRenderParams): void {
    this.uiSt = uiSt;
    this.graphIndex = uiSt?.zoom?.graphIndex;
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = InitScale(this, this.reverseXAxis(layoutSt), yInvertedSt);
    this.setDataParams(filterSeed, filterPeak, tTrEndPts, tSfPeaks, freq, layoutSt, wavelength);
    Object.assign(this, { isUiSplitIntgSt, isUiVisualSplitIntgSt });
    if (!isUiSplitIntgSt && !isUiVisualSplitIntgSt) this.clearSplitPreview();

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate(editPeakSt, integrationSt, mtplySt);
      this.drawLine();
      this.drawThres();
      this.drawGrid();
      this.drawRef();
      this.drawPeaks(editPeakSt);
      this.drawInteg(integrationSt);
      this.drawMtply(mtplySt);
      this.drawComparisons(comparisons);
    }
    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(editPeakSt, integrationSt, mtplySt);
  }
}

export default LineFocus;
