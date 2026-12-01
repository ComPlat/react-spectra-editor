"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.InitTip = exports.InitScale = exports.InitPathCall = exports.InitAxisCall = void 0;
var _d3Tip = _interopRequireDefault(require("d3-tip"));
var d3 = _interopRequireWildcard(require("d3"));
var _format = _interopRequireDefault(require("./format"));
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const InitScale = (target, reverse = true, reverseY = false) => {
  const xRange = reverse ? [target.w, 0] : [0, target.w];
  const x = d3.scaleLinear().range(xRange);
  const y = d3.scaleLinear().range(reverseY ? [0, target.h] : [target.h, 0]);
  return {
    x,
    y
  };
};
exports.InitScale = InitScale;
const InitAxisCall = count => {
  const yAxisFormat = d3.format('.2n');
  const axisBottom = d3.axisBottom;
  const axisLeft = d3.axisLeft;
  const xAxisCall = axisBottom().ticks(10);
  const yAxisCall = axisLeft().ticks(count).tickFormat(yAxisFormat);
  return {
    x: xAxisCall,
    y: yAxisCall
  };
};
exports.InitAxisCall = InitAxisCall;
const InitPathCall = target => {
  const line = d3.line().x(d => target.scales.x(d.x)).y(d => target.scales.y(d.y));
  return line;
};
exports.InitPathCall = InitPathCall;
const tpStyle = () => {
  const stBorder = ' border: 2px solid #aaa;';
  const stBorderRadius = ' border-radius: 5px;';
  const stBackground = ' background: #555;';
  const stColor = ' color: #fff;';
  const stPadding = ' padding: 8px;';
  const stOpacity = ' opacity: 0.9; ';
  const stZindex = ' z-index: 1999;';
  const stFontFamily = ' font-family: Helvetica;';
  const style = stBorder + stBorderRadius + stBackground + stColor + stPadding + stOpacity + stPadding + stZindex + stFontFamily;
  return style;
};
const tpDiv = (d, digits, yFactor = 1) => `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span> x: ${_format.default.fixDigit(d.x, digits)}</span>
    <br/>
    <span> y: ${d3.format('.2~e')(d.y * (yFactor || 1))}</span>
  <div>
  `;
const msPeakTpDiv = (d, relInt, digits) => `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span>${_format.default.fixDigit(d.x, digits)} (${relInt})</span>
  <div>
  `;
const resolveDigits = (layout, xDigits) => xDigits != null && xDigits !== '' ? _format.default.clampDecimalPlaces(xDigits, _format.default.spectraDigit(layout)) : _format.default.spectraDigit(layout);
const peakTipHtml = ({
  d,
  layout,
  yFactor,
  xDigits,
  msMaxY
}) => {
  const digits = resolveDigits(layout, xDigits);
  if (_format.default.isMsLayout(layout) && msMaxY && msMaxY > 0) {
    const relPct = 100 * d.y / msMaxY;
    const rel = parseInt(String(relPct), 10);
    return msPeakTpDiv(d, rel, digits);
  }
  return tpDiv(d, digits, yFactor || 1);
};
const InitTip = () => {
  d3.select('.peak-tp').remove();
  const tip = (0, _d3Tip.default)().attr('class', 'd3-tip').html(peakTipHtml);
  return tip;
};
exports.InitTip = InitTip;