import { runSaga } from 'redux-saga';

import multiplicitySagas from '../../../sagas/saga_multiplicity';
import managerSagas from '../../../sagas/saga_ui';
import { MULTIPLICITY, UI } from '../../../constants/action_type';
import { LIST_LAYOUT } from '../../../constants/list_layout';
import { LIST_UI_SWEEP_TYPE } from '../../../constants/list_ui';
import type { AnyRecord } from '../../../types/index';

const findWorker = (effects: any[], actionType: string) => {
  const match = effects.find((eff) => eff?.payload?.args?.[0] === actionType);
  if (!match) {
    throw new Error(`No saga worker registered for ${actionType}`);
  }
  return match.payload.args[1];
};

const addUiPeakToStack = findWorker(multiplicitySagas, MULTIPLICITY.PEAK_ADD_BY_UI_SAG);
const rmPanelPeakFromStack = findWorker(multiplicitySagas, MULTIPLICITY.PEAK_RM_BY_PANEL);
const clickUiTarget = findWorker(managerSagas, UI.CLICK_TARGET);

describe('sagas handle zero coordinates and preserve immutability', () => {
  it('adds a peak at x = 0 (0 ppm) to the multiplicity stack and ignores non-finite coords', async () => {
    const dispatched: AnyRecord[] = [];
    const state = {
      meta: {
        peaks: {
          observeFrequency: 400,
          intervalL: [],
          intervalR: [],
          deltaX: 0.001,
        },
      },
      curve: { curveIdx: 0 },
      multiplicity: {
        present: {
          selectedIdx: 0,
          multiplicities: [
            {
              shift: 0,
              smExtext: { xL: -1, xU: 1 },
              edited: false,
              stack: [
                {
                  xExtent: { xL: -1, xU: 1 },
                  yExtent: { yL: 0, yU: 100 },
                  peaks: [{ x: 0.2, y: 10 }],
                  mpyType: 's',
                  js: [],
                },
              ],
            },
          ],
        },
      },
    };

    await runSaga(
      { dispatch: (action) => dispatched.push(action as AnyRecord), getState: () => state },
      addUiPeakToStack,
      { type: MULTIPLICITY.PEAK_ADD_BY_UI_SAG, payload: { x: 0, y: 10 } },
    ).toPromise();

    expect(dispatched).toHaveLength(1);
    expect(dispatched[0].type).toBe(MULTIPLICITY.PEAK_ADD_BY_UI_RDC);
    expect(dispatched[0].payload.multiplicities[0].stack[0].peaks).toContainEqual({ x: 0, y: 10 });

    const dispatchedInvalid: AnyRecord[] = [];
    await runSaga(
      { dispatch: (action) => dispatchedInvalid.push(action as AnyRecord), getState: () => state },
      addUiPeakToStack,
      { type: MULTIPLICITY.PEAK_ADD_BY_UI_SAG, payload: { x: undefined, y: 10 } },
    ).toPromise();
    expect(dispatchedInvalid).toHaveLength(0);
  });

  it('does not mutate previous multiplicities array when removing the final peak', async () => {
    const dispatched: AnyRecord[] = [];
    const entry = {
      shift: 0,
      smExtext: { xL: 1, xU: 2 },
      edited: false,
      stack: [
        {
          xExtent: { xL: 1, xU: 2 },
          yExtent: { yL: 0, yU: 100 },
          peaks: [{ x: 1.5, y: 10 }],
          mpyType: 's',
          js: [],
        },
      ],
    };
    const origMultiplicities = [entry];
    const state = {
      meta: {
        peaks: {
          observeFrequency: 400,
          intervalL: [],
          intervalR: [],
          deltaX: 0.001,
        },
      },
      curve: { curveIdx: 0 },
      multiplicity: {
        present: {
          selectedIdx: 0,
          multiplicities: origMultiplicities,
        },
      },
    };

    await runSaga(
      { dispatch: (action) => dispatched.push(action as AnyRecord), getState: () => state },
      rmPanelPeakFromStack,
      {
        type: MULTIPLICITY.PEAK_RM_BY_PANEL,
        payload: { peak: { x: 1.5, y: 10 }, xExtent: { xL: 1, xU: 2 } },
      },
    ).toPromise();

    expect(dispatched).toHaveLength(1);
    expect(dispatched[0].type).toBe(MULTIPLICITY.PEAK_RM_BY_PANEL_RDC);
    expect(dispatched[0].payload.multiplicities).not.toBe(origMultiplicities);
    expect(origMultiplicities[0]).toBe(entry);
    expect(origMultiplicities[0].stack).toHaveLength(1);
    expect(dispatched[0].payload.multiplicities[0].stack).toEqual([]);
  });

  it.each([
    { xL: 0, xU: 1.5 },
    { xL: -1.5, xU: 0 },
  ])('dispatches MULTIPLICITY.ONE_CLICK_BY_UI for zero-bound extent %o', async ({ xL, xU }) => {
    const dispatched: AnyRecord[] = [];
    const state = {
      ui: { sweepType: LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_CLICK },
      curve: { curveIdx: 0 },
      hplcMs: { uvvis: {} },
      layout: LIST_LAYOUT.H1,
    };

    await runSaga(
      { dispatch: (action) => dispatched.push(action as AnyRecord), getState: () => state },
      clickUiTarget,
      {
        type: UI.CLICK_TARGET,
        onPeak: true,
        payload: { xL, xU },
      },
    ).toPromise();

    expect(dispatched).toEqual([
      {
        type: MULTIPLICITY.ONE_CLICK_BY_UI,
        payload: { payloadData: { xL, xU }, curveIdx: 0 },
      },
    ]);
  });
});
