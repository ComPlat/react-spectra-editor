import { ClickCompass } from './compass';
import type { AnyRecord } from '../types/index';

const MountTags = (target: AnyRecord) => {
  const igbPath = target.root.append('g')
    .attr('class', 'igbPath-clip')
    .attr('clip-path', 'url(#clip)');
  const igcPath = target.root.append('g')
    .attr('class', 'igcPath-clip')
    .attr('clip-path', 'url(#clip)');
  const igtPath = target.root.append('g')
    .attr('class', 'igtPath-clip')
    .attr('clip-path', 'url(#clip)');
  const pPath = target.root.append('g')
    .attr('class', 'pPath-clip')
    .attr('clip-path', 'url(#clip)');
  const bpPath = target.root.append('g')
    .attr('class', 'bpPath-clip')
    .attr('clip-path', 'url(#clip)');
  const bpTxt = target.root.append('g')
    .attr('class', 'bpTxt-clip')
    .attr('clip-path', 'url(#clip)');
  const mpybPath = target.root.append('g')
    .attr('class', 'mpybPath-clip')
    .attr('clip-path', 'url(#clip)');
  const mpyt1Path = target.root.append('g')
    .attr('class', 'mpyt1Path-clip')
    .attr('clip-path', 'url(#clip)');
  const mpyt2Path = target.root.append('g')
    .attr('class', 'mpyt2Path-clip')
    .attr('clip-path', 'url(#clip)');
  const mpypPath = target.root.append('g')
    .attr('class', 'mpypPath-clip')
    .attr('clip-path', 'url(#clip)');
  const aucPath = target.root.append('g')
    .attr('class', 'aucPath-clip')
    .attr('clip-path', 'url(#clip)');
  const visualSplitPath = target.root.append('g')
    .attr('class', 'integration-visual-splits')
    .attr('clip-path', 'url(#clip)');
  const peckerPath = target.root.append('g')
    .attr('class', 'peckerPath-clip')
    .attr('clip-path', 'url(#clip)');
  return {
    pPath, bpPath, bpTxt, igbPath, igcPath, igtPath, mpybPath, mpyt1Path, mpyt2Path, mpypPath, aucPath, visualSplitPath, peckerPath, // eslint-disable-line
  };
};

const MountBars = (target: AnyRecord) => {
  const bars = target.root.append('g')
    .attr('class', 'bars-clip')
    .attr('clip-path', 'url(#clip)');
  return bars;
};

const MountRef = (target: AnyRecord) => {
  const ref = target.root.append('g')
    .attr('class', 'ref-clip')
    .attr('clip-path', 'url(#ref-clip)');
  return ref;
};

const MountPath = (target: AnyRecord, color: string) => {
  const path = target.root.append('g')
    .attr('class', 'line-clip')
    .attr('clip-path', 'url(#clip)')
    .append('path')
    .attr('class', 'line')
    .style('fill', 'none')
    .style('stroke', color)
    .style('stroke-width', 1)
    .on('click', (event: any) => ClickCompass(event, target));
  return path;
};

const MountComparePath = (
  target: AnyRecord,
  color: string,
  id: string,
  alpha = 1,
) => {
  const path = target.root.append('g')
    .attr('class', 'line-clip-compare')
    .attr('id', id)
    .attr('clip-path', 'url(#clip)')
    .append('path')
    .attr('class', 'line')
    .style('fill', 'none')
    .style('stroke', color)
    .style('stroke-opacity', alpha)
    .style('stroke-width', 1)
    .style('stroke-dasharray', ('30, 3'))
    .on('click', (event: any) => ClickCompass(event, target));
  return path;
};

const MountThresLine = (target: AnyRecord, color: string) => {
  const thresLineUp = target.root.append('g')
    .attr('class', 'line-clip')
    .attr('clip-path', 'url(#clip)')
    .append('path')
    .attr('class', 'thresholdUp')
    .style('stroke-dasharray', ('3, 3'))
    .style('fill', 'none')
    .style('stroke', color)
    .style('stroke-width', 1);
  const thresLineDw = target.root.append('g')
    .attr('class', 'line-clip')
    .attr('clip-path', 'url(#clip)')
    .append('path')
    .attr('class', 'thresholdDw')
    .style('stroke-dasharray', ('3, 3'))
    .style('fill', 'none')
    .style('stroke', color)
    .style('stroke-width', 1);
  return [thresLineUp, thresLineDw];
};

const MountGrid = (target: AnyRecord) => {
  const gridTrans = `translate(0, ${target.h})`;
  const xGrid = target.root.append('g')
    .attr('class', 'x-grid')
    .attr('transform', gridTrans);
  const yGrid = target.root.append('g')
    .attr('class', 'y-grid');
  return { x: xGrid, y: yGrid };
};

const MountAxis = (target: AnyRecord) => {
  const xAxisTrans = `translate(0, ${target.h})`;
  const xAxis = target.root.append('g')
    .attr('class', 'x-axis')
    .attr('transform', xAxisTrans);
  const yAxis = target.root.append('g')
    .attr('class', 'y-axis');
  return { x: xAxis, y: yAxis };
};

const MountAxisLabelX = (target: AnyRecord): void => {
  const xTrans = `translate(${target.w / 2}, ${target.h + 30})`;
  target.root.append('text')
    .attr('text-anchor', 'middle')
    .attr('transform', xTrans)
    .attr('class', 'xLabel')
    .attr('font-family', 'Helvetica')
    .style('font-size', '12px');
};

const MountAxisLabelY = (target: AnyRecord): void => {
  const yR = 'rotate(-90)';
  const yTrans = `translate(${16 - target.margin.l}, ${target.h / 2}) ${yR}`;
  target.root.append('text')
    .attr('text-anchor', 'middle')
    .attr('transform', yTrans)
    .attr('class', 'yLabel')
    .attr('font-family', 'Helvetica')
    .style('font-size', '12px');
};

const MountGraphLabel = (target: AnyRecord): void => {
  const xTrans = `translate(${target.w / 2}, ${20})`;
  target.root.append('text')
    .attr('text-anchor', 'middle')
    .attr('transform', xTrans)
    .attr('class', 'mark-text')
    .attr('font-family', 'Helvetica')
    .style('font-size', '12px');
};

const MountMarker = (target: AnyRecord, color: string): void => {
  const tTrans = `translate(${target.w - 80}, -10)`;
  const lTrans = `translate(${target.w - 200}, -18)`;
  target.root.append('text')
    .attr('text-anchor', 'middle')
    .attr('transform', tTrans)
    .attr('class', 'mark-text')
    .attr('font-family', 'Helvetica');

  target.root.append('rect')
    .attr('transform', lTrans)
    .attr('width', 30)
    .attr('height', 5)
    .attr('class', 'mark-line')
    .style('fill', color);
};

const MountClip = (target: AnyRecord): void => {
  target.svg.append('defs')
    .append('clipPath')
    .attr('id', 'clip')
    .append('rect')
    .attr('width', target.w)
    .attr('height', target.h)
    .attr('x', 0)
    .attr('y', 0);
};

const MountMainFrame = (target: AnyRecord, name: string): void => {
  const transFrame = `translate(${target.margin.l}, ${target.margin.t})`;
  const clsName = `${name}-main`;

  target.svg.append('g')
    .attr('class', clsName)
    .attr('transform', transFrame);
};

export {
  MountTags, MountRef, MountPath, MountThresLine, MountGrid, MountAxis,
  MountComparePath, MountAxisLabelX, MountAxisLabelY,
  MountMarker, MountClip, MountMainFrame, MountBars, MountGraphLabel,
};
