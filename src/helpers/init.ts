import d3Tip from 'd3-tip';
import type { D3Tip } from 'd3-tip';
import * as d3 from 'd3';
import FN from './format';

export interface ScaleTarget {
  w: number;
  h: number;
}

export interface PathTarget {
  scales: {
    x: d3.ScaleLinear<number, number>;
    y: d3.ScaleLinear<number, number>;
  };
}

export interface PeakTipDatum {
  x: number;
  y: number;
  [key: string]: any;
}

export interface PeakTipOptions {
  d: PeakTipDatum;
  layout?: string | null;
  yFactor?: number;
  xDigits?: number | string | null;
  msMaxY?: number;
}

const InitScale = (
  target: ScaleTarget,
  reverse = true,
  reverseY = false,
): {
  x: d3.ScaleLinear<number, number>;
  y: d3.ScaleLinear<number, number>;
} => {
  const xRange = reverse ? [target.w, 0] : [0, target.w];
  const x = d3.scaleLinear()
    .range(xRange);
  const y = d3.scaleLinear()
    .range(reverseY ? [0, target.h] : [target.h, 0]);
  return { x, y };
};

const InitAxisCall = (count: number): {
  x: d3.Axis<d3.NumberValue>;
  y: d3.Axis<d3.NumberValue>;
} => {
  const yAxisFormat = d3.format('.2n');
  const axisBottom = d3.axisBottom as () => d3.Axis<d3.NumberValue>;
  const axisLeft = d3.axisLeft as () => d3.Axis<d3.NumberValue>;
  const xAxisCall = axisBottom()
    .ticks(10);
  const yAxisCall = axisLeft()
    .ticks(count)
    .tickFormat(yAxisFormat);
  return { x: xAxisCall, y: yAxisCall };
};

const InitPathCall = (target: PathTarget): d3.Line<PeakTipDatum> => {
  const line = d3.line<PeakTipDatum>()
    .x((d) => target.scales.x(d.x))
    .y((d) => target.scales.y(d.y));
  return line;
};

const tpStyle = (): string => {
  const stBorder = ' border: 2px solid #aaa;';
  const stBorderRadius = ' border-radius: 5px;';
  const stBackground = ' background: #555;';
  const stColor = ' color: #fff;';
  const stPadding = ' padding: 8px;';
  const stOpacity = ' opacity: 0.9; ';
  const stZindex = ' z-index: 1999;';
  const stFontFamily = ' font-family: Helvetica;';
  const style = stBorder + stBorderRadius + stBackground + stColor
    + stPadding + stOpacity + stPadding + stZindex + stFontFamily;

  return style;
};

const tpDiv = (d: PeakTipDatum, digits: number, yFactor = 1): string => (
  `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span> x: ${FN.fixDigit(d.x, digits)}</span>
    <br/>
    <span> y: ${d3.format('.2~e')(d.y * (yFactor || 1))}</span>
  <div>
  `
);

const msPeakTpDiv = (d: PeakTipDatum, relInt: number, digits: number): string => (
  `
  <div
    class="peak-tp"
    style="${tpStyle()}"
  >
    <span>${FN.fixDigit(d.x, digits)} (${relInt})</span>
  <div>
  `
);

const resolveDigits = (
  layout: string | undefined | null,
  xDigits: number | string | undefined | null,
): number => (
  xDigits != null && xDigits !== ''
    ? FN.clampDecimalPlaces(xDigits, FN.spectraDigit(layout))
    : FN.spectraDigit(layout)
);

const peakTipHtml = ({
  d, layout, yFactor, xDigits, msMaxY,
}: PeakTipOptions): string => {
  const digits = resolveDigits(layout, xDigits);
  if (FN.isMsLayout(layout) && msMaxY && msMaxY > 0) {
    const relPct = (100 * d.y) / msMaxY;
    const rel = parseInt(String(relPct), 10);
    return msPeakTpDiv(d, rel, digits);
  }
  return tpDiv(d, digits, yFactor || 1);
};

const InitTip = (): D3Tip => {
  d3.select('.peak-tp').remove();
  const tip = d3Tip()
    .attr('class', 'd3-tip')
    .html(peakTipHtml);
  return tip;
};

export {
  InitScale, InitAxisCall, InitPathCall, InitTip,
};
