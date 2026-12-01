/* eslint-disable prefer-object-spread, default-param-last */
import { UI, MANAGER } from '../constants/action_type';
import {
  LIST_UI_VIEWER_TYPE,
  LIST_UI_SWEEP_TYPE,
} from '../constants/list_ui';
import type { AnyRecord, AppAction } from '../types/index';

export interface SweepExtent {
  xExtent: any;
  yExtent: any;
}

export interface UiZoomState {
  graphIndex: number;
  sweepExtent: SweepExtent[];
  sweepTypes: string[];
}

export interface UiState {
  viewer: string;
  sweepType: any;
  sweepExtent: any;
  jcampIdx: number;
  subViewerAt: { x: number | null; y: number | null; [key: string]: any };
  zoom: UiZoomState;
}

const initialState: UiState = {
  viewer: LIST_UI_VIEWER_TYPE.SPECTRUM,
  sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN,
  sweepExtent: { xExtent: false, yExtent: false },
  jcampIdx: 0,
  subViewerAt: { x: null, y: null },
  zoom: {
    graphIndex: 0,
    sweepExtent: [
      { xExtent: false, yExtent: false },
      { xExtent: false, yExtent: false },
      { xExtent: false, yExtent: false },
    ],
    sweepTypes: [
      LIST_UI_SWEEP_TYPE.ZOOMIN,
      LIST_UI_SWEEP_TYPE.ZOOMRESET,
      LIST_UI_SWEEP_TYPE.ZOOMRESET,
    ],
  },
};

const updateSweepType = (state: UiState, action: AppAction): UiState => {
  const { payload } = action;
  const { graphIndex, sweepType } = payload;
  if (!sweepType) {
    return Object.assign({}, state, {
      sweepType: action.payload,
      jcampIdx: action.jcampIdx,
      zoom: {
        ...state.zoom,
        sweepTypes: [
          LIST_UI_SWEEP_TYPE.ZOOMRESET,
          LIST_UI_SWEEP_TYPE.ZOOMRESET,
          LIST_UI_SWEEP_TYPE.ZOOMRESET,
        ],
      },
    });
  }
  const { zoom } = state;
  let newSweepTypes = zoom.sweepTypes.slice();
  if (sweepType === LIST_UI_SWEEP_TYPE.ZOOMIN) {
    newSweepTypes = newSweepTypes.map((val, idx) => (
      idx === graphIndex
        ? LIST_UI_SWEEP_TYPE.ZOOMIN
        : LIST_UI_SWEEP_TYPE.ZOOMRESET
    ));
  } else {
    newSweepTypes = newSweepTypes.map(() => LIST_UI_SWEEP_TYPE.ZOOMRESET);
    if (graphIndex !== undefined) {
      newSweepTypes[graphIndex] = sweepType;
    }
  }
  const newZoom = Object.assign({}, zoom, {
    sweepTypes: newSweepTypes,
    graphIndex,
  });
  return Object.assign({}, state, {
    zoom: newZoom,
    sweepType,
  });
};

const updateZoom = (state: UiState, action: AppAction): UiState => {
  const { payload } = action;
  const {
    graphIndex, zoomValue, lcmsSyncX, keepGraphIndex,
  } = payload;
  if (!zoomValue) {
    return Object.assign({}, state, {
      sweepExtent: payload,
    });
  }
  const { zoom } = state;
  const sweepExtent = Array.isArray(zoom.sweepExtent) ? [...zoom.sweepExtent] : [];
  const selectedGraph = sweepExtent[graphIndex];
  const newSweepExtent = Object.assign({}, selectedGraph, zoomValue);
  sweepExtent[graphIndex] = newSweepExtent;
  if (lcmsSyncX != null && zoomValue && zoomValue.xExtent) {
    const otherIdx = lcmsSyncX;
    const otherGraph: AnyRecord = sweepExtent[otherIdx] || {};
    sweepExtent[otherIdx] = Object.assign({}, otherGraph, {
      xExtent: zoomValue.xExtent,
      yExtent: false,
    }) as SweepExtent;
  }
  // A user zoom moves the "which pane is being zoomed" pointer that
  // saga_lcms_ui reads back on the next brush; a background seed writes slot 0
  // without the user having touched that pane, so it must leave the pointer be.
  const newZoom = Object.assign({}, zoom, {
    sweepExtent,
    graphIndex: keepGraphIndex ? zoom.graphIndex : graphIndex,
  });
  return Object.assign({}, state, {
    zoom: newZoom,
  });
};

const resetZoom = (state: UiState, action: AppAction): UiState => {
  const { payload } = action;
  const { graphIndex } = payload || {};
  if (graphIndex === undefined) {
    return Object.assign({}, state, {
      sweepExtent: { xExtent: false, yExtent: false },
    });
  }
  const { zoom } = state;
  const sweepExtent = Array.isArray(zoom.sweepExtent) ? [...zoom.sweepExtent] : [];
  const indicesToReset = (graphIndex === 0 || graphIndex === 1) ? [0, 1] : [graphIndex];
  indicesToReset.forEach((idx) => {
    const selectedGraph: AnyRecord = sweepExtent[idx] || {};
    sweepExtent[idx] = Object.assign({}, selectedGraph, {
      xExtent: false,
      yExtent: false,
    }) as SweepExtent;
  });
  return Object.assign({}, state, {
    zoom: {
      sweepExtent,
      graphIndex,
      sweepTypes: [
        LIST_UI_SWEEP_TYPE.ZOOMRESET,
        LIST_UI_SWEEP_TYPE.ZOOMRESET,
        LIST_UI_SWEEP_TYPE.ZOOMRESET,
      ],
    },
    sweepType: LIST_UI_SWEEP_TYPE.ZOOMRESET,
  });
};

const uiReducer = (state: UiState = initialState, action: AppAction): UiState => {
  switch (action.type) {
    case UI.VIEWER.SET_TYPE:
      return Object.assign({}, state, {
        viewer: action.payload,
      });
    case UI.SWEEP.SET_TYPE:
      if (action.payload.sweepType === LIST_UI_SWEEP_TYPE.ZOOMRESET
        || action.payload === LIST_UI_SWEEP_TYPE.ZOOMRESET) {
        // return Object.assign({}, state, {
        //   sweepExtent: { xExtent: false, yExtent: false },
        // });
        return resetZoom(state, action);
      }
      // return Object.assign({}, state, {
      //   sweepType: action.payload,
      //   jcampIdx: action.jcampIdx,
      // });
      return updateSweepType(state, action);
    case UI.SWEEP.SELECT_ZOOMIN: {
      // return Object.assign({}, state, {
      //   sweepExtent: action.payload,
      // });
      return updateZoom(state, action);
    }
    case UI.SUB_VIEWER.DISPLAY_VIEWER_AT:
      return Object.assign({}, state, {
        subViewerAt: action.payload,
      });
    case MANAGER.RESETALL:
      return initialState;
    default:
      return state;
  }
};

export default uiReducer;
