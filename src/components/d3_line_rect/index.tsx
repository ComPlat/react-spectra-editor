/* eslint-disable no-mixed-operators, prefer-object-spread, react/function-component-definition,
react/no-unused-prop-types, react/static-property-placement */
import React from 'react';
import * as d3 from 'd3';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';
import {
  Select, MenuItem, FormControl, InputLabel,
  Tooltip, CircularProgress,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import ZoomInOutlinedIcon from '@mui/icons-material/ZoomInOutlined';
import FindReplaceOutlinedIcon from '@mui/icons-material/FindReplaceOutlined';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import { MuButton, commonStyle, focusStyle } from '../cmd_bar/common';

import withStyles from '../../helpers/with_styles';
import {
  ToThresEndPts, convertThresEndPts, convertTopic,
} from '../../helpers/chem';
import { resetAll } from '../../actions/manager';
import {
  selectUiSweep, scrollUiWheel, clickUiTarget, setUiSweepType, seedLcmsUnionExtent,
} from '../../actions/ui';
import {
  selectWavelength, changeTic, updateCurrentPageValue, uvvisUndo, uvvisRedo,
} from '../../actions/hplc_ms';
import { selectCurve } from '../../actions/curve';
import RectFocus from './rect_focus';
import MultiFocus from './multi_focus';
import LineFocus from './line_focus';
import { extractParams } from '../../helpers/extractParams';
import { findClosest } from '../../helpers/calc';
import {
  drawMain, drawLabel, drawDisplay, drawDestroy,
} from '../common/draw';
import { LIST_UI_SWEEP_TYPE, LIST_NON_BRUSH_TYPES } from '../../constants/list_ui';
import renderWavelengthSelect from '../../features/lc-ms/ui/wavelengthSelect';
import { parseFeaturePageValue as parsePageValue } from '../../features/lc-ms/parsing/pageValue';
import {
  LIST_ROOT_SVG_GRAPH, LIST_BRUSH_SVG_GRAPH, LIST_HOST_HOOK_CLASS, LIST_TIC_POLARITY_LABEL,
} from '../../constants/list_graph';
import PeakGroup from '../cmd_bar/08_peak_group';
import Threshold from '../cmd_bar/r03_threshold';
import Integration from '../cmd_bar/04_integration';
import Peak from '../cmd_bar/03_peak';
import { getLcMsInfo } from '../../helpers/extractEntityLCMS';
import ContainerSize from '../../helpers/container_size';
import type { Size } from '../../helpers/container_size';
import type { Point2D } from '../../helpers/converter';
import type { AnyRecord, RootState, WithStylesProps } from '../../types/index';

// Fallback viewBox, used only until the panes can be measured (and in jsdom, where
// clientWidth/clientHeight are 0).
const W = Math.round(window.innerWidth * 0.90 * 9 / 12); // ROI
const H = Math.round(window.innerHeight * 0.90 * 0.8 / 3); // ROI

// Below this, the drawable area net of the focus classes' margins (l:60 r:5 t:5 b:40)
// stops being meaningful; clamp rather than let a scale range invert.
const MIN_PANE_W = 240;
const MIN_PANE_H = 96;

export interface XExtent {
  xL: number;
  xU: number;
}

// Each chart svg carries `preserveAspectRatio="xMinYMin meet"`, so it is the viewBox
// aspect - not the container - that decides how much of the pane the drawing fills. With
// a viewBox derived once from `window.innerWidth` at module load, a pane proportionally
// wider than that ratio scales the drawing down to its height and leaves the surplus
// width empty on the right, which is what a viewport wider than FHD produces. Measuring
// the pane and matching the viewBox to it removes the letterboxing in both directions.
//
// Each pane is sized by its own ContainerSize (as d3_line/d3_rect are), so a pane whose
// height is not bounded by the host takes it from its width instead of reading back the
// height of its own previous draw -- which grew without end on every resize.
const clampPaneSize = ({ width, height }: Size): Size => ({
  width: Math.max(Math.round(width), MIN_PANE_W),
  height: Math.max(Math.round(height), MIN_PANE_H),
});

export const toSeed = (xValues: number[] = [], yValues: number[] = []): Point2D[] => {
  const maxLength = Math.min(xValues.length, yValues.length);
  const seed: Point2D[] = new Array(maxLength);
  for (let index = 0; index < maxLength; index += 1) {
    seed[index] = { x: xValues[index], y: yValues[index] };
  }
  return seed;
};

// Widen a running [xL, xU] pair (starting at [null, null]) by one d3.extent
// result. d3.extent is what does the folding: it skips null/undefined/NaN,
// which a hand-rolled min/max cannot — a single non-finite x would sit in the
// accumulator forever (every comparison against NaN is false) and pin both
// panes to a NaN domain that the seed guard then refuses to recompute.
// convertTopic emits exactly that whenever topic.y outruns topic.x.
const widenExtent = (
  [xL, xU]: [number | null, number | null],
  [nextL, nextU]: [number | undefined, number | undefined],
): [number | null, number | null] => (
  (nextL === undefined || nextU === undefined)
    ? [xL, xU]
    : [
      xL === null ? nextL : Math.min(xL, nextL),
      xU === null ? nextU : Math.max(xU, nextU),
    ]
);

// Mirrors MultiFocus.setDataParams' own guard (multi_focus.js) and reuses
// convertTopic so an entity that MultiFocus itself would skip (no feature)
// can't still widen the seeded union — the two panes would otherwise
// disagree by construction.
const foldTicXExtent = (
  layoutSt: string,
  ticEntities: AnyRecord[] | null | undefined,
  extent: [number | null, number | null],
): [number | null, number | null] => (
  (ticEntities || []).reduce<[number | null, number | null]>((acc, entity) => {
    const { topic, feature } = entity || {};
    if (!feature || !topic) return acc;
    return widenExtent(acc, d3.extent(convertTopic(topic, layoutSt, feature, 0), (d) => d.x));
  }, extent)
);

// Both LC-MS panes need to agree on one x-domain before any zoom. Rather than
// having each D3 focus class separately track the other pane's data, compute
// the union once here and seed it into Redux (seedLcmsUnionExtentAct) — the
// existing lcmsSyncX mirroring in updateZoom (reducer_ui.js) then keeps both
// sweepExtent[0]/[1] on that same value, the same path a real zoom uses.
// Returns null when either side has no data yet, so callers don't commit a
// partial union that would otherwise get stuck once seeded.
export const computeLcmsUnionXExtent = (
  layoutSt: string,
  uvvisSeed: Point2D[] = [],
  ticEntities: AnyRecord[] = [],
): XExtent | null => {
  if (uvvisSeed.length === 0) return null;
  const [uvvisXL, uvvisXU] = widenExtent([null, null], d3.extent(uvvisSeed, (d) => d.x));
  if (uvvisXL === null || uvvisXU === null) return null;
  const [ticXL, ticXU] = foldTicXExtent(layoutSt, ticEntities, [null, null]);
  if (ticXL === null || ticXU === null) return null;
  return { xL: Math.min(uvvisXL, ticXL), xU: Math.max(uvvisXU, ticXU) };
};

// computeLcmsUnionXExtent is a pure fold over the same underlying data each
// render, so re-deriving an unchanged union yields bit-identical xL/xU —
// plain equality is enough to tell "nothing changed" from "the data moved".
export const sameXExtent = (
  a: XExtent | null | undefined,
  b: XExtent | null | undefined,
): boolean => (
  !!a && !!b && a.xL === b.xL && a.xU === b.xU
);

// When maybeSeedUnionXExtent just dispatched a new union, use it directly for
// this render's sweepExtentSt instead of the still-stale (pre-dispatch) entry
// — see maybeSeedUnionXExtent's own comment for why.
const withSeededExtent = (
  entry: AnyRecord | undefined,
  seededXExtent: XExtent | null,
): AnyRecord | undefined => (
  seededXExtent ? { xExtent: seededXExtent, yExtent: false } : entry
);

export const isLcmsMsPageLoading = (
  mzEntities: AnyRecord[] = [],
  hplcMsSt: AnyRecord = {},
): boolean => {
  const currentPageValue = hplcMsSt?.tic?.currentPageValue;
  if (!Number.isFinite(currentPageValue)) return false;

  const polarity = hplcMsSt?.tic?.polarity;
  const pickEntity = mzEntities?.find((ent) => (
    getLcMsInfo(ent).polarity === polarity
  )) || mzEntities?.[0];
  if (!pickEntity) return true;

  const { features } = extractParams(pickEntity, null, null);
  let featuresArr: AnyRecord[] = [];
  if (Array.isArray(features)) {
    featuresArr = features;
  } else if (features && typeof features === 'object') {
    featuresArr = Object.values(features);
  }
  if (featuresArr.length === 0) return true;

  const pageValues = featuresArr
    .map((feature) => parsePageValue(feature))
    .filter((value): value is number => Number.isFinite(value));
  if (pageValues.length === 0) return true;

  return !pageValues.some((value) => Math.abs(value - currentPageValue) < 1e-5);
};

const styles = () => (
  Object.assign(
    {},
    {
      lcMsStackRoot: {
        // Flush left, like the toolbar card above it (`commonStyle.card`).
        margin: '0 0 5px 0',
        // This is the only place the editor mounts three chart containers stacked in one
        // pane instead of a single one. A host stylesheet that stretches a single chart
        // with `.d3Line { height: 100% }` would otherwise make each of the three as tall
        // as this whole pane and push the TIC and m/z graphs out of a bounded, clipped
        // container. As a flex column they share the pane instead, so the stack fits
        // whether or not the host ships such a rule.
        display: 'flex',
        flexDirection: 'column',
        // Load-bearing under a host that makes this node a flex item (chemotion_ELN's
        // `.MuiGrid-grid-xs-9 { display: flex; flex-direction: column }` does), where the
        // initial `min-height: auto` would otherwise resolve to the stack's content size
        // and defeat the shrink below.
        minHeight: 0,
        // All three panes need the SAME flex-basis or the deficit is shared in proportion
        // to basis and one of them is squeezed to a fraction of a third. `height: 100%`
        // rather than `flex-basis: 0`, because a host stylesheet loads after this JSS and
        // chemotion_ELN already puts `height: 100%` on the two bare mounts with a higher
        // specificity than anything reachable from here - a basis of 0 would lose that
        // contest on `.d3Line`/`.d3Multi`, apply to the m/z panel alone, and collapse it to
        // zero. Restating the same declaration agrees with such a host and supplies it for
        // one that bounds our height without styling the mounts itself. Against an
        // unbounded parent it computes to `auto`, i.e. the content height, as before.
        '& > .d3Line, & > .d3Multi': {
          flex: '1 1 auto',
          minHeight: 0,
          height: '100%',
        },
      },
      lcMsToolbarRow: {
        // Never absorb the shrink the chart panes above negotiate.
        flexShrink: 0,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        columnGap: 8,
        rowGap: 4,
      },
      lcMsToolbarLeft: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: 4,
        rowGap: 4,
        flex: '1 1 auto',
        minWidth: 0,
      },
      lcMsToolbarRight: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'flex-end',
        columnGap: 8,
        rowGap: 4,
        flex: '0 1 auto',
      },
      lcMsGraphPanel: {
        position: 'relative',
        // Wraps the m/z chart plus its loading overlay, so this - not `.d3Rect` - is the
        // flex item beside the two bare mounts, and takes the same basis as they do.
        flex: '1 1 auto',
        minHeight: 0,
        height: '100%',
      },
      lcMsLoadingOverlay: {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.72)',
        pointerEvents: 'none',
        zIndex: 2,
      },
      lcMsLoadingIndicator: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.18)',
      },
    },
    commonStyle,
  )
);

const zoomView = (
  classes: Record<string, string>,
  graphIndex: number,
  uiSt: AnyRecord,
  zoomInAct: typeof setUiSweepType,
): React.ReactElement => {
  const onSweepZoomIn = () => {
    const payload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN,
    };
    zoomInAct(payload);
  };

  const onSweepZoomReset = () => {
    const resetPayload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMRESET,
    };
    zoomInAct(resetPayload);
    // Re-enable zoom brush immediately after reset for LC/MS flow.
    zoomInAct({
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN,
    });
  };

  const { zoom } = uiSt;
  const { sweepTypes } = zoom;

  const isZoomFocus = sweepTypes[graphIndex] === LIST_UI_SWEEP_TYPE.ZOOMIN;

  return (
    <span className={classes.group} data-testid="Zoom">
      <Tooltip title={<span className="txt-sv-tp">Zoom In</span>}>
        <MuButton
          className={
            classNames(
              focusStyle(isZoomFocus, classes),
              'btn-sv-bar-zoomin',
            )
          }
          onClick={onSweepZoomIn}
        >
          <ZoomInOutlinedIcon className={classNames(classes.icon, classes.iconWp)} />
        </MuButton>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Reset Zoom</span>}>
        <MuButton
          className={
            classNames(
              'btn-sv-bar-zoomreset',
            )
          }
          onClick={onSweepZoomReset}
        >
          <FindReplaceOutlinedIcon className={classes.icon} />
        </MuButton>
      </Tooltip>
    </span>
  );
};

const wavelengthSelect = (
  classes: Record<string, string>,
  hplcMsSt: AnyRecord,
  updateWavelengthAct: (event: SelectChangeEvent<any>) => void,
): React.ReactElement => (
  renderWavelengthSelect(classes, hplcMsSt, updateWavelengthAct)
);

const countAvailableTicPolarities = (hplcMsSt?: AnyRecord | null): number => {
  const a = hplcMsSt?.tic?.available;
  if (!a || typeof a !== 'object') return 0;
  return ['positive', 'negative', 'neutral'].filter((k) => a[k]).length;
};

const ticSelect = (
  classes: Record<string, string>,
  hplcMsSt: AnyRecord,
  handleTicChanged: (event: SelectChangeEvent<any>) => void,
): React.ReactElement | null => {
  const { tic = {} } = hplcMsSt || {};
  const { polarity, available } = tic;
  const listTIC = [
    { name: LIST_TIC_POLARITY_LABEL.positive, value: 'positive', enabled: available?.positive },
    { name: LIST_TIC_POLARITY_LABEL.negative, value: 'negative', enabled: available?.negative },
    { name: LIST_TIC_POLARITY_LABEL.neutral, value: 'neutral', enabled: available?.neutral },
  ];
  const filtered = listTIC.filter((d) => d.enabled);
  if (filtered.length <= 1) {
    return null;
  }
  const listOptions = filtered;
  const options = listOptions.map((d) => (
    <MenuItem value={d.value} key={d.value}>
      <span className={classNames(classes.txtOpt, 'option-sv-bar-decimal')}>
        {d.name}
      </span>
    </MenuItem>
  ));

  const onTicChange = (event: SelectChangeEvent<any>) => {
    handleTicChanged(event);
  };
  const optionValues = listOptions.map((d) => d.value);
  const resolvedPolarity = optionValues.includes(polarity) ? polarity : optionValues[0];

  return (
    <FormControl
      className={classNames(classes.fieldDecimal)}
      variant="outlined"
      style={{ width: '110px' }}
    >
      <InputLabel id="select-decimal-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        TIC
      </InputLabel>
      <Select
        labelId="select-decimal-label"
        label="Decimal"
        value={resolvedPolarity}
        onChange={onTicChange}
        className={classNames(classes.selectInput, 'input-sv-bar-decimal')}
      >
        { options }
      </Select>
    </FormControl>
  );
};

export interface ViewerLineRectOwnProps extends WithStylesProps {
  ticEntities: AnyRecord[];
  uvvisEntities: AnyRecord[];
  mzEntities: AnyRecord[];
  topic?: AnyRecord;
  xLabel?: string;
  yLabel?: string;
  jcampIdx?: number;
  hplcMsSt?: AnyRecord;
  feature?: AnyRecord;
  isHidden?: boolean;
  omitUvvisToolbarRow?: boolean;
  onLcmsPageRequest?: ((...args: any[]) => any) | null;
}

interface ViewerLineRectStateProps {
  curveSt: AnyRecord;
  tTrEndPts: Point2D[];
  isUiAddIntgSt: boolean;
  isUiNoBrushSt: boolean;
  uiSt: AnyRecord;
  layoutSt: string;
  hplcMsSt: AnyRecord;
  editPeakSt: AnyRecord;
  integrationSt: AnyRecord;
  sweepExtentSt: AnyRecord;
}

interface ViewerLineRectDispatchProps {
  resetAllAct: typeof resetAll;
  clickUiTargetAct: typeof clickUiTarget;
  selectUiSweepAct: typeof selectUiSweep;
  scrollUiWheelAct: typeof scrollUiWheel;
  selectWavelengthAct: typeof selectWavelength;
  updateTicAct: typeof changeTic;
  selectCurveAct: typeof selectCurve;
  zoomInAct: typeof setUiSweepType;
  updateCurrentPageValueAct: typeof updateCurrentPageValue;
  uvvisUndoAct: typeof uvvisUndo;
  uvvisRedoAct: typeof uvvisRedo;
  seedLcmsUnionExtentAct: typeof seedLcmsUnionExtent;
}

type ViewerLineRectProps = ViewerLineRectOwnProps
  & ViewerLineRectStateProps
  & ViewerLineRectDispatchProps;

interface PaneSizes {
  line: Size;
  multi: Size;
  rect: Size;
}

class ViewerLineRect extends React.Component<ViewerLineRectProps> {
  static defaultProps: Partial<ViewerLineRectProps>;

  rootKlassLine: string;

  rootKlassMulti: string;

  rootKlassRect: string;

  lineRef: React.RefObject<HTMLDivElement>;

  multiRef: React.RefObject<HTMLDivElement>;

  rectRef: React.RefObject<HTMLDivElement>;

  currentSizes: PaneSizes;

  resizeFrame: number | null;

  lineSize: ContainerSize;

  multiSize: ContainerSize;

  rectSize: ContainerSize;

  lineFocus!: LineFocus;

  multiFocus!: MultiFocus;

  rectFocus!: RectFocus;

  lastSeededXExtent: XExtent | null;

  constructor(props: ViewerLineRectProps) {
    super(props);

    this.rootKlassLine = `.${LIST_ROOT_SVG_GRAPH.LINE}`;
    this.rootKlassMulti = `.${LIST_ROOT_SVG_GRAPH.MULTI}`;
    this.rootKlassRect = `.${LIST_ROOT_SVG_GRAPH.RECT}`;

    this.lineRef = React.createRef<HTMLDivElement>();
    this.multiRef = React.createRef<HTMLDivElement>();
    this.rectRef = React.createRef<HTMLDivElement>();
    // Kept in step with the focus objects below: whatever sizes they were built from are
    // the sizes the svg viewBoxes must use, so the two are set together and never drift.

    this.handleResize = this.handleResize.bind(this);
    this.resizeFrame = null;
    const fallback = { width: W, height: H };
    this.lineSize = new ContainerSize(() => this.lineRef.current, fallback, this.handleResize);
    this.multiSize = new ContainerSize(() => this.multiRef.current, fallback, this.handleResize);
    this.rectSize = new ContainerSize(() => this.rectRef.current, fallback, this.handleResize);

    // Nothing is mounted yet, so this resolves to the fallback; componentDidMount
    // re-measures and rebuilds against the real panes.
    this.currentSizes = { line: fallback, multi: fallback, rect: fallback };
    this.createFocuses(this.currentSizes);

    // The last union we ourselves wrote via seedLcmsUnionExtentAct, so
    // maybeSeedUnionXExtent can tell "still our seed, safe to update" from "the
    // user zoomed" without the reducer needing to know anything about it.
    this.lastSeededXExtent = null;

    this.extractSubView = this.extractSubView.bind(this);
    this.notifyHostOnSubViewerChange = this.notifyHostOnSubViewerChange.bind(this);
    this.extractUvvisView = this.extractUvvisView.bind(this);
    this.handleUvvisUndo = this.handleUvvisUndo.bind(this);
    this.handleUvvisRedo = this.handleUvvisRedo.bind(this);
    this.maybeSeedUnionXExtent = this.maybeSeedUnionXExtent.bind(this);
  }

  componentDidMount(): void {
    this.lineSize.observe();
    this.multiSize.observe();
    this.rectSize.observe();
    this.mountCharts(true);
  }

  componentDidUpdate(prevProps: ViewerLineRectProps): void {
    const {
      ticEntities, curveSt,
      tTrEndPts, layoutSt,
      isUiAddIntgSt, isUiNoBrushSt,
      isHidden, uiSt, hplcMsSt, integrationSt,
      editPeakSt,
    } = this.props;
    const { zoom } = uiSt;
    const { sweepExtent } = zoom || {};
    if (!Array.isArray(sweepExtent)) return;

    const uvvisViewFeature = this.extractUvvisView();
    let uvvisSeed: Point2D[] = [];
    if (uvvisViewFeature?.data?.[0]) {
      const { x, y } = uvvisViewFeature.data[0];
      uvvisSeed = toSeed(x, y);
    }

    // Computed once, before either update() call, so both panes can use the
    // same freshly-seeded value in this render — see maybeSeedUnionXExtent's
    // own comment for why that matters. Symmetric with mountCharts, which
    // already calls this before both create() calls.
    const seededXExtent = this.maybeSeedUnionXExtent(layoutSt, uvvisSeed, ticEntities);

    if (uvvisViewFeature?.data?.[0]) {
      const hasLineSvg = !!document.querySelector(
        `${this.rootKlassLine} .${LIST_BRUSH_SVG_GRAPH.LINE}`,
      );
      if (!hasLineSvg) {
        drawMain(
          this.rootKlassLine,
          this.currentSizes.line.width,
          this.currentSizes.line.height,
          LIST_BRUSH_SVG_GRAPH.LINE,
        );
      }
      if (this.lineFocus) {
        this.lineFocus.update({
          filterSeed: uvvisSeed,
          filterPeak: [],
          tTrEndPts,
          isUiNoBrushSt: true,
          isUiAddIntgSt,
          sweepExtentSt: withSeededExtent(sweepExtent[0], seededXExtent),
          uiSt,
          layoutSt,
          integrationSt,
          hplcMsSt,
          editPeakSt,
        });
      }
      drawLabel(this.rootKlassLine, null, 'Minutes', 'Intensity');
      drawDisplay(this.rootKlassLine, false);
    }

    if (this.multiFocus) {
      const hasMultiSvg = !!document.querySelector(
        `${this.rootKlassMulti} .${LIST_BRUSH_SVG_GRAPH.MULTI}`,
      );
      if (!hasMultiSvg) {
        drawMain(
          this.rootKlassMulti,
          this.currentSizes.multi.width,
          this.currentSizes.multi.height,
          LIST_BRUSH_SVG_GRAPH.MULTI,
        );
      }
      this.multiFocus.update({
        curveSt,
        ticEntities,
        hplcMsSt,
        tTrEndPts,
        layoutSt,
        sweepExtentSt: withSeededExtent(sweepExtent[1], seededXExtent),
        isUiAddIntgSt,
        isUiNoBrushSt,
        uiSt,
        editPeakSt,
      });
    }
    const { polarity } = hplcMsSt.tic;
    const ticPolarityCount = countAvailableTicPolarities(hplcMsSt);
    let ticLabel: string | null = null;
    if (ticPolarityCount > 1) {
      ticLabel = (LIST_TIC_POLARITY_LABEL as Record<string, string>)[polarity]
        || LIST_TIC_POLARITY_LABEL.neutral;
    }
    drawLabel(this.rootKlassMulti, ticLabel, 'Minutes', 'Intensity');
    drawDisplay(this.rootKlassMulti, isHidden);

    this.notifyHostOnSubViewerChange(prevProps);
    const subViewFeature = this.extractSubView();
    if (subViewFeature) {
      const hasRectSvg = !!document.querySelector(
        `${this.rootKlassRect} .${LIST_BRUSH_SVG_GRAPH.RECT}`,
      );
      if (!hasRectSvg) {
        drawMain(
          this.rootKlassRect,
          this.currentSizes.rect.width,
          this.currentSizes.rect.height,
          LIST_BRUSH_SVG_GRAPH.RECT,
        );
      }
      const { threshold } = hplcMsSt;
      const curTrEndPts = convertThresEndPts(subViewFeature, threshold.value);
      const { data } = subViewFeature;
      const pageValue = parsePageValue(subViewFeature);
      const labelValue = Number.isFinite(pageValue)
        ? pageValue
        : (subViewFeature?.pageValue ?? subViewFeature?.page ?? null);
      const currentData = data[0];
      const { x, y } = currentData;
      const subSeed = toSeed(x, y);
      if (this.rectFocus) {
        this.rectFocus.update({
          filterSeed: subSeed,
          filterPeak: [],
          tTrEndPts: curTrEndPts,
          layoutSt,
          isUiNoBrushSt: true,
          sweepExtentSt: sweepExtent[2],
          uiSt,
        });
      }
      drawLabel(
        this.rootKlassRect,
        labelValue != null ? `${labelValue} min` : null,
        'm/z',
        'Intensity',
      );
      drawDisplay(this.rootKlassRect, false);
    }
  }

  componentWillUnmount(): void {
    if (this.resizeFrame != null) {
      window.cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = null;
    }
    this.lineSize.disconnect();
    this.multiSize.disconnect();
    this.rectSize.disconnect();
    drawDestroy(this.rootKlassLine);
    drawDestroy(this.rootKlassMulti);
    drawDestroy(this.rootKlassRect);
  }

  // Redraw when any pane actually changed size. All three ContainerSize instances call
  // this, and a height-bounded one calls it synchronously from inside its ResizeObserver
  // callback -- but the redraw rebuilds every pane, including unbounded ones whose
  // observers may still be delivering, which the browser reports as "ResizeObserver loop
  // completed with undelivered notifications". So always defer to the next frame, once
  // for however many panes reported.
  handleResize(): void {
    if (this.resizeFrame != null) return;
    this.resizeFrame = window.requestAnimationFrame(() => {
      this.resizeFrame = null;
      if (this.lineSize.hasChanged() || this.multiSize.hasChanged()
        || this.rectSize.hasChanged()) {
        this.mountCharts(false);
      }
    });
  }

  handleUvvisUndo(): void {
    const { uvvisUndoAct } = this.props;
    uvvisUndoAct();
  }

  handleUvvisRedo(): void {
    const { uvvisRedoAct } = this.props;
    uvvisRedoAct();
  }

  createFocuses(sizes: PaneSizes): void {
    const {
      clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct,
      ticEntities, uvvisEntities, uiSt,
    } = this.props;
    const shared = {
      clickUiTargetAct, selectUiSweepAct, scrollUiWheelAct, uiSt,
    };

    this.lineFocus = new LineFocus({
      W: sizes.line.width,
      H: sizes.line.height,
      uvvisEntities,
      graphIndex: 0,
      ...shared,
    });
    this.multiFocus = new MultiFocus({
      W: sizes.multi.width,
      H: sizes.multi.height,
      ticEntities,
      graphIndex: 1,
      ...shared,
    });
    this.rectFocus = new RectFocus({
      W: sizes.rect.width,
      H: sizes.rect.height,
      graphIndex: 2,
      ...shared,
    });
  }

  // The whole draw sequence, re-run on a resize. Only the first run resets redux
  // (`shouldReset`); a resize must not discard the user's zoom, threshold or selection.
  mountCharts(shouldReset = false): void {
    const {
      curveSt, feature, ticEntities, hplcMsSt,
      tTrEndPts, layoutSt,
      isUiAddIntgSt, isUiNoBrushSt,
      isHidden,
      resetAllAct, uiSt,
      editPeakSt,
    } = this.props;
    // Width before the destroy below (a page scrollbar can come and go with the content
    // being removed); height after, via ContainerSize.target -- see its own comment for
    // why an unbounded pane's height must come from that width and a fixed fallback
    // aspect instead of a live clientHeight read.
    const lineWidth = this.lineSize.measureWidth();
    const multiWidth = this.multiSize.measureWidth();
    const rectWidth = this.rectSize.measureWidth();
    drawDestroy(this.rootKlassMulti);
    drawDestroy(this.rootKlassLine);
    drawDestroy(this.rootKlassRect);
    const sizes: PaneSizes = {
      line: clampPaneSize(this.lineSize.target(lineWidth)),
      multi: clampPaneSize(this.multiSize.target(multiWidth)),
      rect: clampPaneSize(this.rectSize.target(rectWidth)),
    };
    this.currentSizes = sizes;
    if (shouldReset) {
      resetAllAct(feature);
    }
    this.createFocuses(sizes);

    const { zoom } = uiSt;
    const { sweepExtent } = zoom;

    const uvvisViewFeature = this.extractUvvisView();
    let uvvisSeed: Point2D[] = [];
    if (uvvisViewFeature?.data?.[0]) {
      const currentData = uvvisViewFeature.data[0];
      const { x, y } = currentData;
      uvvisSeed = toSeed(x, y);
    }
    const seededXExtent = this.maybeSeedUnionXExtent(layoutSt, uvvisSeed, ticEntities);
    drawMain(this.rootKlassLine, sizes.line.width, sizes.line.height, LIST_BRUSH_SVG_GRAPH.LINE);
    this.lineFocus.create({
      filterSeed: uvvisSeed,
      filterPeak: [],
      tTrEndPts,
      layoutSt,
      isUiNoBrushSt: true,
      sweepExtentSt: withSeededExtent(sweepExtent[0], seededXExtent),
      isUiAddIntgSt,
      editPeakSt,
      hplcMsSt,
    });
    drawLabel(this.rootKlassLine, null, 'Minutes', 'Intensity');
    drawDisplay(this.rootKlassLine, false);

    const multiSize = sizes.multi;
    drawMain(this.rootKlassMulti, multiSize.width, multiSize.height, LIST_BRUSH_SVG_GRAPH.MULTI);
    this.multiFocus.create({
      ticEntities,
      curveSt,
      hplcMsSt,
      tTrEndPts,
      layoutSt,
      sweepExtentSt: withSeededExtent(sweepExtent[1], seededXExtent),
      isUiAddIntgSt,
      isUiNoBrushSt,
    });
    drawLabel(this.rootKlassMulti, null, 'Minutes', 'Intensity');
    drawDisplay(this.rootKlassMulti, isHidden);

    // Seed the m/z pane with the scan that is currently selected rather than with an
    // empty series. On first mount there is none and this stays [] as before - but a
    // resize remount happens long after componentDidUpdate has drawn a scan here, and
    // recreating the pane empty would silently wipe it with nothing to redraw it.
    const subViewFeature = this.extractSubView();
    let subSeed: Point2D[] = [];
    let subTrEndPts: Point2D[] = tTrEndPts;
    let subLabel: string | number | null = null;
    if (subViewFeature?.data?.[0]) {
      const { x, y } = subViewFeature.data[0];
      subSeed = toSeed(x, y);
      subTrEndPts = convertThresEndPts(subViewFeature, hplcMsSt?.threshold?.value);
      const pageValue = parsePageValue(subViewFeature);
      subLabel = Number.isFinite(pageValue)
        ? pageValue
        : (subViewFeature?.pageValue ?? subViewFeature?.page ?? null);
    }
    drawMain(this.rootKlassRect, sizes.rect.width, sizes.rect.height, LIST_BRUSH_SVG_GRAPH.RECT);
    this.rectFocus.create({
      filterSeed: subSeed,
      filterPeak: [],
      tTrEndPts: subTrEndPts,
      layoutSt,
      isUiNoBrushSt: true,
      sweepExtentSt: sweepExtent[2],
    });
    drawLabel(
      this.rootKlassRect,
      subLabel != null ? `${subLabel} min` : null,
      'm/z',
      'Intensity',
    );
    drawDisplay(this.rootKlassRect, false);
  }

  // Seeds sweepExtent[0]/[1] with the same x-domain (via seedLcmsUnionExtentAct,
  // reusing the existing lcmsSyncX mirroring in updateZoom) whenever both are
  // still unset (before any zoom, or right after a zoom reset) OR still hold
  // exactly what we ourselves seeded last time — so a TIC polarity switch (a
  // different retention-time range, with sweepExtent untouched) keeps tracking
  // the data instead of freezing on the first-seeded domain, while a real user
  // zoom (sweepExtent no longer matching our last seed) is never overridden.
  // Skips seeding while either side has no data yet, rather than committing a
  // partial union that would get stuck once one side's data arrives late.
  //
  // Returns the union whenever it dispatches a new one, so the caller can use
  // it directly for the panes' create()/update() calls in this same render —
  // dispatching alone wouldn't reach this.props until the next render, and
  // building create()/update() from the still-stale (pre-dispatch) sweepExtent
  // would auto-fit each pane to only its own data for one visible frame.
  maybeSeedUnionXExtent(
    layoutSt: string,
    uvvisSeed: Point2D[],
    ticEntities: AnyRecord[],
  ): XExtent | null {
    const { uiSt, seedLcmsUnionExtentAct } = this.props;
    const sweepExtent = uiSt?.zoom?.sweepExtent;
    if (!Array.isArray(sweepExtent)) return null;

    const isOursOrUnset = (entry: AnyRecord | undefined): boolean => (
      !entry?.xExtent || sameXExtent(entry.xExtent, this.lastSeededXExtent)
    );
    if (!isOursOrUnset(sweepExtent[0]) || !isOursOrUnset(sweepExtent[1])) return null;

    const unionXExtent = computeLcmsUnionXExtent(layoutSt, uvvisSeed, ticEntities);
    if (!unionXExtent || sameXExtent(unionXExtent, this.lastSeededXExtent)) return null;

    this.lastSeededXExtent = unionXExtent;
    seedLcmsUnionExtentAct(unionXExtent);
    return unionXExtent;
  }

  extractUvvisView(): AnyRecord | null {
    const { uvvisEntities, hplcMsSt } = this.props;
    if (!uvvisEntities || !uvvisEntities[0]) {
      return null;
    }
    const { features } = extractParams(uvvisEntities[0], null, null);
    let featuresArr: AnyRecord[] = [];
    if (Array.isArray(features)) {
      featuresArr = features;
    } else if (features && typeof features === 'object') {
      featuresArr = Object.values(features);
    }
    if (featuresArr.length === 0) {
      return null;
    }
    const { uvvis } = hplcMsSt;
    const { wavelengthIdx } = uvvis;
    if (wavelengthIdx < 0 || wavelengthIdx >= featuresArr.length) {
      return null;
    }
    return featuresArr[wavelengthIdx];
  }

  extractSubView(): AnyRecord | null {
    const { uiSt, mzEntities, hplcMsSt } = this.props;
    const { polarity } = hplcMsSt.tic;
    const pickEntity = mzEntities?.find((ent) => (
      getLcMsInfo(ent).polarity === polarity
    )) || mzEntities?.[0];
    if (!pickEntity || !pickEntity.layout) return null;

    const { features } = extractParams(pickEntity, null, null);
    let featuresArr: AnyRecord[] = [];
    if (Array.isArray(features)) featuresArr = features;
    else if (features && typeof features === 'object') featuresArr = Object.values(features);
    if (featuresArr.length === 0) return null;

    const { subViewerAt } = uiSt;
    const pageValues = featuresArr
      .map((fe) => parsePageValue(fe))
      .filter((val): val is number => Number.isFinite(val));
    if (pageValues.length === 0) return featuresArr[0];

    let requestedPageValue: number;
    if (subViewerAt != null && Number.isFinite(subViewerAt.x)) {
      requestedPageValue = subViewerAt.x;
    } else if (Number.isFinite(hplcMsSt.tic.currentPageValue)) {
      requestedPageValue = hplcMsSt.tic.currentPageValue;
    } else {
      requestedPageValue = pageValues[Math.floor(pageValues.length / 2)];
    }
    const closestPage = findClosest(pageValues, requestedPageValue);
    const selectFeature = featuresArr.find((fe) => {
      const value = parsePageValue(fe);
      return Number.isFinite(value) && Math.abs((value as number) - (closestPage as number)) < 1e-9;
    });
    return selectFeature || featuresArr[0];
  }

  notifyHostOnSubViewerChange(prevProps: ViewerLineRectProps): void {
    const {
      uiSt, hplcMsSt, mzEntities, onLcmsPageRequest, updateCurrentPageValueAct,
    } = this.props;
    const subViewerAt = uiSt?.subViewerAt;
    if (!subViewerAt || !Number.isFinite(subViewerAt.x)) return;

    const prevSubViewerAt = prevProps?.uiSt?.subViewerAt;
    const sameClickAsBefore = prevSubViewerAt
      && Number.isFinite(prevSubViewerAt.x)
      && Math.abs(subViewerAt.x - prevSubViewerAt.x) < 1e-9
      && Math.abs((subViewerAt.y ?? 0) - (prevSubViewerAt.y ?? 0)) < 1e-9;
    if (sameClickAsBefore) return;

    const { polarity } = hplcMsSt.tic;
    const pickEntity = mzEntities?.find((ent) => (
      getLcMsInfo(ent).polarity === polarity
    )) || mzEntities?.[0];
    if (!pickEntity || !pickEntity.layout) return;

    const { features } = extractParams(pickEntity, null, null);
    let featuresArr: AnyRecord[] = [];
    if (Array.isArray(features)) featuresArr = features;
    else if (features && typeof features === 'object') featuresArr = Object.values(features);

    const pageValues = featuresArr
      .map((fe) => parsePageValue(fe))
      .filter((val): val is number => Number.isFinite(val));

    const requestedRt = subViewerAt.x;
    const matchesLoadedScan = pageValues.some((pv) => Math.abs(pv - requestedRt) < 1e-5);
    const needsRemoteFetch = !matchesLoadedScan;

    const exactFeature = featuresArr.find((fe) => {
      const value = parsePageValue(fe);
      return Number.isFinite(value) && Math.abs((value as number) - requestedRt) < 1e-9;
    });
    const requestRetentionTime = exactFeature?.pageSymbol
      ?? exactFeature?.page
      ?? exactFeature?.pageValue
      ?? requestedRt;

    const persistedRt = needsRemoteFetch
      ? requestedRt
      : findClosest(pageValues, requestedRt);

    const prevPersistedRt = hplcMsSt.tic.currentPageValue;
    if (
      !Number.isFinite(prevPersistedRt)
      || Math.abs((persistedRt as number) - prevPersistedRt) > 1e-5
    ) {
      updateCurrentPageValueAct(persistedRt);
    }

    if (needsRemoteFetch && typeof onLcmsPageRequest === 'function') {
      onLcmsPageRequest({
        retentionTime: requestRetentionTime,
        polarity,
        trigger: 'user_click',
      });
    }
  }

  render(): React.ReactElement {
    const {
      classes = {}, hplcMsSt, selectWavelengthAct, updateTicAct, selectCurveAct,
      feature, zoomInAct, uiSt, ticEntities, mzEntities, omitUvvisToolbarRow,
      onLcmsPageRequest,
    } = this.props;
    const resolvedFeature = feature || {};
    const hasEdit = !!resolvedFeature?.data?.[0]?.x?.length;
    const isMsLoading = isLcmsMsPageLoading(mzEntities, hplcMsSt);
    const handleTicChanged = (event: SelectChangeEvent<any>) => {
      const selectedPolarity = event.target.value;
      updateTicAct({ polarity: selectedPolarity });
      const targetEntity = ticEntities?.find((ent) => (
        getLcMsInfo(ent).polarity === selectedPolarity
      ));
      if (targetEntity?.curveIdx !== undefined) {
        selectCurveAct(targetEntity.curveIdx);
      }
      const rt = hplcMsSt?.tic?.currentPageValue;
      // Always notify the host on polarity change so it can fetch the mz page for the
      // other trace. If RT is not set yet, pass undefined — ELN resolves initial RT.
      if (typeof onLcmsPageRequest === 'function') {
        onLcmsPageRequest({
          retentionTime: Number.isFinite(rt) ? rt : undefined,
          polarity: selectedPolarity,
          trigger: 'tic_polarity',
        });
      }
    };
    const handleWavelengthChange = (event: SelectChangeEvent<any>) => {
      selectWavelengthAct(event);
    };
    return (
      <div
        className={`${LIST_HOST_HOOK_CLASS.LCMS_STACK} ${classes.lcMsStackRoot}`}
      >
        {
          omitUvvisToolbarRow ? null : (
            <div className={classes.lcMsToolbarRow}>
              <div className={classes.lcMsToolbarLeft}>
                {
                  zoomView(classes, 0, uiSt, zoomInAct)
                }
                {
                  wavelengthSelect(classes, hplcMsSt, handleWavelengthChange)
                }
                <Integration />
                <Peak feature={resolvedFeature} />
                {
                  (() => {
                    const hist = hplcMsSt?.uvvisEditHistory || { past: [], future: [] };
                    const canUndo = hist.past && hist.past.length > 0;
                    const canRedo = hist.future && hist.future.length > 0;
                    return (
                      <span className={classes.group} style={{ display: 'inline-flex', alignItems: 'center' }}>
                        <Tooltip title={<span className="txt-sv-tp">Undo</span>}>
                          <MuButton
                            className="btn-sv-bar-uvvis-undo"
                            disabled={!canUndo}
                            onClick={this.handleUvvisUndo}
                          >
                            <UndoIcon className={classes.icon} />
                          </MuButton>
                        </Tooltip>
                        <Tooltip title={<span className="txt-sv-tp">Redo</span>}>
                          <MuButton
                            className="btn-sv-bar-uvvis-redo"
                            disabled={!canRedo}
                            onClick={this.handleUvvisRedo}
                          >
                            <RedoIcon className={classes.icon} />
                          </MuButton>
                        </Tooltip>
                      </span>
                    );
                  })()
                }
              </div>
              <div className={classes.lcMsToolbarRight} />
            </div>
          )
        }
        <div className={LIST_ROOT_SVG_GRAPH.LINE} ref={this.lineRef} />
        <div className={classes.lcMsToolbarRow}>
          <div className={classes.lcMsToolbarLeft}>
            {
              zoomView(classes, 1, uiSt, zoomInAct)
            }
            {
              ticSelect(classes, hplcMsSt, handleTicChanged)
            }
            <span style={{ display: 'inline-flex' }}>
              <PeakGroup feature={resolvedFeature} graphIndex={1} />
            </span>
          </div>
          <div className={classes.lcMsToolbarRight} />
        </div>
        <div className={LIST_ROOT_SVG_GRAPH.MULTI} ref={this.multiRef} />
        <div className={classes.lcMsToolbarRow}>
          <div className={classes.lcMsToolbarLeft}>
            {
              zoomView(classes, 2, uiSt, zoomInAct)
            }
            <Threshold feature={resolvedFeature} hasEdit={hasEdit} />
          </div>
          <div className={classes.lcMsToolbarRight} />
        </div>
        <div className={`${LIST_HOST_HOOK_CLASS.LCMS_GRAPH_PANEL} ${classes.lcMsGraphPanel}`}>
          <div className={LIST_ROOT_SVG_GRAPH.RECT} ref={this.rectRef} />
          {
            isMsLoading ? (
              <div
                className={classes.lcMsLoadingOverlay}
                data-testid="lcms-ms-loading"
                aria-label="Loading MS spectrum"
              >
                <div className={classes.lcMsLoadingIndicator}>
                  <CircularProgress size={28} />
                </div>
              </div>
            ) : null
          }
        </div>
      </div>
    );
  }
}

ViewerLineRect.defaultProps = {
  feature: {},
  isHidden: false,
  omitUvvisToolbarRow: false,
  onLcmsPageRequest: null,
};

const mapStateToProps = (
  state: RootState,
  props: ViewerLineRectOwnProps,
): ViewerLineRectStateProps => (
  {
    curveSt: state.curve,
    tTrEndPts: ToThresEndPts(state, props) as Point2D[],
    isUiAddIntgSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.INTEGRATION_ADD,
    isUiNoBrushSt: LIST_NON_BRUSH_TYPES.indexOf(state.ui.sweepType) < 0,
    uiSt: state.ui,
    layoutSt: state.layout,
    hplcMsSt: state.hplcMs,
    editPeakSt: state.editPeak.present,
    integrationSt: state.integration.present,
    sweepExtentSt: state.ui.sweepExtent,
  }
);

const mapDispatchToProps = (dispatch: Dispatch): ViewerLineRectDispatchProps => (
  bindActionCreators({
    resetAllAct: resetAll,
    clickUiTargetAct: clickUiTarget,
    selectUiSweepAct: selectUiSweep,
    scrollUiWheelAct: scrollUiWheel,
    selectWavelengthAct: selectWavelength,
    updateTicAct: changeTic,
    selectCurveAct: selectCurve,
    zoomInAct: setUiSweepType,
    updateCurrentPageValueAct: updateCurrentPageValue,
    uvvisUndoAct: uvvisUndo,
    uvvisRedoAct: uvvisRedo,
    seedLcmsUnionExtentAct: seedLcmsUnionExtent,
  }, dispatch)
);

// Unconnected class, exported for direct unit testing (e.g. maybeSeedUnionXExtent)
// without mounting the full redux-connected component.
export { ViewerLineRect as UnconnectedViewerLineRect };

// export default connect(mapStateToProps, mapDispatchToProps)(ViewerLineRect);
export default compose<React.ComponentType<ViewerLineRectOwnProps>>(
  connect(mapStateToProps, mapDispatchToProps),
  withStyles(styles),
)(ViewerLineRect);
