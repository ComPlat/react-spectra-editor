import { undoRedoActions, undoRedoConfig } from '../../../reducers/undo_redo_config';
import statusReducer from '../../../reducers/reducer_status';
import jcampReducer from '../../../reducers/reducer_jcamp';
import voltammetryReducer from '../../../reducers/reducer_voltammetry';
import standaloneJcampReducer from '../../../standalone/reducers/reducer_jcamp';
import { FILE as STANDALONE_FILE } from '../../../standalone/constants/action_type';
import {
  CYCLIC_VOLTA_METRY,
  EDITPEAK,
  INTEGRATION,
  JCAMP,
} from '../../../constants/action_type';
import type { AnyRecord } from '../../../types/index';

describe('undoRedoConfig', () => {
  it('excludes dead/init INTEGRATION.RESET_ALL_RDC with no undefined entries and sets neverSkipReducer to boolean true', () => {
    expect(undoRedoActions).not.toContain(INTEGRATION.RESET_ALL_RDC);
    expect(undoRedoActions.every((action) => typeof action === 'string')).toBe(true);
    expect(undoRedoConfig.neverSkipReducer).toBe(true);
  });
});

describe('statusReducer', () => {
  it('preserves state on unknown actions and resets btnSubmit on EDITPEAK actions', () => {
    const activeState = { btnSubmit: true, keep: 'yes' } as AnyRecord;
    expect(statusReducer(activeState as any, { type: 'UNKNOWN_ACTION' })).toBe(activeState);

    expect(statusReducer(activeState as any, { type: EDITPEAK.ADD_POSITIVE })).toEqual({
      btnSubmit: false,
      keep: 'yes',
    });
    expect(statusReducer(activeState as any, { type: EDITPEAK.RM_POSITIVE })).toEqual({
      btnSubmit: false,
      keep: 'yes',
    });
    expect(statusReducer(activeState as any, { type: EDITPEAK.ADD_NEGATIVE })).toEqual({
      btnSubmit: false,
      keep: 'yes',
    });
    expect(statusReducer(activeState as any, { type: EDITPEAK.RM_NEGATIVE })).toEqual({
      btnSubmit: false,
      keep: 'yes',
    });
  });
});

describe('standalone jcampReducer', () => {
  it('preserves others on unrelated actions and resets others when a new main file loads or fails', () => {
    const populatedState = standaloneJcampReducer(undefined, {
      type: 'JCAMP_ADD_OTHERS_RDC',
      payload: { jcamp: { title: 'IR' } },
    });
    expect(populatedState.others).toHaveLength(1);
    const nextState = standaloneJcampReducer(populatedState, { type: 'UNKNOWN_ACTION' });
    expect(nextState).toBe(populatedState);
    expect(nextState.others).toHaveLength(1);

    expect(standaloneJcampReducer(populatedState, { type: STANDALONE_FILE.ADD_DONE }).others).toEqual([]);
    expect(standaloneJcampReducer(populatedState, { type: STANDALONE_FILE.CONVERT_DONE }).others).toEqual([]);
    expect(standaloneJcampReducer(populatedState, { type: STANDALONE_FILE.ADD_FAIL }).others).toEqual([]);
    expect(standaloneJcampReducer(populatedState, { type: STANDALONE_FILE.CONVERT_FAIL }).others).toEqual([]);
  });
});

describe('jcampReducer', () => {
  it('does not mutate previous state.jcamps across ADD_OTHERS, TOGGLE_SHOW, and RM_OTHERS_ONE', () => {
    const state0 = jcampReducer(undefined, { type: 'INIT' });
    const prevJcamps = state0.jcamps;

    const state1 = jcampReducer(state0, {
      type: JCAMP.ADD_OTHERS,
      payload: { others: [{ name: 'c1' }, { name: 'c2' }], addOthersCb: false },
    });
    expect(state1.jcamps).not.toBe(prevJcamps);
    expect(state0.jcamps[0].others).toEqual([]);

    const prevJcamps1 = state1.jcamps;
    const state2 = jcampReducer(state1, { type: JCAMP.TOGGLE_SHOW, payload: 0 });
    expect(state2.jcamps).not.toBe(prevJcamps1);
    expect(state1.jcamps[0].others[0].show).toBe(true);
    expect(state2.jcamps[0].others[0].show).toBe(false);

    const prevJcamps2 = state2.jcamps;
    const state3 = jcampReducer(state2, { type: JCAMP.RM_OTHERS_ONE, payload: 0 });
    expect(state3.jcamps).not.toBe(prevJcamps2);
    expect(state2.jcamps[0].others).toHaveLength(2);
    expect(state3.jcamps[0].others).toHaveLength(1);
  });
});

describe('voltammetryReducer', () => {
  it('does not mutate previous state.spectraList, list, origin, or history across mutations', () => {
    const s0 = voltammetryReducer(undefined, { type: 'INIT' });
    const s1 = voltammetryReducer(s0, {
      type: CYCLIC_VOLTA_METRY.ADD_PAIR_PEAKS,
      payload: 0,
    });
    expect(s1.spectraList).not.toBe(s0.spectraList);
    expect(s0.spectraList).toHaveLength(0);

    const s2 = voltammetryReducer(s1, {
      type: CYCLIC_VOLTA_METRY.ADD_MAX_PEAK,
      payload: { peak: { x: 0.5, y: 10 }, index: 0, jcampIdx: 0 },
    });
    expect(s2.spectraList).not.toBe(s1.spectraList);
    expect(s1.spectraList[0].list[0].max).toBeNull();

    const s3 = voltammetryReducer(s2, {
      type: CYCLIC_VOLTA_METRY.ADD_PECKER,
      payload: { peak: { x: 0.2, y: 5 }, index: 0, jcampIdx: 0 },
    });
    expect(s3.spectraList).not.toBe(s2.spectraList);
    expect(s2.spectraList[0].list[0].pecker).toBeUndefined();

    const s4 = voltammetryReducer(s3, {
      type: CYCLIC_VOLTA_METRY.SELECT_REF_PEAK,
      payload: { index: 0, jcampIdx: 0, checked: true },
    });
    expect(s4.spectraList).not.toBe(s3.spectraList);
    expect(s3.spectraList[0].list[0].isRef).toBe(false);
    expect(s3.spectraList[0].history).toHaveLength(0);
    expect(s4.spectraList[0].history).toHaveLength(1);

    const s5 = voltammetryReducer(s4, {
      type: CYCLIC_VOLTA_METRY.SET_REF,
      payload: { jcampIdx: 0 },
    });
    expect(s5.spectraList).not.toBe(s4.spectraList);
    expect(s4.spectraList[0].list[0].max).toEqual({ x: 0.5, y: 10 });
    expect(s4.spectraList[0].history).toHaveLength(1);
    expect(s5.spectraList[0].history).toHaveLength(2);

    const s6 = voltammetryReducer(s5, {
      type: CYCLIC_VOLTA_METRY.REMOVE_PECKER,
      payload: { index: 0, jcampIdx: 0 },
    });
    expect(s6.spectraList).not.toBe(s5.spectraList);
    expect(s5.spectraList[0].list[0].pecker).not.toBeNull();
    expect(s6.spectraList[0].list[0].pecker).toBeNull();

    const s7 = voltammetryReducer(s6, {
      type: CYCLIC_VOLTA_METRY.REMOVE_MAX_PEAK,
      payload: { index: 0, jcampIdx: 0 },
    });
    expect(s7.spectraList).not.toBe(s6.spectraList);
    expect(s6.spectraList[0].list[0].max).not.toBeNull();
    expect(s7.spectraList[0].list[0].max).toBeNull();

    const s8 = voltammetryReducer(s7, {
      type: CYCLIC_VOLTA_METRY.REMOVE_PAIR_PEAKS,
      payload: { index: 0, jcampIdx: 0 },
    });
    expect(s8.spectraList).not.toBe(s7.spectraList);
    expect(s7.spectraList[0].list).toHaveLength(1);
    expect(s7.spectraList[0].origin).toHaveLength(1);
    expect(s8.spectraList[0].list).toHaveLength(0);
    expect(s8.spectraList[0].origin).toHaveLength(0);
  });
});
