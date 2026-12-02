import curveReducer from '../../../reducers/reducer_curve';
import type { CurveState as ReducerCurveState } from '../../../reducers/reducer_curve';
import { CURVE } from '../../../constants/action_type';
import { ExtractJcamp } from '../../../helpers/chem';
import nmr1HJcamp from '../../fixtures/nmr1h_jcamp';
import { LIST_LAYOUT } from '../../../constants/list_layout';

describe('Test redux curve reducer', () => {
  interface CurveState {
    listCurves: Record<string, any>[]
    curveIdx: number
  }

  interface CurveAction {
    type: string
    payload: any
  }

  let curveState: CurveState;
  let action: CurveAction;

  beforeEach(() => {
    curveState = { listCurves: [], curveIdx: 0 };
    action = { type: '', payload: null };
  });

  it('Get default state', () => {
    const newState = curveReducer(curveState as ReducerCurveState, action);
    expect(newState).toEqual(curveState);
  });

  it('Toggle normalization of curves', () => {
    action.type = CURVE.SET_NORMALIZED;
    action.payload = true;
    const { isNormalized } = curveReducer(curveState as ReducerCurveState, action);
    expect(isNormalized).toEqual(true);
  });

  it('Select the working curve', () => {
    action.type = CURVE.SELECT_WORKING_CURVE;
    action.payload = 2;
    const { curveIdx } = curveReducer(curveState as ReducerCurveState, action);
    expect(curveIdx).toEqual(2);
  });

  it('Set all curves without payload', () => {
    action.type = CURVE.SET_ALL_CURVES;
    const { listCurves } = curveReducer(curveState as ReducerCurveState, action);
    expect(listCurves).toEqual([]);
  });

  it('Set all curves', () => {
    action.type = CURVE.SET_ALL_CURVES;
    const entity = ExtractJcamp(nmr1HJcamp);
    action.payload = [entity];
    const { curveIdx, listCurves } = curveReducer(curveState as ReducerCurveState, action);
    expect(listCurves.length).toEqual(1);
    expect(curveIdx).toEqual(0);

    const convertedEntity = listCurves[0];
    const {
      layout, topic, feature, hasEdit, integration, maxminPeak, color,
    } = convertedEntity;
    expect(layout).toEqual(LIST_LAYOUT.H1);
    expect(topic && feature && integration && color).not.toBeNull();
    expect(hasEdit).toEqual(true);
    expect(maxminPeak).toBeNull();
  });

  it('Preserves the selected curve index when reloading all curves', () => {
    action.type = CURVE.SET_ALL_CURVES;
    const entity = ExtractJcamp(nmr1HJcamp);
    curveState = { listCurves: [], curveIdx: 2 };
    action.payload = [entity, entity, entity];
    const { curveIdx } = curveReducer(curveState as ReducerCurveState, action);
    expect(curveIdx).toEqual(2);
  });

  it('Uses an explicit curve index when provided', () => {
    action.type = CURVE.SET_ALL_CURVES;
    const entity = ExtractJcamp(nmr1HJcamp);
    curveState = { listCurves: [], curveIdx: 0 };
    const { curveIdx } = curveReducer(curveState as ReducerCurveState, {
      type: CURVE.SET_ALL_CURVES,
      payload: [entity, entity, entity],
      meta: { curveIdx: 1 },
    });
    expect(curveIdx).toEqual(1);
  });

  it('Toggle show all curves', () => {
    action.type = CURVE.SET_SHOULD_SHOW_ALL_CURVES;
    action.payload = true;
    const { isShowAllCurve } = curveReducer(curveState as ReducerCurveState, action);
    expect(isShowAllCurve).toEqual(true);
  });
});
