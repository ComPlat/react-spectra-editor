import base64 from 'base-64';
import {
  call, put, takeEvery,
} from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';
import { FN } from '../../app';

import { JCAMP, FILE } from '../constants/action_type';
import { VerifyJcampExt, VerifySize } from '../utils/util_file';
import FetcherFile from '../fetchers/fetcher_file';
import type { AnyRecord, AppAction } from '../../types/index';

function* addOthers(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;
  const jcamp = payload.jcamps[0];
  const isValidJcampExt = VerifyJcampExt(jcamp);
  const isValidSize = VerifySize(jcamp);

  if (isValidJcampExt && isValidSize) {
    const rsp: AnyRecord | void = yield call(FetcherFile.convertFile, { file: jcamp });

    if (rsp && rsp.status) {
      const origData = base64.decode(rsp.jcamp);
      const jcampData = FN.ExtractJcamp(origData);
      yield put({
        type: JCAMP.ADD_OTHERS_RDC,
        payload: { jcamp: jcampData },
      });
    } else {
      yield put({
        type: FILE.CONVERT_FAIL,
        payload: { error: rsp && rsp.error },
      });
    }
  } else {
    yield put({
      type: FILE.CONVERT_FAIL,
      payload,
    });
  }
}

const jcampSagas: ForkEffect[] = [
  takeEvery(JCAMP.ADD_OTHERS_INIT, addOthers),
];

export default jcampSagas;
