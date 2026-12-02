/* eslint-disable no-unused-vars, prefer-object-spread, no-mixed-operators,
no-unneeded-ternary, arrow-body-style, max-len */
import * as d3 from 'd3';
import type { D3Tip } from 'd3-tip';
import {
  InitScale, InitAxisCall, InitTip,
} from '../../helpers/init';
import {
  MountPath, MountGrid, MountAxis, MountAxisLabelX, MountAxisLabelY,
  MountClip, MountMainFrame, MountTags, MountComparePath,
} from '../../helpers/mount';
import MountBrush from '../../helpers/brush';
import { TfRescale, MountCompass } from '../../helpers/compass';
import { LIST_LAYOUT } from '../../constants/list_layout';
import {
  LIST_ROOT_SVG_GRAPH, LIST_BRUSH_SVG_GRAPH, LIST_TIC_POLARITY_LABEL,
} from '../../constants/list_graph';
import {
  convertTopic,
} from '../../helpers/chem';
import { getLcMsInfo } from '../../helpers/extractEntityLCMS';
import { resolveXExtent, resolveYExtent } from '../../helpers/resolve_extent';
import type { Point2D } from '../../helpers/converter';
import type { AnyRecord } from '../../types/index';

declare const InstallTrigger: unknown;

export interface LcmsMultiChartPoint extends Point2D {
  k?: number;
}

export interface LcmsMultiFocusProps {
  W: number;
  H: number;
  clickUiTargetAct: (...args: any[]) => any;
  selectUiSweepAct: (...args: any[]) => any;
  scrollUiWheelAct: (...args: any[]) => any;
  ticEntities?: AnyRecord[];
  graphIndex?: number;
  uiSt?: AnyRecord;
}

export interface LcmsMultiFocusRenderParams {
  ticEntities: AnyRecord[];
  curveSt: AnyRecord;
  hplcMsSt: AnyRecord;
  tTrEndPts: LcmsMultiChartPoint[];
  layoutSt: string;
  sweepExtentSt?: AnyRecord;
  isUiAddIntgSt?: boolean;
  isUiNoBrushSt: boolean;
  uiSt?: AnyRecord;
  editPeakSt?: AnyRecord;
}

export const pickTicIndex = (
  ticEntities: AnyRecord[] | null | undefined,
  curveIdx?: number,
  polarity?: string | null,
): number => {
  if (!Array.isArray(ticEntities) || ticEntities.length === 0) return 0;
  if (polarity) {
    const idxByPolarity = ticEntities.findIndex((ent) => getLcMsInfo(ent).polarity === polarity);
    if (idxByPolarity >= 0) return idxByPolarity;
  }
  if (Number.isInteger(curveIdx) && (curveIdx as number) >= 0 && (curveIdx as number) < ticEntities.length) {
    return curveIdx as number;
  }
  return 0;
};

class MultiFocus {
  graphIndex: number | undefined;

  uiSt?: AnyRecord;

  ticEntities?: AnyRecord[];

  jcampIdx: number;

  isShowAllCurves: boolean;

  rootKlass: string;

  brushClass: string;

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

  data: LcmsMultiChartPoint[];

  otherLineData: Array<{ data: LcmsMultiChartPoint[]; polarity: string; color: string; idx: number }>;

  pathColor: string;

  tTrEndPts: LcmsMultiChartPoint[] | null;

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

  pathCall: d3.Line<LcmsMultiChartPoint> | null;

  tip: D3Tip | null;

  factor: number;

  currentExtent: AnyRecord | null;

  shouldUpdate: AnyRecord;

  layout: string;

  xOnlyBrush?: boolean;

  isFirefox: boolean;

  constructor(props: LcmsMultiFocusProps) {
    const {
      W, H, clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, ticEntities, graphIndex, uiSt,
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.ticEntities = ticEntities;
    this.jcampIdx = 0;
    this.isShowAllCurves = false;
    this.rootKlass = `.${LIST_ROOT_SVG_GRAPH.MULTI}`;
    this.brushClass = `.${LIST_BRUSH_SVG_GRAPH.MULTI}`;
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
    this.otherLineData = [];
    this.pathColor = 'steelblue';
    this.tTrEndPts = null;
    this.root = null;
    this.svg = null;
    this.axisCall = InitAxisCall(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = LIST_LAYOUT.LC_MS;

    this.getShouldUpdate = this.getShouldUpdate.bind(this);
    this.resetShouldUpdate = this.resetShouldUpdate.bind(this);
    this.setTip = this.setTip.bind(this);
    this.setDataParams = this.setDataParams.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.setConfig = this.setConfig.bind(this);
    this.drawLine = this.drawLine.bind(this);
    this.drawOtherLines = this.drawOtherLines.bind(this);
    this.drawGrid = this.drawGrid.bind(this);
    this.drawPageMarker = this.drawPageMarker.bind(this);
    this.onClickTarget = this.onClickTarget.bind(this);
    this.isFirefox = typeof InstallTrigger !== 'undefined';
  }

  colorForPolarity = (polarity: string): string => {
    if (polarity === 'negative') return '#2980b9';
    if (polarity === 'neutral') return '#2980b9';
    return '#d35400';
  };

  getTicLegendEntries = (ticEntities: AnyRecord[], hplcMsSt?: AnyRecord) => {
    const available = hplcMsSt?.tic?.available;
    const selected = hplcMsSt?.tic?.polarity;
    const baseEntries = [
      { key: 'positive', label: LIST_TIC_POLARITY_LABEL.positive },
      { key: 'negative', label: LIST_TIC_POLARITY_LABEL.negative },
      { key: 'neutral', label: LIST_TIC_POLARITY_LABEL.neutral },
    ];

    let entries: Array<{ key: string; label: string }> = [];
    if (available && typeof available === 'object') {
      const filtered = baseEntries.filter((entry) => available[entry.key]);
      if (filtered.length > 0) entries = filtered;
    }

    if (entries.length === 0 && Array.isArray(ticEntities)) {
      const found = new Set<string>();
      ticEntities.forEach((entry) => {
        const { polarity } = getLcMsInfo(entry);
        if (polarity) found.add(polarity);
      });
      if (found.size > 0) {
        entries = baseEntries.filter((entry) => found.has(entry.key));
      }
    }

    if (entries.length === 0) entries = baseEntries;

    return entries.map((entry) => ({
      ...entry,
      color: this.colorForPolarity(entry.key),
      selected: entry.key === selected,
    }));
  };

  drawTicLegend = (ticEntities: AnyRecord[], hplcMsSt?: AnyRecord): void => {
    if (!this.root) return;
    this.root.selectAll('.tic-legend').remove();

    const entries = this.getTicLegendEntries(ticEntities, hplcMsSt);
    if (entries.length <= 1) return;

    const lineLength = 14;
    const lineGap = 6;
    const legendX = this.w - 8 - lineLength;
    const legendY = 10;
    const rowHeight = 14;

    const legend = this.root.append('g')
      .attr('class', 'tic-legend');

    entries.forEach((entry, idx) => {
      const row = legend.append('g')
        .attr('transform', `translate(${legendX}, ${legendY + idx * rowHeight})`);
      const opacity = entry.selected ? 1 : 0.35;

      row.append('line')
        .attr('x1', 0)
        .attr('x2', lineLength)
        .attr('y1', 0)
        .attr('y2', 0)
        .attr('stroke', entry.color)
        .attr('stroke-width', entry.selected ? 2 : 1)
        .attr('stroke-opacity', opacity)
        .attr('stroke-linecap', 'round');

      row.append('text')
        .attr('x', -lineGap)
        .attr('y', 0)
        .attr('dy', '0.32em')
        .attr('text-anchor', 'end')
        .attr('font-family', 'Helvetica')
        .style('font-size', '11px')
        .style('fill', entry.color)
        .style('opacity', opacity)
        .text(entry.label);
    });
  };

  getShouldUpdate(): void {
    const {
      prevXt, prevYt, prevLySt,
      prevTePt, prevData,
    } = this.shouldUpdate;
    const { xt, yt } = TfRescale(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameData = prevData === this.data.length;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        sameXY, sameLySt, // eslint-disable-line
        sameTePt, sameData, // eslint-disable-line
      },
    );
  }

  resetShouldUpdate(): void {
    const { xt, yt } = TfRescale(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    this.shouldUpdate = Object.assign(
      {},
      this.shouldUpdate,
      {
        prevXt, prevYt, prevLySt, // eslint-disable-line
        prevTePt, prevData, // eslint-disable-line
      },
    );
  }

  setTip(): void {
    this.tip = InitTip();
    this.root.call(this.tip);
  }

  setDataParams(tTrEndPts: LcmsMultiChartPoint[], layout?: string, jcampIdx = 0): void {
    this.data = [];
    this.otherLineData = [];
    const ticEntities = Array.isArray(this.ticEntities) ? this.ticEntities : [];
    ticEntities.forEach((entry, idx) => {
      const { topic, feature } = entry;
      const { polarity = 'neutral' } = getLcMsInfo(entry);
      const fixedColor = this.colorForPolarity(polarity || 'neutral');
      if (!feature || !topic) return;
      const currData = convertTopic(topic, layout, feature, 0);
      if (idx === jcampIdx) {
        this.data = currData;
        this.pathColor = fixedColor;
      } else {
        this.otherLineData.push({
          data: currData, polarity: polarity || 'neutral', color: fixedColor, idx,
        });
      }
    });

    this.tTrEndPts = tTrEndPts;
    if (layout) {
      this.layout = layout;
    }
    this.jcampIdx = jcampIdx;
    this.xOnlyBrush = this.layout === LIST_LAYOUT.LC_MS;
  }

  updatePathCall(xt: d3.ScaleLinear<number, number>, yt: d3.ScaleLinear<number, number>): void {
    this.pathCall = d3.line<LcmsMultiChartPoint>()
      .x((d) => xt(d.x))
      .y((d) => yt(d.y));
  }

  setConfig(sweepExtentSt?: AnyRecord): void {
    // Domain Calculate
    let { xExtent, yExtent } = sweepExtentSt || { xExtent: false, yExtent: false };

    let allData: LcmsMultiChartPoint[] = [];
    if (!xExtent || !yExtent) {
      allData = [...this.data];
      if (this.otherLineData) {
        this.otherLineData.forEach((lineData) => {
          allData = [...allData, ...lineData.data];
        });
      }
    }

    if (!xExtent) {
      xExtent = resolveXExtent(allData, (d) => d.x);
    }
    if (!yExtent) {
      yExtent = resolveYExtent(allData, (d) => d.y, this.factor);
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

    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.path.attr('d', this.pathCall!(this.data));
    this.path.style('stroke', this.pathColor);
    if (this.layout === LIST_LAYOUT.AIF) {
      this.path.attr('marker-mid', 'url(#arrow-left)');
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  drawOtherLines(layout?: string): null {
    d3.selectAll('.line-clip-compare').remove();
    if (!this.otherLineData) return null;
    const { xt, yt } = TfRescale(this);
    this.updatePathCall(xt, yt);
    this.otherLineData.forEach((entry, idx) => {
      const { data, color: pathColor } = entry;
      const path = MountComparePath(this, pathColor, String(idx), 0.4);
      path.attr('d', this.pathCall!(data));
      if (this.layout === LIST_LAYOUT.AIF && this.isShowAllCurves === true) {
        path.attr('marker-mid', 'url(#arrow-left)');
      }
    });
    return null;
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
    if (!this.root) return;
    const currentPageValue = hplcMsSt?.tic?.currentPageValue;
    const hasValue = Number.isFinite(currentPageValue);
    const marker = this.root.selectAll('.tic-page-marker')
      .data(hasValue ? [currentPageValue] : []);
    marker.exit().remove();

    if (!hasValue) return;
    const { xt } = TfRescale(this);
    marker.enter()
      .append('line')
      .attr('class', 'tic-page-marker')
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
    const onPeak = true;
    this.clickUiTargetAct(data, onPeak, false, this.jcampIdx, false, 'lcms_tic');
  }

  create({
    ticEntities,
    curveSt,
    hplcMsSt,
    tTrEndPts,
    layoutSt,
    sweepExtentSt, isUiNoBrushSt,
  }: LcmsMultiFocusRenderParams): void {
    this.svg = d3.select(this.rootKlass).select(this.brushClass);
    MountMainFrame(this, 'focus');
    MountClip(this);

    const { curveIdx, isShowAllCurve } = curveSt;
    const selectedPolarity = hplcMsSt?.tic?.polarity;
    const jcampIdx = pickTicIndex(ticEntities, curveIdx, selectedPolarity);
    this.isShowAllCurves = isShowAllCurve;
    this.ticEntities = Array.isArray(ticEntities) ? ticEntities : [];
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = InitScale(this, false);
    this.setTip();
    this.setDataParams(tTrEndPts, layoutSt, jcampIdx);
    MountCompass(this);

    this.axis = MountAxis(this);
    this.path = MountPath(this, this.pathColor);
    this.grid = MountGrid(this);
    this.tags = MountTags(this);
    MountAxisLabelX(this);
    MountAxisLabelY(this);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawOtherLines(layoutSt);
      this.drawTicLegend(ticEntities, hplcMsSt);
    }
    MountBrush(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }

  update({
    curveSt,
    tTrEndPts,
    layoutSt,
    ticEntities,
    hplcMsSt,
    sweepExtentSt, isUiNoBrushSt, uiSt,
  }: LcmsMultiFocusRenderParams): void {
    this.svg = d3.select(this.rootKlass).select(this.brushClass);
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = InitScale(this, false);

    const { curveIdx, isShowAllCurve } = curveSt;
    const selectedPolarity = hplcMsSt?.tic?.polarity;
    const jcampIdx = pickTicIndex(ticEntities, curveIdx, selectedPolarity);
    this.isShowAllCurves = isShowAllCurve;
    this.ticEntities = Array.isArray(ticEntities) ? ticEntities : [];
    this.uiSt = uiSt;

    this.setDataParams(tTrEndPts, layoutSt, jcampIdx);

    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.getShouldUpdate();
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawOtherLines(layoutSt);
      this.drawTicLegend(ticEntities, hplcMsSt);
    }
    MountBrush(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }
}

export default MultiFocus;
