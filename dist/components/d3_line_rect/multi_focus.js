"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.pickTicIndex = exports.default = void 0;
var d3 = _interopRequireWildcard(require("d3"));
var _init = require("../../helpers/init");
var _mount = require("../../helpers/mount");
var _brush = _interopRequireDefault(require("../../helpers/brush"));
var _compass = require("../../helpers/compass");
var _list_layout = require("../../constants/list_layout");
var _list_graph = require("../../constants/list_graph");
var _chem = require("../../helpers/chem");
var _extractEntityLCMS = require("../../helpers/extractEntityLCMS");
var _resolve_extent = require("../../helpers/resolve_extent");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
/* eslint-disable no-unused-vars, prefer-object-spread, no-mixed-operators,
no-unneeded-ternary, arrow-body-style, max-len */

const pickTicIndex = (ticEntities, curveIdx, polarity) => {
  if (!Array.isArray(ticEntities) || ticEntities.length === 0) return 0;
  if (polarity) {
    const idxByPolarity = ticEntities.findIndex(ent => (0, _extractEntityLCMS.getLcMsInfo)(ent).polarity === polarity);
    if (idxByPolarity >= 0) return idxByPolarity;
  }
  if (Number.isInteger(curveIdx) && curveIdx >= 0 && curveIdx < ticEntities.length) {
    return curveIdx;
  }
  return 0;
};
exports.pickTicIndex = pickTicIndex;
class MultiFocus {
  constructor(props) {
    const {
      W,
      H,
      clickUiTargetAct,
      selectUiSweepAct,
      scrollUiWheelAct,
      ticEntities,
      graphIndex,
      uiSt
    } = props;
    this.graphIndex = graphIndex;
    this.uiSt = uiSt;
    this.ticEntities = ticEntities;
    this.jcampIdx = 0;
    this.isShowAllCurves = false;
    this.rootKlass = `.${_list_graph.LIST_ROOT_SVG_GRAPH.MULTI}`;
    this.brushClass = `.${_list_graph.LIST_BRUSH_SVG_GRAPH.MULTI}`;
    this.margin = {
      t: 5,
      b: 40,
      l: 60,
      r: 5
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
    this.axisCall = (0, _init.InitAxisCall)(5);
    this.pathCall = null;
    this.tip = null;
    this.factor = 0.125;
    this.currentExtent = null;
    this.shouldUpdate = {};
    this.layout = _list_layout.LIST_LAYOUT.LC_MS;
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
  colorForPolarity = polarity => {
    if (polarity === 'negative') return '#2980b9';
    if (polarity === 'neutral') return '#2980b9';
    return '#d35400';
  };
  getTicLegendEntries = (ticEntities, hplcMsSt) => {
    const available = hplcMsSt?.tic?.available;
    const selected = hplcMsSt?.tic?.polarity;
    const baseEntries = [{
      key: 'positive',
      label: _list_graph.LIST_TIC_POLARITY_LABEL.positive
    }, {
      key: 'negative',
      label: _list_graph.LIST_TIC_POLARITY_LABEL.negative
    }, {
      key: 'neutral',
      label: _list_graph.LIST_TIC_POLARITY_LABEL.neutral
    }];
    let entries = [];
    if (available && typeof available === 'object') {
      const filtered = baseEntries.filter(entry => available[entry.key]);
      if (filtered.length > 0) entries = filtered;
    }
    if (entries.length === 0 && Array.isArray(ticEntities)) {
      const found = new Set();
      ticEntities.forEach(entry => {
        const {
          polarity
        } = (0, _extractEntityLCMS.getLcMsInfo)(entry);
        if (polarity) found.add(polarity);
      });
      if (found.size > 0) {
        entries = baseEntries.filter(entry => found.has(entry.key));
      }
    }
    if (entries.length === 0) entries = baseEntries;
    return entries.map(entry => ({
      ...entry,
      color: this.colorForPolarity(entry.key),
      selected: entry.key === selected
    }));
  };
  drawTicLegend = (ticEntities, hplcMsSt) => {
    if (!this.root) return;
    this.root.selectAll('.tic-legend').remove();
    const entries = this.getTicLegendEntries(ticEntities, hplcMsSt);
    if (entries.length <= 1) return;
    const lineLength = 14;
    const lineGap = 6;
    const legendX = this.w - 8 - lineLength;
    const legendY = 10;
    const rowHeight = 14;
    const legend = this.root.append('g').attr('class', 'tic-legend');
    entries.forEach((entry, idx) => {
      const row = legend.append('g').attr('transform', `translate(${legendX}, ${legendY + idx * rowHeight})`);
      const opacity = entry.selected ? 1 : 0.35;
      row.append('line').attr('x1', 0).attr('x2', lineLength).attr('y1', 0).attr('y2', 0).attr('stroke', entry.color).attr('stroke-width', entry.selected ? 2 : 1).attr('stroke-opacity', opacity).attr('stroke-linecap', 'round');
      row.append('text').attr('x', -lineGap).attr('y', 0).attr('dy', '0.32em').attr('text-anchor', 'end').attr('font-family', 'Helvetica').style('font-size', '11px').style('fill', entry.color).style('opacity', opacity).text(entry.label);
    });
  };
  getShouldUpdate() {
    const {
      prevXt,
      prevYt,
      prevLySt,
      prevTePt,
      prevData
    } = this.shouldUpdate;
    const {
      xt,
      yt
    } = (0, _compass.TfRescale)(this);
    const sameXY = xt(1.1) === prevXt && prevYt === yt(1.1);
    const sameLySt = prevLySt === this.layout;
    const sameTePt = prevTePt === (this.tTrEndPts || []).length;
    const sameData = prevData === this.data.length;
    this.shouldUpdate = Object.assign({}, this.shouldUpdate, {
      sameXY,
      sameLySt,
      // eslint-disable-line
      sameTePt,
      sameData // eslint-disable-line
    });
  }
  resetShouldUpdate() {
    const {
      xt,
      yt
    } = (0, _compass.TfRescale)(this);
    const prevXt = xt(1.1);
    const prevYt = yt(1.1);
    const prevTePt = (this.tTrEndPts || []).length;
    const prevData = this.data.length;
    const prevLySt = this.layout;
    this.shouldUpdate = Object.assign({}, this.shouldUpdate, {
      prevXt,
      prevYt,
      prevLySt,
      // eslint-disable-line
      prevTePt,
      prevData // eslint-disable-line
    });
  }
  setTip() {
    this.tip = (0, _init.InitTip)();
    this.root.call(this.tip);
  }
  setDataParams(tTrEndPts, layout, jcampIdx = 0) {
    this.data = [];
    this.otherLineData = [];
    const ticEntities = Array.isArray(this.ticEntities) ? this.ticEntities : [];
    ticEntities.forEach((entry, idx) => {
      const {
        topic,
        feature
      } = entry;
      const {
        polarity = 'neutral'
      } = (0, _extractEntityLCMS.getLcMsInfo)(entry);
      const fixedColor = this.colorForPolarity(polarity || 'neutral');
      if (!feature || !topic) return;
      const currData = (0, _chem.convertTopic)(topic, layout, feature, 0);
      if (idx === jcampIdx) {
        this.data = currData;
        this.pathColor = fixedColor;
      } else {
        this.otherLineData.push({
          data: currData,
          polarity: polarity || 'neutral',
          color: fixedColor,
          idx
        });
      }
    });
    this.tTrEndPts = tTrEndPts;
    if (layout) {
      this.layout = layout;
    }
    this.jcampIdx = jcampIdx;
    this.xOnlyBrush = this.layout === _list_layout.LIST_LAYOUT.LC_MS;
  }
  updatePathCall(xt, yt) {
    this.pathCall = d3.line().x(d => xt(d.x)).y(d => yt(d.y));
  }
  setConfig(sweepExtentSt) {
    // Domain Calculate
    let {
      xExtent,
      yExtent
    } = sweepExtentSt || {
      xExtent: false,
      yExtent: false
    };
    let allData = [];
    if (!xExtent || !yExtent) {
      allData = [...this.data];
      if (this.otherLineData) {
        this.otherLineData.forEach(lineData => {
          allData = [...allData, ...lineData.data];
        });
      }
    }
    if (!xExtent) {
      xExtent = (0, _resolve_extent.resolveXExtent)(allData, d => d.x);
    }
    if (!yExtent) {
      yExtent = (0, _resolve_extent.resolveYExtent)(allData, d => d.y, this.factor);
    }
    this.scales.x.domain([xExtent.xL, xExtent.xU]);
    this.scales.y.domain([yExtent.yL, yExtent.yU]);

    // rescale for zoom
    const {
      xt,
      yt
    } = (0, _compass.TfRescale)(this);

    // Axis Call
    this.axisCall.x.scale(xt);
    this.axisCall.y.scale(yt);
    this.currentExtent = {
      xExtent,
      yExtent
    };
  }
  drawLine() {
    if (!this.path) return;
    const {
      xt,
      yt
    } = (0, _compass.TfRescale)(this);
    this.updatePathCall(xt, yt);
    this.path.attr('d', this.pathCall(this.data));
    this.path.style('stroke', this.pathColor);
    if (this.layout === _list_layout.LIST_LAYOUT.AIF) {
      this.path.attr('marker-mid', 'url(#arrow-left)');
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  drawOtherLines(layout) {
    d3.selectAll('.line-clip-compare').remove();
    if (!this.otherLineData) return null;
    const {
      xt,
      yt
    } = (0, _compass.TfRescale)(this);
    this.updatePathCall(xt, yt);
    this.otherLineData.forEach((entry, idx) => {
      const {
        data,
        color: pathColor
      } = entry;
      const path = (0, _mount.MountComparePath)(this, pathColor, String(idx), 0.4);
      path.attr('d', this.pathCall(data));
      if (this.layout === _list_layout.LIST_LAYOUT.AIF && this.isShowAllCurves === true) {
        path.attr('marker-mid', 'url(#arrow-left)');
      }
    });
    return null;
  }
  drawGrid() {
    const {
      sameXY
    } = this.shouldUpdate;
    if (sameXY || !this.grid || !this.axisCall) return;
    if (this.grid.x && this.axisCall.x) {
      this.grid.x.call(this.axisCall.x.tickSize(-this.h)).selectAll('line').attr('stroke', '#ddd').attr('stroke-opacity', 0.6).attr('fill', 'none');
    }
    if (this.grid.y && this.axisCall.y) {
      this.grid.y.call(this.axisCall.y.tickSize(-this.w)).selectAll('line').attr('stroke', '#ddd').attr('stroke-opacity', 0.6).attr('fill', 'none');
    }
  }
  drawPageMarker(hplcMsSt) {
    if (!this.root) return;
    const currentPageValue = hplcMsSt?.tic?.currentPageValue;
    const hasValue = Number.isFinite(currentPageValue);
    const marker = this.root.selectAll('.tic-page-marker').data(hasValue ? [currentPageValue] : []);
    marker.exit().remove();
    if (!hasValue) return;
    const {
      xt
    } = (0, _compass.TfRescale)(this);
    marker.enter().append('line').attr('class', 'tic-page-marker').attr('stroke', 'red').attr('stroke-width', 1).attr('stroke-opacity', 0.8).merge(marker).attr('x1', xt(currentPageValue)).attr('x2', xt(currentPageValue)).attr('y1', 0).attr('y2', this.h);
  }
  onClickTarget(event, data) {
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
    sweepExtentSt,
    isUiNoBrushSt
  }) {
    this.svg = d3.select(this.rootKlass).select(this.brushClass);
    (0, _mount.MountMainFrame)(this, 'focus');
    (0, _mount.MountClip)(this);
    const {
      curveIdx,
      isShowAllCurve
    } = curveSt;
    const selectedPolarity = hplcMsSt?.tic?.polarity;
    const jcampIdx = pickTicIndex(ticEntities, curveIdx, selectedPolarity);
    this.isShowAllCurves = isShowAllCurve;
    this.ticEntities = Array.isArray(ticEntities) ? ticEntities : [];
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = (0, _init.InitScale)(this, false);
    this.setTip();
    this.setDataParams(tTrEndPts, layoutSt, jcampIdx);
    (0, _compass.MountCompass)(this);
    this.axis = (0, _mount.MountAxis)(this);
    this.path = (0, _mount.MountPath)(this, this.pathColor);
    this.grid = (0, _mount.MountGrid)(this);
    this.tags = (0, _mount.MountTags)(this);
    (0, _mount.MountAxisLabelX)(this);
    (0, _mount.MountAxisLabelY)(this);
    if (this.data && this.data.length > 0) {
      this.setConfig(sweepExtentSt);
      this.drawLine();
      this.drawGrid();
      this.drawPageMarker(hplcMsSt);
      this.drawOtherLines(layoutSt);
      this.drawTicLegend(ticEntities, hplcMsSt);
    }
    (0, _brush.default)(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }
  update({
    curveSt,
    tTrEndPts,
    layoutSt,
    ticEntities,
    hplcMsSt,
    sweepExtentSt,
    isUiNoBrushSt,
    uiSt
  }) {
    this.svg = d3.select(this.rootKlass).select(this.brushClass);
    this.root = d3.select(this.rootKlass).selectAll('.focus-main');
    this.scales = (0, _init.InitScale)(this, false);
    const {
      curveIdx,
      isShowAllCurve
    } = curveSt;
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
    (0, _brush.default)(this, false, isUiNoBrushSt, this.brushClass);
    this.resetShouldUpdate();
  }
}
var _default = exports.default = MultiFocus;