/* eslint-disable prefer-object-spread, default-param-last */
import { JCAMP, MANAGER } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export interface JcampOtherItem extends AnyRecord {
  show?: boolean;
}

export interface JcampCurve {
  others: JcampOtherItem[];
  addOthersCb: any;
}

export interface JcampState {
  selectedIdx: number;
  jcamps: JcampCurve[];
}

const initialState: JcampState = {
  selectedIdx: 0,
  jcamps: [
    {
      others: [],
      addOthersCb: false,
    },
  ],
};

const addOthers = (
  state: JcampState,
  { others, addOthersCb }: { others: JcampOtherItem[]; addOthersCb: any },
): JcampState => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];

  if (selectedJcamp.others.length > 5) return state;
  const decoOthers = others.map((o) => Object.assign({}, o, { show: true }));

  const newJcamp = Object.assign(
    {},
    selectedJcamp,
    { others: [...decoOthers].slice(0, 5), addOthersCb },
  );
  const nextJcamps = [...jcamps];
  nextJcamps[selectedIdx] = newJcamp;

  return Object.assign({}, state, { jcamps: nextJcamps });
};

const rmOthersOne = (state: JcampState, payload: number): JcampState => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];

  const idx = payload;
  const { others } = selectedJcamp;
  const nextOther = others.filter((_, i) => i !== idx);

  const newJcamp = Object.assign({}, selectedJcamp, { others: nextOther });
  const nextJcamps = [...jcamps];
  nextJcamps[selectedIdx] = newJcamp;
  return Object.assign({}, state, { jcamps: nextJcamps });
};

const toggleShow = (state: JcampState, payload: number): JcampState => {
  const { selectedIdx, jcamps } = state;
  const selectedJcamp = jcamps[selectedIdx];

  const idx = payload;
  const { others } = selectedJcamp;
  const nextOthers = others.map((o, i) => {
    if (i !== idx) return o;
    const currentShow = o.show;
    return Object.assign({}, o, { show: !currentShow });
  });

  const newJcamp = Object.assign({}, selectedJcamp, { others: nextOthers });
  const nextJcamps = [...jcamps];
  nextJcamps[selectedIdx] = newJcamp;
  return Object.assign({}, state, { jcamps: nextJcamps });
};

const layoutReducer = (state: JcampState = initialState, action: AppAction): JcampState => {
  switch (action.type) {
    case JCAMP.ADD_OTHERS:
      return addOthers(state, action.payload);
    case JCAMP.RM_OTHERS_ONE:
      return rmOthersOne(state, action.payload);
    case JCAMP.TOGGLE_SHOW:
      return toggleShow(state, action.payload);
    case JCAMP.CLEAR_ALL:
      return initialState;
    case MANAGER.RESETALL:
      return initialState;
    default:
      return state;
  }
};

export default layoutReducer;
