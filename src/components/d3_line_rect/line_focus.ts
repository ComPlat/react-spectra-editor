/* eslint-disable prefer-object-spread, no-mixed-operators */
import * as d3 from 'd3';
import type { D3Tip } from 'd3-tip';
import {
  InitScale, InitAxisCall, InitTip,
} from '../../helpers/init';
import {
  MountPath, MountGrid, MountAxis, MountAxisLabelX, MountAxisLabelY,
  MountClip, MountMainFrame, MountTags,
} from '../../helpers/mount';
import MountBrush from '../../helpers/brush';
import { TfRescale, MountCompass } from '../../helpers/compass';
import { LIST_LAYOUT } from '../../constants/list_layout';
import { LIST_ROOT_SVG_GRAPH } from '../../constants/list_graph';
import { calcSlope } from '../../helpers/calc';
import { itgIdTag } from '../../helpers/focus';
import Cfg from '../../helpers/cfg';
import Format from '../../helpers/format';
import { calcArea } from '../../helpers/integration';
import { LIST_UI_SWEEP_TYPE } from '../../constants/list_ui';
import { resolveXExtent, resolveYExtent } from '../../helpers/resolve_extent';
import type { Point2D } from '../../helpers/converter';
import type { AnyRecord } from '../../types/index';

declare const InstallTrigger: unknown;

export interface LcmsLineChartPoint extends Point2D {
  k?: number;
}

export interface LcmsLineFocusProps {
  W: number;
  H: number;
  clickUiTargetAct: (...args: any[]) => any;
  selectUiSweepAct: (...args: any[]) => any;
  scrollUiWheelAct: (...args: any[]) => any;
  graphIndex?: number;
  uiSt?: AnyRecord;
  uvvisEntities?: AnyRecord[];
}

export interface LcmsLineFocusRenderParams {
  filterSeed: LcmsLineChartPoint[];
  filterPeak?: Point2D[];
  tTrEndPts: LcmsLineChartPoint[];
  layoutSt: string;
  sweepExtentSt?: AnyRecord;
  isUiAddIntgSt: boolean;
  isUiNoBrushSt: boolean;
  hplcMsSt?: AnyRecord;
  integrationSt?: AnyRecord;
  editPeakSt?: AnyRecord;
  uiSt?: AnyRecord;
}

class LineFocus {
  graphIndex: number | undefined;

  uiSt?: AnyRecord;

  rootKlass: string;

  margin: { t: number; b: number; l: number; r: number };

  w: number;

  h: number;

  clickUiTargetAct: (...args: any[]) => any;

  selectUiSweepAct: (...args: any[]) => any;

  scrollUiWheelAct: (...args: any[]) => any;

  brush: d3.BrushBehavior<unknown>;

  brushX: d3.BrushBehavior<unknown>;

  axis: AnyRecord | null;

  path: d3.Selection<SVGPathElement, unknown, HTMLElement, any> | null;

  grid: AnyRecord | null;

  tags: AnyRecord | null;

  data: LcmsLineChartPoint[];

  tTrEndPts: LcmsLineChartPoint[] | null;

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

  pathCall: d3.Line<LcmsLineChartPoint> | null;

  tip: D3Tip | null;

  factor: number;

  currentExtent: AnyRecord | null;

  shouldUpdate: AnyRecord;

  layout: string;

  editPeakSt?: AnyRecord;

  xOnlyBrush?: boolean;

  isFirefox: boolean;

  constructor(props: LcmsLineFocusProps) {
    const {
      W, H, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, graphIndex, uiSt,
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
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
    this.brushX = d3.brushX();

    this.axis = null;
    this.path = null;
    this.grid = null;
    this.tags = null;
    this.data = [];
    this.tTrEndPts = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = LIST_LAYOUT.H1;

    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.drawAUC = this.drawAUC.bind(this);
    this.drawInteg = this.drawInteg.bind(this);
    this.isFirefox = typeof InstallTrigger !== 'undefined';
  }

  getShouldUpdate(hplcMsSt?: AnyRecord): void {
    const {
      prevXt, prevYt, prevLySt, prevItSt,
      prevTePt, prevData, prevDataSig, prevIntegrationSig, prevSpectrumKey,
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const currentSpectrum = hplcMsSt?.uvvis?.currentSpectrum;
    const sameItSt = prevItSt === currentSpectrum?.integrations?.length;
    const sameData = prevData === this.data.length;
    const firstPt = this.data[0];
    const lastPt = this.data[this.data.length - 1];
    const dataSig = `${this.data.length}-${firstPt?.y ?? ''}-${lastPt?.y ?? ''}`;
    const sameDataSig = prevDataSig === dataSig;
    const spectrumKey = currentSpectrum?.pageValue ?? hplcMsSt?.uvvis?.selectedWaveLength ?? '';
    const sameSpectrumKey = prevSpectrumKey === spectrumKey;
    const integrations = currentSpectrum?.integrations || [];
    const firstIntegration = integrations[0];
    const lastIntegration = integrations[integrations.length - 1];
    const integrationSig = `${integrations.length}-${firstIntegration?.xL ?? ''}-${firstIntegration?.xU ?? ''}-${lastIntegration?.xL ?? ''}-${lastIntegration?.xU ?? ''}-${currentSpectrum?.refArea ?? ''}-${currentSpectrum?.refFactor ?? ''}`;
    const sameIntegrationSig = prevIntegrationSig === integrationSig;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY, sameLySt, // eslint-disable-line
        sameTePt, sameData, sameItSt, sameDataSig, sameIntegrationSig, sameSpectrumKey, // eslint-disable-line
        dataSig, integrationSig, spectrumKey, // eslint-disable-line
      },
    );
  }

  resetShouldUpdate(hplcMsSt?: AnyRecord): void {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    const currentSpectrum = hplcMsSt?.uvvis?.currentSpectrum;
    const prevItSt = currentSpectrum?.integrations?.length;
    const firstPt = this.data[0];
    const lastPt = this.data[this.data.length - 1];
    const prevDataSig = `${this.data.length}-${firstPt?.y ?? ''}-${lastPt?.y ?? ''}`;
    const spectrumKey = currentSpectrum?.pageValue ?? hplcMsSt?.uvvis?.selectedWaveLength ?? '';
    const integrations = currentSpectrum?.integrations || [];
    const firstIntegration = integrations[0];
    const lastIntegration = integrations[integrations.length - 1];
    const prevIntegrationSig = `${integrations.length}-${firstIntegration?.xL ?? ''}-${firstIntegration?.xU ?? ''}-${lastIntegration?.xL ?? ''}-${lastIntegration?.xU ?? ''}-${currentSpectrum?.refArea ?? ''}-${currentSpectrum?.refFactor ?? ''}`;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt, prevYt, prevLySt, // eslint-disable-line
        prevTePt, prevData, prevItSt, prevDataSig, prevIntegrationSig, prevSpectrumKey: spectrumKey, // eslint-disable-line
      },
    );
  }

  setTip(): void {
    this.tip = InitTip();
    this.root.call(this.tip);
  }

  setDataParams(
    data: LcmsLineChartPoint[],
    tTrEndPts: LcmsLineChartPoint[],
    layout?: string,
    editPeakSt?: AnyRecord,
  ): void {
    this.data = [...data];
    this.tTrEndPts = tTrEndPts;
    if (layout) {
      this.layout = layout;
    }
    this.editPeakSt = editPeakSt;
    this.xOnlyBrush = this.layout === LIST_LAYOUT.LC_MS;
  }

  updatePathCall(xt: d3.ScaleLinear<number, number>, yt: d3.ScaleLinear<number, number>): void {
    this.pathCall = d3.line<LcmsLineChartPoint>()
      .x((d) => xt(d.x))
      .y((d) => yt(d.y));
  }

  setConfig(sweepExtentSt?: AnyRecord): void {
    // Domain Calculate
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };

    if (!xExtent) {
      xExtent = resolveXExtent(this.data, (d) => d.x);
    }
    if (!yExtent) {
      yExtent = resolveYExtent(this.data, (d) => d.y, this.factor);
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
    if (!this.path) return;

    const { sameXY, sameDataSig } = this.shouldUpdate;
    if (sameXY && sameDataSig) return;

    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.path.attr('d', this.pathCall!(this.data));
  }

  drawGrid(): void {
    const { sameXY } = this.shouldUpdate;
    if (sameXY || !this.grid || !this.axisCall) return;

    if (this.grid.x && this.axisCall.x) {
      this.grid.x.call(this.axisCall.x
        .tickSize(-this.h))
        .selectAll('line')
        .attr('stroke', '#ddd')
        .attr('stroke-opacity', 0.6)
        .attr('fill', 'none');
    }

    if (this.grid.y && this.axisCall.y) {
      this.grid.y.call(this.axisCall.y
        .tickSize(-this.w))
        .selectAll('line')
        .attr('stroke', '#ddd')
        .attr('stroke-opacity', 0.6)
        .attr('fill', 'none');
    }
  }

  drawPageMarker(hplcMsSt?: AnyRecord): void {
    if (!this.root || !Format.isLCMsLayout(this.layout)) return;
    const currentPageValue = hplcMsSt?.tic?.currentPageValue;
    const hasValue = Number.isFinite(currentPageValue);
    const marker = this.root.selectAll('.uvvis-page-marker')
      .data(hasValue ? [currentPageValue] : []);
    marker.exit().remove();

    if (!hasValue) return;
    const { xt } = TfRescale(this);
    marker.enter()
      .append('line')
      .attr('class', 'uvvis-page-marker')
      .attr('stroke', 'red')
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.8)
      .merge(marker)
      .attr('x1', xt(currentPageValue))
      .attr('x2', xt(currentPageValue))
      .attr('y1', 0)
      .attr('y2', this.h);
  }

  onClickTarget(event: any, data: AnyRecord): void {
    event.stopPropagation();
    event.preventDefault();
    if (
      Format.isLCMsLayout(this.layout)
      && this.graphIndex === 0
      && this.uiSt?.sweepType === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT
    ) {
      return;
    }
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak);
  }

  drawAUC(stack: AnyRecord[]): void {
    const { xt, yt } = TfRescale(this);
    const auc = this.tags!.aucPath
      .selectAll('path')
      .data(stack, (d: AnyRecord) => itgIdTag(d as any));

    auc.exit()
      .attr('class', 'exit')
      .remove();

    const integCurve = (border: AnyRecord): string | null => {
      const { xL, xU } = border.xExtent;
      const ps = this.data.filter((d) => d.x > xL && d.x < xU);
      if (!ps[0]) return null;

      const point1 = ps[0];
      const point2 = ps[ps.length - 1];
      const slope = calcSlope(point1.x, point1.y, point2.x, point2.y);
      let lastDY = point1.y;

      return d3.area<LcmsLineChartPoint>()
        .x((d) => xt(d.x))
        .y0((d, index) => {
          if (index > 0) {
            const lastD = ps[index - 1];
            const y = slope * (d.x - lastD.x) + lastDY;
            lastDY = y;
            return yt(y);
          }
          return yt(0);
        })
        .y1((d) => yt(d.y))(ps);
    };

    auc.enter()
      .append('path')
      .attr('class', 'auc')
      .attr('fill', 'red')
      .attr('stroke', 'none')
      .attr('fill-opacity', 0.2)
      .attr('stroke-width', 2)
      .merge(auc)
      .attr('d', (d: AnyRecord) => integCurve(d))
      .attr('id', (d: AnyRecord) => `auc${itgIdTag(d as any)}`)
      .on('mouseover', function handleAucMouseover(this: SVGPathElement) {
        d3.select(this)
          .attr('stroke', 'blue')
          .style('fill', 'blue');
      })
      .on('mouseout', function handleAucMouseout(this: SVGPathElement) {
        d3.select(this)
          .attr('stroke', 'none')
          .style('fill', 'red')
          .style('fill-opacity', 0.2);
      })
      .on('click', (event: any, d: AnyRecord) => this.onClickTarget(event, d));
  }

  drawInteg(hplcMsSt?: AnyRecord): void {
    if (!this.tags || !this.tags.igbPath || !this.tags.igcPath || !this.tags.igtPath) return;
    const {
      sameXY, sameLySt, sameItSt, sameData, sameIntegrationSig, sameSpectrumKey,
    } = this.shouldUpdate;
    if (sameXY && sameLySt && sameItSt && sameData && sameIntegrationSig && sameSpectrumKey) return;

    const isDisable = Cfg.btnCmdIntg(this.layout);
    const ignoreRef = Format.isLCMsLayout(this.layout);

    const currentSpectrum = hplcMsSt?.uvvis?.currentSpectrum;
    const currentIntegrations: AnyRecord[] = currentSpectrum?.integrations || [];
    const currentRefArea = currentSpectrum?.refArea || 0;
    const currentRefFactor = currentSpectrum?.refFactor || 1;
    const igbp = this.tags.igbPath.selectAll('path').data(currentIntegrations, (d: AnyRecord) => itgIdTag(d as any));
    igbp.exit()
      .attr('class', 'exit')
      .remove();
    const igcp = this.tags.igcPath.selectAll('path').data(currentIntegrations, (d: AnyRecord) => itgIdTag(d as any));
    igcp.exit()
      .attr('class', 'exit')
      .remove();

    const igtp = this.tags.igtPath.selectAll('text').data(currentIntegrations, (d: AnyRecord) => itgIdTag(d as any));
    igtp.exit()
      .attr('class', 'exit')
      .remove();

    if (currentIntegrations.length === 0 || isDisable) {
      // remove drawn area under curve
      const auc = this.tags.aucPath.selectAll('path').data(currentIntegrations);
      auc.exit()
        .attr('class', 'exit')
        .remove();
      auc.merge(auc);
      return;
    }

    if (ignoreRef) {
      this.drawAUC(currentIntegrations);
    } else {
      // rescale for zoom
      const { xt } = TfRescale(this);

      const dh = 50;
      const integBar = (data: AnyRecord) => {
        const points: Array<[number, number]> = [
          [xt(data.xL), dh],
          [xt(data.xL), dh - 10],
          [xt(data.xL), dh - 5],
          [xt(data.xU), dh - 5],
          [xt(data.xU), dh - 10],
          [xt(data.xU), dh],
        ];
        return d3.line()(points);
      };

      igbp.enter()
        .append('path')
        .attr('class', 'igbp')
        .attr('fill', 'none')
        .attr('stroke', '#228B22')
        .attr('stroke-width', 2)
        .merge(igbp)
        .attr('id', (d: AnyRecord) => `igbp${itgIdTag(d as any)}`)
        .attr('d', (d: AnyRecord) => integBar(d))
        .on('mouseover', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', '#228B22');
        })
        .on('click', (event: any, d: AnyRecord) => this.onClickTarget(event, d));

      const integCurve = (border: AnyRecord): string | null => {
        const { xL, xU } = border;
        const ps = this.data.filter((d) => d.x > xL && d.x < xU);
        const kMax = this.data[this.data.length - 1].k as number;
        if (!ps[0]) return null;
        const kRef = ps[0].k as number;
        if (!this.reverseXAxis(this.layout)) {
          return d3.line<LcmsLineChartPoint>()
            .x((d) => xt(d.x))
            .y((d) => 100 - (kRef - (d.k as number)) * 400 / kMax)(ps);
        }
        return d3.line<LcmsLineChartPoint>()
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
        .attr('id', (d: AnyRecord) => `igbc${itgIdTag(d as any)}`)
        .attr('d', (d: AnyRecord) => integCurve(d))
        .on('mouseover', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', '#228B22');
        })
        .on('click', (event: any, d: AnyRecord) => this.onClickTarget(event, d));

      igtp.enter()
        .append('text')
        .attr('class', 'igtp')
        .attr('font-family', 'Helvetica')
        .style('font-size', '12px')
        .attr('fill', '#228B22')
        .style('text-anchor', 'middle')
        .merge(igtp)
        .attr('id', (d: AnyRecord) => `igtp${itgIdTag(d as any)}`)
        .text((d: AnyRecord) => calcArea(d as any, currentRefArea, currentRefFactor, ignoreRef))
        .attr('transform', (d: AnyRecord) => {
          const x = xt((d.xL + d.xU) / 2);
          const y = dh - 12;
          return `translate(${x}, ${y})`;
        })
        .on('mouseover', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', 'blue');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', 'blue');
        })
        .on('mouseout', (event: any, d: AnyRecord) => {
          d3.select(`#igbp${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igbc${itgIdTag(d as any)}`)
            .attr('stroke', '#228B22');
          d3.select(`#igtp${itgIdTag(d as any)}`)
            .style('fill', '#228B22');
        })
        .on('click', (event: any, d: AnyRecord) => this.onClickTarget(event, d));
    }
  }

  mergedPeaks(hplcMsSt?: AnyRecord): Point2D[] {
    const currentSpectrum = hplcMsSt?.uvvis?.currentSpectrum;
    if (!currentSpectrum || !currentSpectrum.peaks) return [];
    return currentSpectrum.peaks;
  }

  drawPeaks(hplcMsSt?: AnyRecord): void {
    if (!this.tags || !this.tags.pPath) return;
    const {
      sameXY, sameEpSt, sameDtPk, sameSfPk,
    } = this.shouldUpdate;

    if (sameXY && sameEpSt && sameDtPk && sameSfPk) return;

    const { xt, yt } = TfRescale(this);
    const dPks = this.mergedPeaks(hplcMsSt);

    const mpp = this.tags.pPath.selectAll('path').data(dPks);

    mpp.exit().remove();

    const linePath: Point2D[] = [
      { x: -0.5, y: 10 },
      { x: -0.5, y: -20 },
      { x: 0.5, y: -20 },
      { x: 0.5, y: 10 },
    ];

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
        const tipParams = { d, layout: this.layout };
        this.tip?.show(tipParams, event.target);
      })
      .on('mouseout', (event: any, d: Point2D) => {
        d3.select(`#mpp${Math.round(1000 * d.x)}`)
          .attr('stroke-opacity', '0.0');
        const tipParams = { d, layout: this.layout };
        this.tip?.hide(tipParams, event.target);
      })
      .on('click', (event: any, d: Point2D) => this.onClickTarget(event, d));

    if (Format.isLCMsLayout(this.layout)) {
      const bpTxt = this.tags.bpTxt.selectAll('text').data(dPks);

      bpTxt.exit().remove();

      bpTxt.enter()
        .append('text')
        .attr('class', 'peak-text')
        .attr('font-family', 'Helvetica')
        .style('font-size', '12px')
        .attr('fill', '#228B22')
        .style('text-anchor', 'middle')
        .merge(bpTxt)
        .attr('id', (d: Point2D) => `txt${Math.round(1000 * d.x)}`)
        .text((d: Point2D) => d.x.toFixed(2))
        .attr('transform', (d: Point2D) => `translate(${xt(d.x)}, ${yt(d.y) - 25})`)
        .on('click', (event: any, d: Point2D) => this.onClickTarget(event, d));
    }
  }

  create({
    filterSeed, tTrEndPts,
    layoutSt,
    sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt, hplcMsSt, editPeakSt,
  }: LcmsLineFocusRenderParams): void {
    this.svg = d3.select('.d3Svg');
    MountMainFrame(this, 'focus');
    MountClip(this);

    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    if (!this.root || this.root.empty()) return;

    this.scales = InitScale(this, false);
    this.setTip();
    this.setDataParams(filterSeed, tTrEndPts, layoutSt, editPeakSt);
    MountCompass(this);

    this.axis = MountAxis(this);
    this.path = MountPath(this, 'steelblue');
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawPeaks(hplcMsSt);
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawInteg(hplcMsSt);
    }
    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(hplcMsSt);
  }

  reverseXAxis(layoutSt: string): boolean {
    return !Format.isNonReversedXLayout(layoutSt);
  }

  update({
    filterSeed, tTrEndPts,
    layoutSt,
    sweepExtentSt, isUiAddIntgSt, isUiNoBrushSt, uiSt, hplcMsSt, editPeakSt,
  }: LcmsLineFocusRenderParams): void {
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = InitScale(this, false);
    this.setDataParams(filterSeed, tTrEndPts, layoutSt, editPeakSt);
    this.uiSt = uiSt;
    const isInitialized = !!(
      this.root && !this.root.empty() && this.path && this.grid && this.tags
    );
    if (!isInitialized) {
      this.create({
        filterSeed,
        tTrEndPts,
        layoutSt,
        sweepExtentSt,
        isUiAddIntgSt,
        isUiNoBrushSt,
        hplcMsSt,
        editPeakSt,
      });
      return;
    }

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate(hplcMsSt);
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawPeaks(hplcMsSt);
      this.drawInteg(hplcMsSt);
    }

    MountBrush(this, isUiAddIntgSt, isUiNoBrushSt);
    this.resetShouldUpdate(hplcMsSt);
  }
}

export default LineFocus;
