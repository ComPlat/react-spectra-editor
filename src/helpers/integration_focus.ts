import * as d3 from 'd3';
import {
  getIntegrationPoints,
  getLinearBaseline,
  getVisualSplitGroups,
} from './integration';
import type { IntegrationItem, IntegrationPoint } from './integration';
import { itgIdTag } from './focus';
import { TfRescale } from './compass';
import Cfg from './cfg';
import {
  clearIntegrationSplitPreview,
  drawIntegrationSplitPreview,
  drawIntegrationVisualSplitLines,
  getSplitXFromEvent,
  resolveSplitTarget,
  getVisualSplitLineAtX,
  isAlreadyVisuallySplit,
  isMergedVisualSplitGroup,
} from './integration_split';
import type { AnyRecord } from '../types/index';

export interface IntegrationGroupEntry {
  xL: number;
  xU: number;
  isMerged: boolean;
  groupId: string | null;
  target: IntegrationItem;
}

const buildIntegrationGroups = (stack: IntegrationItem[] = []): IntegrationGroupEntry[] => (
  getVisualSplitGroups(stack).map((group) => ({
    xL: group.xL,
    xU: group.xU,
    isMerged: group.isMerged,
    groupId: group.groupId,
    target: group.items[0],
  }))
);

const buildIntegrationBarData = (
  layout: string | undefined | null,
  stack: IntegrationItem[] = [],
): {
  showIntegSplit: boolean;
  igGroups: IntegrationGroupEntry[];
  igBarData: IntegrationGroupEntry[] | IntegrationItem[];
} => {
  const showIntegSplit = Cfg.showIntegSplitTools(layout);
  const igGroups = buildIntegrationGroups(stack);
  return {
    showIntegSplit,
    igGroups,
    igBarData: showIntegSplit ? igGroups : stack,
  };
};

const handleIntegrationMouseMove = (
  focus: AnyRecord,
  event: any,
  data: AnyRecord,
  shift: number,
  ignoreRef: boolean,
): void => {
  if (!focus.isUiSplitIntgSt && !focus.isUiVisualSplitIntgSt) return;
  if (focus.isUiVisualSplitIntgSt && isAlreadyVisuallySplit(data)) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  if (focus.isUiSplitIntgSt && isMergedVisualSplitGroup(data)) {
    clearIntegrationSplitPreview(focus);
    return;
  }
  const splitX = getSplitXFromEvent(event, focus);
  const previewTarget = resolveSplitTarget(focus, data, splitX) || data;
  drawIntegrationSplitPreview(focus, previewTarget, splitX, shift, ignoreRef);
};

const handleIntegrationClick = (
  focus: AnyRecord,
  event: any,
  data: AnyRecord,
  fallbackClick?: (event: any, data: AnyRecord) => void,
): void => {
  if (!focus.isUiSplitIntgSt && !focus.isUiVisualSplitIntgSt) {
    if (typeof fallbackClick === 'function') fallbackClick(event, data);
    return;
  }

  event.stopPropagation();
  event.preventDefault();
  const splitX = getSplitXFromEvent(event, focus);
  clearIntegrationSplitPreview(focus);
  const target = resolveSplitTarget(focus, data, splitX);
  if (!target) return;

  if (focus.isUiVisualSplitIntgSt) {
    const { stack = [], shift = 0 } = focus.integrationSplitTargets || {};
    const existingSplitX = getVisualSplitLineAtX(focus, stack, splitX, shift);
    if (Number.isFinite(existingSplitX)) {
      if (typeof focus.removeVisualSplitLineAct !== 'function') return;
      focus.removeVisualSplitLineAct({
        curveIdx: focus.jcampIdx,
        splitX: existingSplitX,
        data: focus.data,
      });
      return;
    }
    if (isAlreadyVisuallySplit(target)) return;
    if (typeof focus.addVisualSplitLineAct !== 'function') return;
    focus.addVisualSplitLineAct({
      curveIdx: focus.jcampIdx,
      target,
      splitX,
      data: focus.data,
    });
    return;
  }

  if (isMergedVisualSplitGroup(data)) return;
  if (typeof focus.splitIntegrationAct !== 'function') return;
  focus.splitIntegrationAct({
    curveIdx: focus.jcampIdx,
    target,
    splitX,
    data: focus.data,
  });
};

const handleVisualSplitLineClick = (
  focus: AnyRecord,
  event: any,
  splitX: number,
): void => {
  event.stopPropagation();
  event.preventDefault();
  clearIntegrationSplitPreview(focus);
  if (typeof focus.removeVisualSplitLineAct !== 'function') return;
  focus.removeVisualSplitLineAct({
    curveIdx: focus.jcampIdx,
    splitX,
    data: focus.data,
  });
};

const drawVisualSplitLinesForFocus = (
  focus: AnyRecord,
  stack: IntegrationItem[],
  shift: number,
  ignoreRef: boolean,
): void => {
  drawIntegrationVisualSplitLines(
    focus,
    stack,
    shift,
    ignoreRef,
    focus.isUiVisualSplitIntgSt,
    (event, splitX) => handleVisualSplitLineClick(focus, event, splitX),
  );
};

const drawIntegrationAUC = (
  focus: AnyRecord,
  stack: IntegrationItem[],
  shift = 0,
): void => {
  const { xt, yt } = TfRescale(focus);
  const groups = buildIntegrationGroups(stack);
  const auc = focus.tags.aucPath.selectAll('path').data(groups);
  auc.exit()
    .attr('class', 'exit')
    .remove();

  const integCurve = (border: IntegrationGroupEntry): string | null => {
    const { xL, xU } = border;
    const ps = getIntegrationPoints(xL - shift, xU - shift, focus.data);
    if (!ps[0]) return null;

    const baselineY = getLinearBaseline(ps);

    return d3.area<IntegrationPoint>()
      .x((d) => xt(d.x))
      .y0((d) => yt(baselineY(d)))
      .y1((d) => yt(d.y))(ps);
  };

  const showIntegSplit = Cfg.showIntegSplitTools(focus.layout);
  auc.enter()
    .append('path')
    .attr('class', 'auc')
    .attr('fill', 'red')
    .attr('stroke', 'none')
    .attr('fill-opacity', 0.2)
    .attr('stroke-width', 2)
    .merge(auc)
    .attr('d', (d: IntegrationGroupEntry) => integCurve(d))
    .attr('id', (d: IntegrationGroupEntry) => `auc${itgIdTag(d)}`)
    .on('mouseover', (event: any, d: IntegrationGroupEntry) => {
      d3.select(`#auc${itgIdTag(d)}`)
        .attr('stroke', 'blue');
      d3.select(`#auc${itgIdTag(d)}`)
        .style('fill', 'blue');
    })
    .on('mouseout', (event: any, d: IntegrationGroupEntry) => {
      d3.select(`#auc${itgIdTag(d)}`)
        .attr('stroke', 'none');
      d3.select(`#auc${itgIdTag(d)}`)
        .style('fill', 'red');
      d3.select(`#auc${itgIdTag(d)}`)
        .style('fill-opacity', 0.2);
      if (showIntegSplit) clearIntegrationSplitPreview(focus);
    })
    .on('mousemove', showIntegSplit
      ? (event: any, d: IntegrationGroupEntry) => (
        handleIntegrationMouseMove(focus, event, d, shift, true)
      )
      : null)
    .on('click', (event: any, d: IntegrationGroupEntry) => handleIntegrationClick(
      focus,
      event,
      d,
      (clickEvent, clickData) => focus.onClickTarget(clickEvent, clickData),
    ));
};

const bindSplitMouseHandlers = ({
  focus, shift, ignoreRef, showIntegSplit, fallbackClick,
}: {
  focus: AnyRecord;
  shift: number;
  ignoreRef: boolean;
  showIntegSplit: boolean;
  fallbackClick?: (event: any, data: AnyRecord) => void;
}) => ({
  mouseout: (event: any, d: { xL: number; xU: number }) => {
    d3.select(`#igbp${itgIdTag(d)}`)
      .attr('stroke', '#228B22');
    d3.select(`#igbc${itgIdTag(d)}`)
      .attr('stroke', '#228B22');
    d3.select(`#igtp${itgIdTag(d)}`)
      .style('fill', '#228B22');
    if (showIntegSplit) clearIntegrationSplitPreview(focus);
  },
  mousemove: showIntegSplit
    ? (event: any, d: AnyRecord) => (
      handleIntegrationMouseMove(focus, event, d, shift, ignoreRef)
    )
    : null,
  click: (event: any, d: AnyRecord) => handleIntegrationClick(focus, event, d, fallbackClick),
});

export {
  bindSplitMouseHandlers,
  buildIntegrationBarData,
  buildIntegrationGroups,
  drawIntegrationAUC,
  drawVisualSplitLinesForFocus,
  handleIntegrationClick,
  handleIntegrationMouseMove,
  handleVisualSplitLineClick,
};
