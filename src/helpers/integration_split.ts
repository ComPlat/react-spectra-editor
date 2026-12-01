import * as d3 from 'd3';
import {
  getIntegrationPoints,
  getLinearBaseline,
  getVisualSplitGroupBoundaries,
  getVisualSplitGroups,
} from './integration';
import type { IntegrationItem } from './integration';
import type { AnyRecord } from '../types/index';

export interface SplitPreviewExtent {
  y1: number;
  y2: number;
}

export interface VisualSplitLineDatum extends SplitPreviewExtent {
  splitX: number;
  key: string;
}

const SPLIT_PREVIEW_CLASS = 'integration-split-preview-line';
const VISUAL_SPLIT_CLASS = 'integration-visual-split-line';
const VISUAL_SPLIT_STROKE = 'red';
const VISUAL_SPLIT_HOVER_STROKE = 'blue';
const VISUAL_SPLIT_HIT_TOLERANCE_PX = 6;
const FIXED_SPLIT_PREVIEW_EXTENT: SplitPreviewExtent = { y1: 38, y2: 55 };

const getIntegrationBounds = (
  target: { xL: number; xU: number },
  shift = 0,
): number[] => (
  [target.xL - shift, target.xU - shift].sort((a, b) => a - b)
);

const getSplitXFromEvent = (event: unknown, focus: AnyRecord): number => {
  const rawMouseX = d3.pointer(event, focus.root.node())[0];
  return focus.scales.x.invert(rawMouseX);
};

const clearIntegrationSplitPreview = (focus: AnyRecord | undefined | null): void => {
  if (!focus || !focus.root) return;
  focus.root.select(`.${SPLIT_PREVIEW_CLASS}`).remove();
};

const isAlreadyVisuallySplit = (target: AnyRecord | undefined | null): boolean => {
  if (!target) return false;
  return !!target.visualSplitGroupId || target.isMerged === true;
};

const isMergedVisualSplitGroup = (target: AnyRecord | undefined | null): boolean => (
  !!(target && target.isMerged === true)
);

const resolveBaselineContextBounds = (
  focus: AnyRecord | undefined | null,
  target: AnyRecord,
  shift: number,
): number[] => {
  if (target && target.isMerged === true) {
    return getIntegrationBounds(target as { xL: number; xU: number }, shift);
  }
  const groupId = target && target.visualSplitGroupId;
  const stack = focus && focus.integrationSplitTargets && focus.integrationSplitTargets.stack;
  if (groupId && Array.isArray(stack)) {
    const siblings = stack.filter((item: AnyRecord) => item && item.visualSplitGroupId === groupId);
    if (siblings.length > 1) {
      const lower = Math.min(...siblings.map((item: AnyRecord) => item.xL)) - shift;
      const upper = Math.max(...siblings.map((item: AnyRecord) => item.xU)) - shift;
      return [lower, upper].sort((a, b) => a - b);
    }
  }
  return getIntegrationBounds(target as { xL: number; xU: number }, shift);
};

const getIntegrationSplitTarget = (
  focus: AnyRecord | undefined | null,
  splitX: number,
): IntegrationItem | null | undefined => {
  const splitTargets = focus && focus.integrationSplitTargets;
  if (!splitTargets || !Number.isFinite(splitX)) return null;

  const { stack = [], shift = 0 } = splitTargets;
  return stack.find((target: IntegrationItem) => {
    const [xL, xU] = getIntegrationBounds(target, shift);
    return splitX > xL && splitX < xU;
  });
};

const getIntegrationSplitTargetFromEvent = (
  event: unknown,
  focus: AnyRecord,
): { splitX: number; target: IntegrationItem | null | undefined } => {
  const splitX = getSplitXFromEvent(event, focus);
  const target = getIntegrationSplitTarget(focus, splitX);

  return { splitX, target };
};

const getVisualSplitLines = (stack: IntegrationItem[] = [], shift = 0): number[] => {
  if (!Array.isArray(stack)) return [];
  return getVisualSplitGroups(stack)
    .filter((group) => group.isMerged)
    .reduce<number[]>((acc, group) => {
      getVisualSplitGroupBoundaries(group).forEach((boundary) => {
        const value = boundary - shift;
        if (Number.isFinite(value)) acc.push(value);
      });
      return acc;
    }, []);
};

const getVisualSplitLineAtX = (
  focus: AnyRecord | undefined | null,
  stack: IntegrationItem[],
  splitX: number,
  shift = 0,
  pixelTolerance = VISUAL_SPLIT_HIT_TOLERANCE_PX,
): number | null => {
  if (!focus || !focus.scales || !focus.scales.x || !Number.isFinite(splitX)) return null;

  const xt = focus.scales.x;
  const splitXPx = xt(splitX);
  const nearest = getVisualSplitLines(stack, shift)
    .reduce<{ splitX: number; distance: number } | null>((acc, lineX) => {
      const distance = Math.abs(xt(lineX) - splitXPx);
      if (!acc || distance < acc.distance) {
        return { splitX: lineX, distance };
      }
      return acc;
    }, null);

  return nearest && nearest.distance <= pixelTolerance ? nearest.splitX : null;
};

const interpolateY = (
  points: Array<{ x: number; y: number }> | undefined | null,
  x: number,
): number | null => {
  if (!points || points.length === 0) return null;
  const sortedPoints = [...points].sort((a, b) => a.x - b.x);
  const upperIndex = sortedPoints.findIndex((point) => point.x >= x);
  if (upperIndex < 0) return sortedPoints[sortedPoints.length - 1].y;
  if (upperIndex === 0) return sortedPoints[0].y;

  const lowerPoint = sortedPoints[upperIndex - 1];
  const upperPoint = sortedPoints[upperIndex];
  const xDelta = upperPoint.x - lowerPoint.x;
  if (xDelta === 0) return lowerPoint.y;

  const ratio = (x - lowerPoint.x) / xDelta;
  return lowerPoint.y + ratio * (upperPoint.y - lowerPoint.y);
};

const resolveSplitPreviewExtent = (
  focus: AnyRecord | undefined | null,
  target: AnyRecord | undefined | null,
  splitX: number,
  shift: number,
  ignoreRef: boolean,
): SplitPreviewExtent | null => {
  if (!focus || !target || !focus.scales || !focus.scales.y) return null;

  const yt = focus.scales.y;
  const [xL, xU] = getIntegrationBounds(target as { xL: number; xU: number }, shift);
  if (!Number.isFinite(splitX) || splitX <= xL || splitX >= xU) return null;

  if (!ignoreRef) {
    return FIXED_SPLIT_PREVIEW_EXTENT;
  }

  const [contextXL, contextXU] = resolveBaselineContextBounds(focus, target, shift);
  const points = getIntegrationPoints(contextXL, contextXU, focus.data);
  if (points.length < 2) return null;

  const baselineY = getLinearBaseline(points);
  const curveY = interpolateY(points, splitX);
  const baseY = baselineY({ x: splitX });
  if (!Number.isFinite(curveY) || !Number.isFinite(baseY)) return null;

  return {
    y1: yt(baseY),
    y2: yt(curveY as number),
  };
};

const drawIntegrationSplitPreview = (
  focus: AnyRecord,
  target: AnyRecord | undefined | null,
  splitX: number,
  shift: number,
  ignoreRef: boolean,
): void => {
  const extent = resolveSplitPreviewExtent(focus, target, splitX, shift, ignoreRef);
  if (!extent) {
    clearIntegrationSplitPreview(focus);
    return;
  }

  const xt = focus.scales.x;
  const x = xt(splitX);
  const preview = focus.root.select('.integration-preview');
  preview.raise();
  const line = preview.selectAll(`.${SPLIT_PREVIEW_CLASS}`).data([extent]);

  line.enter()
    .append('line')
    .attr('class', SPLIT_PREVIEW_CLASS)
    .attr('stroke', 'red')
    .attr('stroke-width', 2)
    .attr('stroke-dasharray', '4,3')
    .style('pointer-events', 'none')
    .merge(line)
    .attr('x1', x)
    .attr('x2', x)
    .attr('y1', (d: SplitPreviewExtent) => d.y1)
    .attr('y2', (d: SplitPreviewExtent) => d.y2);
};

const drawIntegrationVisualSplitLines = (
  focus: AnyRecord | undefined | null,
  stack: IntegrationItem[] = [],
  shift = 0,
  ignoreRef = false,
  isInteractive = false,
  onClickLine: ((event: any, splitX: number) => void) | null = null,
): void => {
  if (!focus || !focus.tags || !focus.tags.visualSplitPath) return;

  const groups = getVisualSplitGroups(stack).filter((group) => group.isMerged);
  const splitLines = groups.reduce<VisualSplitLineDatum[]>((acc, group) => {
    const groupTarget = { xL: group.xL, xU: group.xU };
    getVisualSplitGroupBoundaries(group).forEach((boundary) => {
      const splitX = boundary - shift;
      const extent = resolveSplitPreviewExtent(focus, groupTarget, splitX, shift, ignoreRef);
      if (extent) {
        acc.push({
          splitX,
          key: `${group.groupId || `${group.xL}-${group.xU}`}-${splitX}`,
          ...extent,
        });
      }
    });
    return acc;
  }, []);

  const xt = focus.scales.x;
  const lines = focus.tags.visualSplitPath
    .selectAll(`line.${VISUAL_SPLIT_CLASS}`)
    .data(splitLines, (d: VisualSplitLineDatum) => d.key);

  lines.exit()
    .attr('class', 'exit')
    .remove();

  const merged = lines.enter()
    .append('line')
    .attr('class', VISUAL_SPLIT_CLASS)
    .merge(lines);

  merged
    .attr('stroke', VISUAL_SPLIT_STROKE)
    .attr('stroke-width', 2)
    .attr('x1', (d: VisualSplitLineDatum) => xt(d.splitX))
    .attr('x2', (d: VisualSplitLineDatum) => xt(d.splitX))
    .attr('y1', (d: VisualSplitLineDatum) => d.y1)
    .attr('y2', (d: VisualSplitLineDatum) => d.y2)
    .style('pointer-events', isInteractive ? 'stroke' : 'none')
    .style('cursor', isInteractive ? 'pointer' : null);

  if (isInteractive && onClickLine) {
    merged
      .on('click', (event: any, d: VisualSplitLineDatum) => onClickLine(event, d.splitX))
      .on('mouseover', function onVisualSplitLineOver(this: SVGLineElement) {
        d3.select(this).attr('stroke', VISUAL_SPLIT_HOVER_STROKE);
      })
      .on('mouseout', function onVisualSplitLineOut(this: SVGLineElement) {
        d3.select(this).attr('stroke', VISUAL_SPLIT_STROKE);
      });
  } else {
    merged
      .on('click', null)
      .on('mouseover', null)
      .on('mouseout', null);
  }
};

const resolveSplitTarget = (
  focus: AnyRecord | undefined | null,
  data: AnyRecord | undefined | null,
  splitX: number,
): AnyRecord | null => {
  if (!data) return null;
  if (Number.isFinite(splitX)) {
    const stackTarget = getIntegrationSplitTarget(focus, splitX);
    if (stackTarget) return stackTarget;
  }
  if (data.target) return data.target;
  if (data.isMerged) return null;
  return data;
};

const NMR_SPLIT_PREVIEW_EXTENT = FIXED_SPLIT_PREVIEW_EXTENT;

export {
  FIXED_SPLIT_PREVIEW_EXTENT,
  NMR_SPLIT_PREVIEW_EXTENT,
  clearIntegrationSplitPreview,
  drawIntegrationSplitPreview,
  drawIntegrationVisualSplitLines,
  getIntegrationBounds,
  getIntegrationSplitTarget,
  getIntegrationSplitTargetFromEvent,
  getSplitXFromEvent,
  getVisualSplitLineAtX,
  getVisualSplitLines,
  interpolateY,
  isAlreadyVisuallySplit,
  isMergedVisualSplitGroup,
  resolveSplitPreviewExtent,
  resolveSplitTarget,
};
