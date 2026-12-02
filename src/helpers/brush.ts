/* eslint-disable prefer-object-spread */
import * as d3 from 'd3';
import { clearIntegrationPreview, MouseMove } from './compass';
import { clearPendingIntegrationDraft } from './integration_draft';
import { buildSweepPayloadFromXBounds } from './sweep';
import { LIST_UI_SWEEP_TYPE } from '../constants/list_ui';
import Cfg from './cfg';
import type { AnyRecord } from '../types/index';

const wheeled = (focus: AnyRecord, event: any): void => {
  const { currentExtent, scrollUiWheelAct, brushClass } = focus;
  // WORKAROUND: firefox wheel compatibilty
  const wheelEvent = focus.isFirefox ? -event.deltaY : event.wheelDelta;  // eslint-disable-line
  const direction = wheelEvent > 0;
  scrollUiWheelAct(Object.assign({}, currentExtent, { direction, brushClass }));
};

const usesTwoClickIntegAdd = (focus: AnyRecord, isUiAddIntgSt: boolean): boolean => (
  isUiAddIntgSt && Cfg.showIntegSplitTools(focus.layout)
);

const brushed = (
  focus: AnyRecord,
  xOnly: boolean,
  event: any,
  brushedClass = '.d3Svg',
): void => {
  const {
    selectUiSweepAct, data, dataPks, brush, brushX, w, h, scales,
  } = focus;
  const selection = event.selection && event.selection.reverse();
  if (!selection) return;
  let xes = [w, 0].map<number>(scales.x.invert).sort((a, b) => a - b);
  let yes = [h, 0].map<number>(scales.y.invert).sort((a, b) => a - b);
  let xExtent = { xL: xes[0], xU: xes[1] };
  let yExtent = { yL: yes[0], yU: yes[1] };
  if (xOnly) {
    if (focus.isUiAddIntgSt) {
      const payload = buildSweepPayloadFromXBounds(
        focus,
        scales.x.invert(selection[0]),
        scales.x.invert(selection[1]),
      );
      selectUiSweepAct(payload);
      if (brushX) {
        focus.svg.selectAll('.brushX').call(brushX.move, null);
      }
      return;
    }
    xes = (selection.map(scales.x.invert) as number[]).sort((a, b) => a - b);
    xExtent = { xL: xes[0], xU: xes[1] };
  } else {
    const [begPt, endPt] = selection;
    xes = [begPt[0], endPt[0]].map<number>(scales.x.invert).sort((a, b) => a - b);
    yes = [begPt[1], endPt[1]].map<number>(scales.y.invert).sort((a, b) => a - b);
    xExtent = { xL: xes[0], xU: xes[1] };
    yExtent = { yL: yes[0], yU: yes[1] };
  }
  selectUiSweepAct({
    xExtent, yExtent, data, dataPks,
  });
  let svgSel: AnyRecord | null = null;
  if (focus?.svg && typeof focus.svg.selectAll === 'function') {
    svgSel = focus.svg;
  } else if (typeof brushedClass === 'string') {
    svgSel = d3.select(brushedClass);
  }
  if (svgSel && typeof svgSel.selectAll === 'function' && !svgSel.empty()) {
    const brushSelection = xOnly ? svgSel.selectAll('.brushX') : svgSel.selectAll('.brush');
    if (!brushSelection.empty()) {
      if (xOnly && brushX) {
        brushSelection.call(brushX.move, null);
      } else if (brush) {
        brushSelection.call(brush.move, null);
      }
    }
  }
};

const MountBrush = (
  focus: AnyRecord,
  isUiAddIntgSt: boolean,
  isUiNoBrushSt: boolean,
  brushedClass = '.d3Svg',
): void => {
  const {
    root, svg, brush, brushX, w, h, uiSt, graphIndex,
  } = focus;

  Object.assign(focus, { isUiAddIntgSt });
  const twoClickIntegAdd = usesTwoClickIntegAdd(focus, isUiAddIntgSt);
  const { firstIntegrationPoint, data, jcampIdx } = focus;
  const isSameIntegrationDraft = firstIntegrationPoint
    && firstIntegrationPoint.jcampIdx === jcampIdx
    && firstIntegrationPoint.dataLength === data.length;
  if (!isUiAddIntgSt || (firstIntegrationPoint && !isSameIntegrationDraft)) {
    clearPendingIntegrationDraft();
    Object.assign(focus, { firstIntegrationPoint: null });
    clearIntegrationPreview(focus);
  }

  if (!root || !svg || typeof svg.selectAll !== 'function') return;

  svg.selectAll('.brush, .brushX').remove();

  const isZoomInSubview = uiSt?.zoom?.sweepTypes?.[graphIndex] === LIST_UI_SWEEP_TYPE.ZOOMIN;
  const isZoomInGlobal = uiSt?.sweepType === LIST_UI_SWEEP_TYPE.ZOOMIN;
  const isIntegrationAdd = uiSt?.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD;
  const isMultiplicitySweepAdd = uiSt?.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD;
  const isZoomIn = isZoomInSubview || isZoomInGlobal;

  if (graphIndex !== undefined
    && !(graphIndex === 0 && isIntegrationAdd) && !isZoomIn && !isMultiplicitySweepAdd) return;

  const isXAxisOnly = focus?.xOnlyBrush === true;
  const xOnly = isUiAddIntgSt || (isXAxisOnly && !isZoomIn);
  const brushedCb = (event: any) => brushed(focus, xOnly, event, brushedClass);
  const wheeledCb = (event: any) => wheeled(focus, event);

  if (isUiNoBrushSt && !twoClickIntegAdd) {
    const target = isUiAddIntgSt ? brushX : brush;
    target.handleSize(10)
      .extent([[0, 0], [w, h]])
      .on('end', brushedCb);

    const klass = isUiAddIntgSt ? 'brushX' : 'brush';
    root.append('g')
      .attr('class', klass)
      .on('mousemove', (event: any) => MouseMove(event, focus))
      .call(target);
  }

  svg.on('wheel', wheeledCb);
};

export default MountBrush;
