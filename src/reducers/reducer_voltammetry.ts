/* eslint-disable prefer-object-spread, default-param-last */
import { CYCLIC_VOLTA_METRY } from '../constants/action_type';
import { GetCyclicVoltaPeakSeparate } from '../helpers/chem';
import type { AnyRecord, AppAction } from '../types/index';

export interface VoltammetryPoint extends AnyRecord {
  x: number;
  y: number;
}

export interface VoltammetryPairPeak {
  min: VoltammetryPoint | null;
  max: VoltammetryPoint | null;
  pecker?: VoltammetryPoint | null;
  isRef: boolean;
  e12: number | null;
  createdAt?: number;
  updatedAt?: number;
}

export interface VoltammetryShift {
  ref: VoltammetryPairPeak | null;
  val: any;
  prevValue: number;
}

export interface VoltammetrySpectraItem {
  list: VoltammetryPairPeak[];
  origin: VoltammetryPairPeak[];
  selectedIdx: number;
  isWorkMaxPeak: boolean;
  jcampIdx: number;
  shift: VoltammetryShift;
  hasRefPeak: boolean;
  history: VoltammetryPairPeak[][];
}

export interface VoltammetryState {
  spectraList: VoltammetrySpectraItem[];
  areaValue: number | '';
  areaUnit: string;
  useCurrentDensity: boolean;
}

const initialState: VoltammetryState = {
  spectraList: [],
  areaValue: 1.0,
  areaUnit: 'cm²',
  useCurrentDensity: false,
};

const initSpectra: VoltammetrySpectraItem = {
  list: [],
  origin: [],
  selectedIdx: -1,
  isWorkMaxPeak: true,
  jcampIdx: -1,
  shift: {
    ref: null, val: 0, prevValue: 0,
  },
  hasRefPeak: false,
  history: [],
};

const addPairPeak = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload !== undefined) {
    const spectraList = [...state.spectraList];
    const spectra = spectraList[payload] || {
      ...initSpectra,
      list: [],
      origin: [],
      shift: { ...initSpectra.shift },
      history: [],
    };
    const { list, selectedIdx } = spectra;
    let index = selectedIdx;
    index += 1;
    const newList = list.map((item) => {  // eslint-disable-line
      return { ...item };
    });
    newList.push({
      min: null, max: null, isRef: false, e12: null, createdAt: Date.now(),
    });

    spectraList[payload] = Object.assign({}, spectra, { list: newList, selectedIdx: index, origin: [...newList] }); // eslint-disable-line
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const removePairPeak = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload !== undefined) {
    const { index, jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      const nextList = spectra.list.filter((_, i) => i !== index);
      const nextOrigin = spectra.origin.filter((_, i) => i !== index);
      spectraList[jcampIdx] = Object.assign(
        {},
        spectra,
        { list: nextList, selectedIdx: index, origin: nextOrigin },
      );
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};

const getE12 = (data: VoltammetryPairPeak): number | null => {
  if (data.max && data.min) {
    const { max, min } = data;
    const delta = GetCyclicVoltaPeakSeparate(max.x, min.x);
    return Math.min(max.x, min.x) + 0.5 * delta;
  }
  return null;
};

const addPeak = (
  state: VoltammetryState,
  action: AppAction,
  isMax = true,
): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { peak, index, jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const { list } = spectra;
    const newList = list.map((item) => {  // eslint-disable-line
      return { ...item };
    });
    let pairPeak = newList[index];
    if (isMax) {
      pairPeak = Object.assign({}, pairPeak, { max: peak });
    } else {
      pairPeak = Object.assign({}, pairPeak, { min: peak });
    }
    pairPeak.e12 = getE12(pairPeak);
    pairPeak.updatedAt = Date.now();
    newList[index] = pairPeak;

    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList, selectedIdx: index, jcampIdx, origin: [...newList],
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const removePeak = (
  state: VoltammetryState,
  action: AppAction,
  isMax = true,
): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { index, jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const newList = spectra.list.map((item, idx) => {
      if (idx !== index) return item;
      const updated: VoltammetryPairPeak = Object.assign(
        {},
        item,
        isMax ? { max: null } : { min: null },
      );
      updated.e12 = getE12(updated);
      updated.updatedAt = Date.now();
      return updated;
    });

    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList, selectedIdx: index, jcampIdx, origin: [...newList],
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const selectPairPeak = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload !== undefined) {
    const spectraList = [...state.spectraList];
    const { index, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      spectraList[jcampIdx] = Object.assign({}, spectra, { selectedIdx: index });
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};

const setWorkWithMaxPeak = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload !== undefined) {
    const spectraList = [...state.spectraList];
    const { isMax, jcampIdx } = payload;
    const spectra = spectraList[jcampIdx];
    if (spectra) {
      spectraList[jcampIdx] = Object.assign({}, spectra, { isWorkMaxPeak: isMax });
      return Object.assign({}, state, { spectraList });
    }
    return state;
  }
  return state;
};

const addPecker = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { peak, index, jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const newList = spectra.list.map((item, idx) => (
      idx === index ? Object.assign({}, item, { pecker: peak, updatedAt: Date.now() }) : item
    ));

    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList, selectedIdx: index, jcampIdx, origin: [...newList],
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const removePecker = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { index, jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const newList = spectra.list.map((item, idx) => (
      idx === index ? Object.assign({}, item, { pecker: null, updatedAt: Date.now() }) : item
    ));

    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList, selectedIdx: index, jcampIdx, origin: [...newList],
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const setRef = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { jcampIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const {
      list, shift, hasRefPeak, history,
    } = spectra;
    const newShift = Object.assign({}, shift);
    const refPeaks = list.filter((pairPeak) => pairPeak.isRef === true);
    let offset = 0.0;
    let newList: VoltammetryPairPeak[];
    if (hasRefPeak) {
      const currRefPeaks = refPeaks[0];
      newShift.ref = currRefPeaks;
      const { val } = shift;
      const { e12 } = currRefPeaks;
      offset = (e12 as number) - val;
      newList = spectra.list.map((pairPeak) => { //eslint-disable-line
        const {
          max, min, pecker, isRef,
        } = pairPeak;
        let newMax: VoltammetryPoint | null = null;
        let newMin: VoltammetryPoint | null = null;
        let newPecker: VoltammetryPoint | null = null;
        if (max) {
          newMax = hasRefPeak
            ? { x: max.x - offset, y: max.y } : { x: max.x + parseFloat(String(offset)), y: max.y };
        }
        if (min) {
          newMin = hasRefPeak
            ? { x: min.x - offset, y: min.y } : { x: min.x + parseFloat(String(offset)), y: min.y };
        }
        if (pecker) {
          newPecker = hasRefPeak
            ? { x: pecker.x - offset, y: pecker.y } : { x: pecker.x + parseFloat(String(offset)), y: pecker.y }; //eslint-disable-line
        }
        const newPairPeak = Object.assign({}, pairPeak, { max: newMax , min: newMin, pecker: newPecker }); //eslint-disable-line
        newPairPeak.e12 = getE12(newPairPeak);
        newPairPeak.updatedAt = Date.now();
        if (isRef) {
          newShift.ref = newPairPeak;
          newShift.prevValue += offset;
        }
        return newPairPeak;
      });
    } else {
      newShift.ref = null;
      const { val } = newShift;
      offset = val;

      newList = spectra.origin.map((pairPeak) => { //eslint-disable-line
        const {
          max, min, pecker,
        } = pairPeak;
        let newMax: VoltammetryPoint | null = null;
        let newMin: VoltammetryPoint | null = null;
        let newPecker: VoltammetryPoint | null = null;
        if (max) {
          newMax = { x: max.x + parseFloat(String(val)), y: max.y };
        }
        if (min) {
          newMin = { x: min.x + parseFloat(String(val)), y: min.y };
        }
        if (pecker) {
          newPecker = { x: pecker.x + parseFloat(String(val)), y: pecker.y };
        }
        const newPairPeak = Object.assign({}, pairPeak, { max: newMax , min: newMin, pecker: newPecker, isRef: false }); //eslint-disable-line
        newPairPeak.e12 = getE12(newPairPeak);
        newPairPeak.updatedAt = Date.now();
        return newPairPeak;
      });

      newShift.prevValue = parseFloat(String(offset));
    }

    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList, history: [...history, newList], shift: newShift, jcampIdx,
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const selectRefPeaks = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { index, jcampIdx, checked } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[jcampIdx];
    const { list, shift, history } = spectra;
    const newShift = Object.assign({}, shift);
    const newList = list.map((pairPeak, idx) => (
      Object.assign({}, pairPeak, {
        isRef: idx === index ? checked : false,
        updatedAt: Date.now(),
      })
    ));
    const refPeaks = newList.filter((pairPeak) => pairPeak.isRef === true);
    const hasRefPeak = refPeaks.length > 0;
    spectraList[jcampIdx] = Object.assign(
      {},
      spectra,
      {
        list: newList,
        selectedIdx: index,
        jcampIdx,
        hasRefPeak,
        shift: newShift,
        history: [...history, newList],
      },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const selectRefFactor = (state: VoltammetryState, action: AppAction): VoltammetryState => {
  const { payload } = action;
  if (payload) {
    const { factor, curveIdx } = payload;
    const spectraList = [...state.spectraList];
    const spectra = spectraList[curveIdx];
    const { shift } = spectra;
    const newShift = Object.assign({}, shift);
    newShift.val = factor;
    spectraList[curveIdx] = Object.assign(
      {},
      spectra,
      { shift: newShift, jcampIdx: curveIdx },
    );
    return Object.assign({}, state, { spectraList });
  }
  return state;
};

const cyclicVoltaReducer = (
  state: VoltammetryState = initialState,
  action: AppAction,
): VoltammetryState => {
  switch (action.type) {
    case CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS:
      return addPairPeak(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_PAIR_PEAKS:
      return removePairPeak(state, action);
    case CYCLIC_VOLTA_METRY.ADD_MAX_PEAK:
      return addPeak(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK:
      return removePeak(state, action);
    case CYCLIC_VOLTA_METRY.ADD_MIN_PEAK:
      return addPeak(state, action, false);
    case CYCLIC_VOLTA_METRY.REMOVE_MIN_PEAK:
      return removePeak(state, action, false);
    case CYCLIC_VOLTA_METRY.WORK_WITH_MAX_PEAK:
      return setWorkWithMaxPeak(state, action);
    case CYCLIC_VOLTA_METRY.SELECT_PAIR_PEAK:
      return selectPairPeak(state, action);
    case CYCLIC_VOLTA_METRY.ADD_PECKER:
      return addPecker(state, action);
    case CYCLIC_VOLTA_METRY.REMOVE_PECKER:
      return removePecker(state, action);
    case CYCLIC_VOLTA_METRY.SET_REF:
      return setRef(state, action);
    case CYCLIC_VOLTA_METRY.SELECT_REF_PEAK:
      return selectRefPeaks(state, action);
    case CYCLIC_VOLTA_METRY.SET_FACTOR:
      return selectRefFactor(state, action);
    case CYCLIC_VOLTA_METRY.RESETALL:
      return Object.assign({}, state, { spectraList: [] });
    case CYCLIC_VOLTA_METRY.SET_AREA_VALUE: {
      const { value } = action.payload;
      if (value === '') {
        return Object.assign({}, state, { areaValue: '' as const });
      }
      const areaValue = Number.isFinite(value) ? value : state.areaValue;
      return Object.assign({}, state, { areaValue });
    }
    case CYCLIC_VOLTA_METRY.SET_AREA_UNIT: {
      const { unit } = action.payload;
      return Object.assign({}, state, { areaUnit: unit });
    }
    case CYCLIC_VOLTA_METRY.TOGGLE_DENSITY: {
      return Object.assign({}, state, { useCurrentDensity: !state.useCurrentDensity });
    }
    default:
      return state;
  }
};

export default cyclicVoltaReducer;
