/* eslint-disable default-param-last */
import { FILE, MOL } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

export interface FileState {
  src: File | false;
  dst: File | false;
  jcamp: AnyRecord | string | false;
  img: string | false;
  jcampList: Array<AnyRecord | string> | false;
  dstList: File[] | false;
}

const initialState: FileState = {
  src: false,
  dst: false,
  jcamp: false,
  img: false,
  jcampList: false,
  dstList: false,
};

const updateConversion = (state: FileState, action: AppAction): FileState => {
  const { payload } = action;
  const {
    file, dst, jcamp, img, jcampList, dstList,
  } = payload;
  return {
    ...state,
    src: file,
    dst,
    jcamp,
    img,
    jcampList,
    dstList,
  };
};

const insertFile = (state: FileState, action: AppAction): FileState => {
  const { payload } = action;
  const { file } = payload;
  return {
    ...state,
    src: file,
    dst: false,
    jcamp: false,
    img: false,
    jcampList: false,
    dstList: false,
  };
};

const fileReducer = (state: FileState = initialState, action: AppAction): FileState => {
  switch (action.type) {
    case FILE.ADD_DONE:
      return insertFile(state, action);
    case FILE.CONVERT_DONE:
      return updateConversion(state, action);
    case FILE.ADD_FAIL:
    case FILE.CONVERT_FAIL:
    case MOL.ADD_FAIL:
    case MOL.CONVERT_DONE:
    case MOL.CONVERT_FAIL:
      return { ...state, ...initialState };
    default:
      return state;
  }
};

export default fileReducer;
