import base64 from 'base-64';
import {
  call, put, takeEvery, select,
} from 'redux-saga/effects';
import type { ForkEffect } from 'redux-saga/effects';
import { FN } from '../../app';

import { FILE, FORM } from '../constants/action_type';
import { VerifyJcampExt, VerifyMsExt, VerifySize } from '../utils/util_file';
import FetcherFile from '../fetchers/fetcher_file';
import type { StandaloneRootState } from '../reducers/index';
import type { AnyRecord, AppAction } from '../../types/index';

function* analysisFile(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;
  const { file } = payload;
  const isValidExt = VerifyJcampExt(file) || VerifyMsExt(file);
  const isValidSize = VerifySize(file);

  if (isValidExt && isValidSize) {
    yield put({
      type: FILE.ADD_DONE,
      payload,
    });
  } else {
    yield put({
      type: FILE.ADD_FAIL,
      payload,
    });
  }
}

const getFileSrc = (state: StandaloneRootState) => state.file.src;

const getMolMass = (state: StandaloneRootState) => state.mol.mass;

const getMolSrc = (state: StandaloneRootState) => state.mol.src;

function* convertFile(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;
  const file = payload.file || (yield select(getFileSrc));
  const mass = payload.mass || (yield select(getMolMass));
  const mol = yield select(getMolSrc);
  const rsp: AnyRecord | void = yield call(FetcherFile.convertFile, { file, mass, mol });

  if (rsp && rsp.status) {
    const { jcamp, img, listJcamps } = rsp;
    if (jcamp) {
      const origData = base64.decode(jcamp);
      const jcampData = FN.ExtractJcamp(origData);
      const dst = new File([origData], 'dst.jcamp');
      yield put({
        type: FILE.CONVERT_DONE,
        payload: {
          file, img, jcamp: jcampData, dst,
        },
      });
    } else if (listJcamps) {
      const jcampList = listJcamps.map((itemJcamp: string) => {
        const origData = base64.decode(itemJcamp);
        const jcampData = FN.ExtractJcamp(origData);
        return jcampData;
      });
      const dstList = listJcamps.map((itemJcamp: string, idx: number) => {
        const origData = base64.decode(itemJcamp);
        const dst = new File([origData], `dst_${idx}.jcamp`);
        return dst;
      });
      yield put({
        type: FILE.CONVERT_DONE,
        payload: { file, jcampList, dstList },
      });
    } else {
      yield put({
        type: FILE.CONVERT_FAIL,
        payload,
      });
    }
  } else {
    yield put({
      type: FILE.CONVERT_FAIL,
      payload: { error: rsp && rsp.error },
    });
  }
}

const getFileDst = (state: StandaloneRootState) => state.file.dst;

const getListFileDst = (state: StandaloneRootState) => state.file.dstList;

function* saveFile(action: AppAction): Generator<unknown, void, any> {
  const { payload } = action;

  const src = yield select(getFileSrc);
  const dst = yield select(getFileDst);
  const mol = yield select(getMolSrc);
  const dstList = yield select(getListFileDst);

  const { name } = src;
  const filename = name.split('.').slice(0, -1).join('.');
  const target = {
    ...payload, src, dst, filename, mol, dstList,
  };

  const rsp = yield call(FetcherFile.saveFile, target);
  if (rsp && rsp.ok) {
    yield put({ type: FILE.SAVE_DONE });
  } else {
    yield put({ type: FILE.SAVE_FAIL, payload: { error: rsp && rsp.error } });
  }
}

function* refreshFile(action: AppAction): Generator<unknown, void, any> {
  // similar to saveFile
  const { payload } = action;

  const src = yield select(getFileSrc);
  const dst = yield select(getFileDst);
  const mol = yield select(getMolSrc);

  const { name } = src;
  const filename = name.split('.').slice(0, -1).join('.');
  const target = {
    ...payload, src, dst, filename, mol,
  };

  // similar to convertFile
  const rsp: AnyRecord | void = yield call(FetcherFile.refreshFile, target);

  if (rsp && rsp.status) {
    const { jcamp, img } = rsp;
    const origData = base64.decode(jcamp);
    const jcampData = FN.ExtractJcamp(origData);
    const refreshedDst = new File([origData], 'dst.jcamp');
    yield put({
      type: FILE.CONVERT_DONE,
      payload: {
        file: src, img, jcamp: jcampData, dst: refreshedDst,
      },
    });
  } else {
    yield put({
      type: FILE.CONVERT_FAIL,
      payload: { error: rsp && rsp.error },
    });
  }
}

const fileSagas: ForkEffect[] = [
  takeEvery(FILE.ADD_INIT, analysisFile),
  takeEvery(FORM.SUBMIT, convertFile),
  takeEvery(FILE.SAVE_INIT, saveFile),
  takeEvery(FILE.REFRESH_INIT, refreshFile),
];

export default fileSagas;
