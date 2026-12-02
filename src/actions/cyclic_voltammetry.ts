import { CYCLIC_VOLTA_METRY } from '../constants/action_type';

const addNewCylicVoltaPairPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS,
  payload,
});

const removeCylicVoltaPairPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.REMOVE_PAIR_PEAKS,
  payload,
});

const addCylicVoltaMaxPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
  payload,
});

const removeCylicVoltaMaxPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK,
  payload,
});

const addCylicVoltaMinPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.ADD_MIN_PEAK,
  payload,
});

const removeCylicVoltaMinPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.REMOVE_MIN_PEAK,
  payload,
});

const setWorkWithMaxPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.WORK_WITH_MAX_PEAK,
  payload,
});

const selectPairPeak = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.SELECT_PAIR_PEAK,
  payload,
});

const addCylicVoltaPecker = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.ADD_PECKER,
  payload,
});

const removeCylicVoltaPecker = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.REMOVE_PECKER,
  payload,
});

const selectRefPeaks = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.SELECT_REF_PEAK,
  payload,
});

const setCylicVoltaRefFactor = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.SET_FACTOR,
  payload,
});

const setCylicVoltaRef = <T = any>(payload: T) => ({
  type: CYCLIC_VOLTA_METRY.SET_REF,
  payload,
});

const setCyclicVoltaAreaValue = (value: number | string) => ({
  type: CYCLIC_VOLTA_METRY.SET_AREA_VALUE,
  payload: { value },
});

const setCyclicVoltaAreaUnit = (unit: string) => ({
  type: CYCLIC_VOLTA_METRY.SET_AREA_UNIT,
  payload: { unit },
});

const toggleCyclicVoltaDensity = <T = any>(payload?: T) => ({
  type: CYCLIC_VOLTA_METRY.TOGGLE_DENSITY,
  payload,
});

export {
  addNewCylicVoltaPairPeak, removeCylicVoltaPairPeak,
  addCylicVoltaMaxPeak, removeCylicVoltaMaxPeak,
  addCylicVoltaMinPeak, removeCylicVoltaMinPeak,
  setWorkWithMaxPeak, selectPairPeak,
  addCylicVoltaPecker, removeCylicVoltaPecker,
  selectRefPeaks, setCylicVoltaRefFactor,
  setCylicVoltaRef,
  setCyclicVoltaAreaValue,
  setCyclicVoltaAreaUnit,
  toggleCyclicVoltaDensity,
};
