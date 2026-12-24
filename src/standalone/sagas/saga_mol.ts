import {
  call, put, takeEvery, select,
} from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';

import { MOL } from '../constants/action_type';
import { VerifyMolExt, VerifySize } from '../utils/util_file';
import FetcherMol from '../fetchers/fetcher_mol';
import type { StandaloneRootState } from '../reducers/index';
import type { AnyRecord, AppAction } from '../../types/index';

function* analysisMol(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;
  const { mol } = payload;
  const isValidMolExt = VerifyMolExt(mol);
  const isValidSize = VerifySize(mol);

  if (isValidMolExt && isValidSize) {
    yield put({
      type: MOL.ADD_DONE,
      payload,
    });
  } else {
    yield put({
      type: MOL.ADD_FAIL,
      payload,
    });
  }
}

const getMolSrc = (state: StandaloneRootState) => state.mol.src;

function* convertMol(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;
  const mol = payload.mol || (yield select(getMolSrc));
  const rsp: AnyRecord | void = yield call(FetcherMol.convertMol, { mol });

  if (rsp && rsp.status) {
    const { smi, mass, svg } = rsp;
    yield put({
      type: MOL.CONVERT_DONE,
      payload: {
        mol, smi, mass, svg,
      },
    });
  } else {
    yield put({
      type: MOL.CONVERT_FAIL,
      payload: { error: rsp && rsp.error },
    });
  }
}

const molSagas: ForkEffect[] = [
  takeEvery(MOL.ADD_INIT, analysisMol),
  takeEvery(MOL.ADD_DONE, convertMol),
];

export default molSagas;
