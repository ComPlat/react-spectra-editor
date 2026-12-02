"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }



var _chunkZ223KB75cjs = require('../chunk-Z223KB75.cjs');

// src/standalone/index.tsx
var _reactredux = require('react-redux');

// src/standalone/store.ts
var _redux = require('redux');
var _reduxsaga = require('redux-saga'); var _reduxsaga2 = _interopRequireDefault(_reduxsaga);

// src/standalone/reducers/index.ts


// src/standalone/constants/action_type.ts
var MOL = {
  ADD_INIT: "MOL_ADD_INIT",
  ADD_DONE: "MOL_ADD_DONE",
  ADD_FAIL: "MOL_ADD_FAIL",
  CONVERT_DONE: "MOL_CONVERT_DONE",
  CONVERT_FAIL: "MOL_CONVERT_FAIL"
};
var FILE = {
  ADD_INIT: "FILE_ADD_INIT",
  ADD_DONE: "FILE_ADD_DONE",
  ADD_FAIL: "FILE_ADD_FAIL",
  CONVERT_DONE: "FILE_CONVERT_DONE",
  CONVERT_FAIL: "FILE_CONVERT_FAIL",
  SAVE_INIT: "FILE_SAVE_INIT",
  SAVE_DONE: "FILE_SAVE_DONE",
  SAVE_FAIL: "FILE_SAVE_FAIL",
  REFRESH_INIT: "FILE_REFRESH_INIT"
};
var NOTICE = {
  MANUAL_CLEAR: "NOTICE_MANUAL_CLEAR"
};
var PREDICT = {
  PREDICT_INIT: "PREDICT_PREDICT_INIT",
  PREDICT_DONE: "PREDICT_PREDICT_DONE",
  PREDICT_FAIL: "PREDICT_PREDICT_FAIL",
  PREDICT_TO_WRITE_INIT: "PREDICT_PREDICT_TO_WRITE_INIT",
  PREDICT_TO_WRITE_DONE: "PREDICT_PREDICT_TO_WRITE_DONE",
  ADD_PRED_JSON_INIT: "PREDICT_ADD_PRED_JSON_INIT",
  ADD_PRED_JSON_FAIL: "PREDICT_ADD_PRED_JSON_FAIL"
};
var FORM = {
  SUBMIT: "FORM_SUBMIT"
};
var DESC = {
  UPDATE: "DESC_UPDATE"
};
var JCAMP = {
  ADD_OTHERS_INIT: "JCAMP_ADD_OTHERS_INIT",
  ADD_OTHERS_RDC: "JCAMP_ADD_OTHERS_RDC"
};

// src/standalone/reducers/reducer_file.ts
var initialState = {
  src: false,
  dst: false,
  jcamp: false,
  img: false,
  jcampList: false,
  dstList: false
};
var updateConversion = (state, action) => {
  const { payload } = action;
  const {
    file,
    dst,
    jcamp,
    img,
    jcampList,
    dstList
  } = payload;
  return {
    ...state,
    src: file,
    dst,
    jcamp,
    img,
    jcampList,
    dstList
  };
};
var insertFile = (state, action) => {
  const { payload } = action;
  const { file } = payload;
  return {
    ...state,
    src: file,
    dst: false,
    jcamp: false,
    img: false,
    jcampList: false,
    dstList: false
  };
};
var fileReducer = (state = initialState, action) => {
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
var reducer_file_default = fileReducer;

// src/standalone/reducers/reducer_mol.ts
var initialState2 = {
  src: false,
  smi: false,
  mass: 0,
  svg: ""
};
var updateConversion2 = (state, action) => {
  const { payload } = action;
  const {
    mol,
    smi,
    mass,
    svg
  } = payload;
  return {
    ...state,
    src: mol,
    smi,
    mass,
    svg: svg || ""
  };
};
var molReducer = (state = initialState2, action) => {
  switch (action.type) {
    case MOL.CONVERT_DONE:
      return updateConversion2(state, action);
    case MOL.ADD_FAIL:
    case MOL.CONVERT_FAIL:
      return { ...state, ...initialState2 };
    default:
      return state;
  }
};
var reducer_mol_default = molReducer;

// src/standalone/reducers/reducer_notice.ts
var initialState3 = {
  status: false,
  message: false
};
var sucConversionState = {
  status: "success",
  message: "Conversion success!"
};
var errConversionState = {
  status: "error",
  message: "Conversion error!"
};
var errFileState = {
  status: "error",
  message: "Invalid File: accept only [.dx, .jdx, .JCAMP, .RAW, .mz(X)ML, .cdf, .zip (Bruker FID folder)], [<200MB]"
};
var errMolState = {
  status: "error",
  message: "Invalid File: accept only [.mol], [<200MB]"
};
var errPredJsonState = {
  status: "error",
  message: "Invalid File: accept only a prediction JSON saved by ChemSpectra"
};
var warnUnknownState = {
  status: "warning",
  message: "Server not available!"
};
var withReason = (generic, prefix, action) => {
  const reason = action.payload && action.payload.error;
  return reason ? { status: "error", message: `${prefix}: ${reason}` } : generic;
};
var errSaveState = {
  status: "error",
  message: "Save error!"
};
var buildPredictNotice = (state, action) => {
  if (!action.payload) return warnUnknownState;
  const { outline } = action.payload;
  if (!outline) return warnUnknownState;
  const { code, text } = outline;
  const status = code <= 299 ? "success" : "error";
  if (code) {
    return {
      ...state,
      status,
      message: text
    };
  }
  return warnUnknownState;
};
var noticeReducer = (state = initialState3, action) => {
  switch (action.type) {
    case FILE.ADD_FAIL:
      return { ...state, ...errFileState };
    case MOL.ADD_FAIL:
      return { ...state, ...errMolState };
    case FILE.CONVERT_DONE:
    case MOL.CONVERT_DONE:
      return { ...state, ...sucConversionState };
    case FILE.CONVERT_FAIL:
    case MOL.CONVERT_FAIL:
      return { ...state, ...withReason(errConversionState, "Conversion error", action) };
    case FILE.SAVE_FAIL:
      return { ...state, ...withReason(errSaveState, "Save error", action) };
    case PREDICT.PREDICT_DONE:
    case PREDICT.PREDICT_FAIL:
    case PREDICT.ADD_PRED_JSON_INIT:
      return buildPredictNotice(state, action);
    case PREDICT.ADD_PRED_JSON_FAIL:
      return { ...state, ...errPredJsonState };
    case NOTICE.MANUAL_CLEAR:
      return { ...state, ...initialState3 };
    default:
      return state;
  }
};
var reducer_notice_default = noticeReducer;

// src/standalone/reducers/reducer_loading.ts
var initialState4 = false;
var loadingReducer = (state = initialState4, action) => {
  switch (action.type) {
    case FILE.ADD_INIT:
    case FILE.SAVE_INIT:
    case MOL.ADD_INIT:
    case PREDICT.PREDICT_INIT:
    case PREDICT.PREDICT_TO_WRITE_INIT:
    case FORM.SUBMIT:
    case JCAMP.ADD_OTHERS_INIT:
      return true;
    case FILE.ADD_DONE:
    case FILE.ADD_FAIL:
    case FILE.CONVERT_DONE:
    case FILE.CONVERT_FAIL:
    case FILE.SAVE_DONE:
    case FILE.SAVE_FAIL:
    case MOL.CONVERT_DONE:
    case MOL.CONVERT_FAIL:
    case MOL.ADD_FAIL:
    case PREDICT.PREDICT_DONE:
    case PREDICT.PREDICT_FAIL:
    case JCAMP.ADD_OTHERS_RDC:
      return false;
    default:
      return state;
  }
};
var reducer_loading_default = loadingReducer;

// src/standalone/reducers/reducer_predict.ts
var initialState5 = {
  outline: {},
  output: { result: [] }
};
var updatePredict = (state, action) => {
  const { payload } = action;
  return {
    ...state,
    ...payload
  };
};
var predictReducer = (state = initialState5, action) => {
  switch (action.type) {
    case PREDICT.PREDICT_INIT:
    case PREDICT.PREDICT_TO_WRITE_INIT:
      return { ...state, ...initialState5 };
    case PREDICT.PREDICT_DONE:
      return { ...state, ...updatePredict(state, action) };
    case PREDICT.ADD_PRED_JSON_INIT:
      return { ...state, ...action.payload };
    case FILE.ADD_FAIL:
    case FILE.CONVERT_FAIL:
    case MOL.ADD_FAIL:
    case MOL.CONVERT_DONE:
    case MOL.CONVERT_FAIL:
    case PREDICT.PREDICT_FAIL:
    case FORM.SUBMIT:
      return { ...state, ...initialState5 };
    default:
      return state;
  }
};
var reducer_predict_default = predictReducer;

// src/standalone/reducers/reducer_form.ts
var initialState6 = {};
var formReducer = (state = initialState6, action) => {
  switch (action.type) {
    // case FILE.ADD_INIT:
    // case FILE.ADD_FAIL:
    // case FILE.ADD_DONE:
    // case FILE.CONVERT_DONE:
    // case FILE.CONVERT_FAIL:
    //   return Object.assign({}, state, initialState);
    default:
      return state;
  }
};
var reducer_form_default = formReducer;

// src/standalone/reducers/reducer_desc.ts
var initialState7 = "";
var descReducer = (state = initialState7, action) => {
  switch (action.type) {
    case DESC.UPDATE:
      return action.payload;
    case FILE.ADD_INIT:
    case FILE.ADD_FAIL:
    case FILE.ADD_DONE:
    case FILE.CONVERT_DONE:
    case FILE.CONVERT_FAIL:
      return initialState7;
    default:
      return state;
  }
};
var reducer_desc_default = descReducer;

// src/standalone/reducers/reducer_jcamp.ts
var initialState8 = {
  others: []
};
var addOthers = ({ jcamp }) => ({ others: [jcamp] });
var jcampReducer = (state = initialState8, action) => {
  switch (action.type) {
    case JCAMP.ADD_OTHERS_RDC:
      return addOthers(action.payload);
    case FILE.ADD_DONE:
    case FILE.CONVERT_DONE:
    case FILE.ADD_FAIL:
    case FILE.CONVERT_FAIL:
      return initialState8;
    default:
      return state;
  }
};
var reducer_jcamp_default = jcampReducer;

// src/standalone/reducers/index.ts
var rootReducer = _redux.combineReducers.call(void 0, {
  file: reducer_file_default,
  mol: reducer_mol_default,
  notice: reducer_notice_default,
  loading: reducer_loading_default,
  predict: reducer_predict_default,
  form: reducer_form_default,
  desc: reducer_desc_default,
  jcamp: reducer_jcamp_default
});
var reducers_default = rootReducer;

// src/standalone/sagas/index.ts
var _effects = require('redux-saga/effects');

// src/standalone/sagas/saga_file.ts
var _base64 = require('base-64'); var _base642 = _interopRequireDefault(_base64);







// src/standalone/utils/util_file.ts
var VerifyJcampExt = (file) => {
  const filename = file && file.name;
  if (!filename) return false;
  const last = filename.split(".").length - 1;
  const ext = filename.split(".")[last];
  const acceptables = ["jdx", "dx", "jcamp", "zip"];
  return acceptables.indexOf(ext.toLowerCase()) >= 0;
};
var VerifyMsExt = (file) => {
  const filename = file && file.name;
  if (!filename) return false;
  const last = filename.split(".").length - 1;
  const ext = filename.split(".")[last];
  const acceptables = ["raw", "mzml", "mzxml", "cdf"];
  return acceptables.indexOf(ext.toLowerCase()) >= 0;
};
var VerifyMolExt = (mol) => {
  const molName = mol && mol.name;
  if (!molName) return false;
  const last = molName.split(".").length - 1;
  const ext = molName.split(".")[last];
  return ext.toLowerCase() === "mol";
};
var kb = 1024;
var mb = 1024 * kb;
var sizeLimit = 200 * mb;
var VerifySize = (file) => {
  const filesize = file && file.size;
  if (!filesize) return false;
  return filesize <= sizeLimit;
};

// src/standalone/fetchers/fetcher_file.ts
var _humps = require('humps');
var appendDefined = (data, key, value) => {
  if (value !== void 0) {
    data.append(key, value instanceof Blob ? value : String(value));
  }
};
var convertFile = (target) => {
  const { file, mass, mol } = target;
  const data = new FormData();
  data.append("file", file);
  data.append("molfile", mol instanceof Blob ? mol : String(mol));
  data.append("mass", String(mass));
  const promise = fetch(
    "/api/v1/chemspectra/file/convert",
    {
      credentials: "same-origin",
      method: "post",
      body: data
    }
  ).then((response) => response.json()).then((json) => _humps.camelizeKeys.call(void 0, json)).catch((err) => {
    console.log(err);
  });
  return promise;
};
var saveFile = (target) => {
  const {
    src,
    dst,
    filename,
    mol,
    dstList,
    peakStr,
    shift,
    mass,
    scan,
    thres,
    predict: predict2,
    integration,
    multiplicity,
    waveLength,
    cyclicvolta,
    dscMetaData
  } = target;
  const data = new FormData();
  data.append("src", src);
  data.append("dst", dst);
  appendDefined(data, "molfile", mol);
  appendDefined(data, "filename", filename);
  appendDefined(data, "peaks_str", peakStr);
  if (shift) {
    appendDefined(data, "shift_select_x", shift.peak ? shift.peak.x : void 0);
    appendDefined(data, "shift_ref_name", shift.ref.name);
    appendDefined(data, "shift_ref_value", shift.ref.value);
  }
  appendDefined(data, "mass", mass);
  appendDefined(data, "scan", scan);
  appendDefined(data, "thres", thres);
  appendDefined(data, "predict", predict2);
  appendDefined(data, "integration", integration);
  appendDefined(data, "multiplicity", multiplicity);
  appendDefined(data, "wave_length", waveLength);
  appendDefined(data, "cyclic_volta", cyclicvolta);
  appendDefined(data, "dsc_meta_data", dscMetaData);
  if (dstList) {
    dstList.forEach((dstFile) => {
      data.append("dst_list", dstFile);
    });
  }
  const promise = fetch(
    "/api/v1/chemspectra/file/save",
    {
      credentials: "same-origin",
      method: "post",
      body: data
    }
  ).then((response) => {
    if (!response.ok) {
      return response.json().catch(() => ({})).then((body) => ({ ok: false, error: body && body.error }));
    }
    return response.blob().then((blob) => {
      const a = document.createElement("a");
      a.style.cssText = "display: none";
      document.body.appendChild(a);
      const url = window.URL.createObjectURL(blob);
      a.href = url;
      a.download = `${filename}.zip`;
      a.click();
      window.URL.revokeObjectURL(url);
      return { ok: true };
    });
  }).catch((err) => {
    console.log(err);
    return { ok: false };
  });
  return promise;
};
var refreshFile = (target) => {
  const {
    src,
    dst,
    filename,
    dstList,
    mol,
    peakStr,
    shift,
    mass,
    scan,
    thres,
    predict: predict2,
    integration,
    multiplicity,
    waveLength,
    cyclicvolta
  } = target;
  const data = new FormData();
  data.append("src", src);
  data.append("dst", dst);
  appendDefined(data, "molfile", mol);
  appendDefined(data, "filename", filename);
  appendDefined(data, "peaks_str", peakStr);
  appendDefined(data, "shift_select_x", shift.peak ? shift.peak.x : void 0);
  appendDefined(data, "shift_ref_name", shift.ref.name);
  appendDefined(data, "shift_ref_value", shift.ref.value);
  appendDefined(data, "mass", mass);
  appendDefined(data, "scan", scan);
  appendDefined(data, "thres", thres);
  appendDefined(data, "predict", predict2);
  appendDefined(data, "integration", integration);
  appendDefined(data, "multiplicity", multiplicity);
  appendDefined(data, "wave_length", waveLength);
  appendDefined(data, "cyclic_volta", cyclicvolta);
  data.append("simulatenmr", "true");
  if (dstList) {
    dstList.forEach((dstFile) => {
      data.append("dst_list", dstFile);
    });
  }
  const promise = fetch(
    "/api/v1/chemspectra/file/refresh",
    {
      credentials: "same-origin",
      method: "post",
      body: data
    }
  ).then((response) => response.json()).then((json) => _humps.camelizeKeys.call(void 0, json)).catch((err) => {
    console.log(err);
  });
  return promise;
};
var FetcherFile = {
  convertFile,
  saveFile,
  refreshFile
};
var fetcher_file_default = FetcherFile;

// src/standalone/sagas/saga_file.ts
function* analysisFile(action) {
  const { payload } = action;
  const { file } = payload;
  const isValidExt = VerifyJcampExt(file) || VerifyMsExt(file);
  const isValidSize = VerifySize(file);
  if (isValidExt && isValidSize) {
    yield _effects.put.call(void 0, {
      type: FILE.ADD_DONE,
      payload
    });
  } else {
    yield _effects.put.call(void 0, {
      type: FILE.ADD_FAIL,
      payload
    });
  }
}
var getFileSrc = (state) => state.file.src;
var getMolMass = (state) => state.mol.mass;
var getMolSrc = (state) => state.mol.src;
function* convertFile2(action) {
  const { payload } = action;
  const file = payload.file || (yield _effects.select.call(void 0, getFileSrc));
  const mass = payload.mass || (yield _effects.select.call(void 0, getMolMass));
  const mol = yield _effects.select.call(void 0, getMolSrc);
  const rsp = yield _effects.call.call(void 0, fetcher_file_default.convertFile, { file, mass, mol });
  if (rsp && rsp.status) {
    const { jcamp, img, listJcamps } = rsp;
    if (jcamp) {
      const origData = _base642.default.decode(jcamp);
      const jcampData = _chunkZ223KB75cjs.fn_default.ExtractJcamp(origData);
      const dst = new File([origData], "dst.jcamp");
      yield _effects.put.call(void 0, {
        type: FILE.CONVERT_DONE,
        payload: {
          file,
          img,
          jcamp: jcampData,
          dst
        }
      });
    } else if (listJcamps) {
      const jcampList = listJcamps.map((itemJcamp) => {
        const origData = _base642.default.decode(itemJcamp);
        const jcampData = _chunkZ223KB75cjs.fn_default.ExtractJcamp(origData);
        return jcampData;
      });
      const dstList = listJcamps.map((itemJcamp, idx) => {
        const origData = _base642.default.decode(itemJcamp);
        const dst = new File([origData], `dst_${idx}.jcamp`);
        return dst;
      });
      yield _effects.put.call(void 0, {
        type: FILE.CONVERT_DONE,
        payload: { file, jcampList, dstList }
      });
    } else {
      yield _effects.put.call(void 0, {
        type: FILE.CONVERT_FAIL,
        payload
      });
    }
  } else {
    yield _effects.put.call(void 0, {
      type: FILE.CONVERT_FAIL,
      payload: { error: rsp && rsp.error }
    });
  }
}
var getFileDst = (state) => state.file.dst;
var getListFileDst = (state) => state.file.dstList;
function* saveFile2(action) {
  const { payload } = action;
  const src = yield _effects.select.call(void 0, getFileSrc);
  const dst = yield _effects.select.call(void 0, getFileDst);
  const mol = yield _effects.select.call(void 0, getMolSrc);
  const dstList = yield _effects.select.call(void 0, getListFileDst);
  const { name } = src;
  const filename = name.split(".").slice(0, -1).join(".");
  const target = {
    ...payload,
    src,
    dst,
    filename,
    mol,
    dstList
  };
  const rsp = yield _effects.call.call(void 0, fetcher_file_default.saveFile, target);
  if (rsp && rsp.ok) {
    yield _effects.put.call(void 0, { type: FILE.SAVE_DONE });
  } else {
    yield _effects.put.call(void 0, { type: FILE.SAVE_FAIL, payload: { error: rsp && rsp.error } });
  }
}
function* refreshFile2(action) {
  const { payload } = action;
  const src = yield _effects.select.call(void 0, getFileSrc);
  const dst = yield _effects.select.call(void 0, getFileDst);
  const mol = yield _effects.select.call(void 0, getMolSrc);
  const { name } = src;
  const filename = name.split(".").slice(0, -1).join(".");
  const target = {
    ...payload,
    src,
    dst,
    filename,
    mol
  };
  const rsp = yield _effects.call.call(void 0, fetcher_file_default.refreshFile, target);
  if (rsp && rsp.status) {
    const { jcamp, img } = rsp;
    const origData = _base642.default.decode(jcamp);
    const jcampData = _chunkZ223KB75cjs.fn_default.ExtractJcamp(origData);
    const refreshedDst = new File([origData], "dst.jcamp");
    yield _effects.put.call(void 0, {
      type: FILE.CONVERT_DONE,
      payload: {
        file: src,
        img,
        jcamp: jcampData,
        dst: refreshedDst
      }
    });
  } else {
    yield _effects.put.call(void 0, {
      type: FILE.CONVERT_FAIL,
      payload: { error: rsp && rsp.error }
    });
  }
}
var fileSagas = [
  _effects.takeEvery.call(void 0, FILE.ADD_INIT, analysisFile),
  _effects.takeEvery.call(void 0, FORM.SUBMIT, convertFile2),
  _effects.takeEvery.call(void 0, FILE.SAVE_INIT, saveFile2),
  _effects.takeEvery.call(void 0, FILE.REFRESH_INIT, refreshFile2)
];
var saga_file_default = fileSagas;

// src/standalone/sagas/saga_mol.ts







// src/standalone/fetchers/fetcher_mol.ts

var convertMol = (target) => {
  const { mol } = target;
  const data = new FormData();
  data.append("molfile", mol instanceof Blob ? mol : String(mol));
  const promise = fetch(
    "/api/v1/chemspectra/molfile/convert",
    {
      credentials: "same-origin",
      method: "post",
      body: data
    }
  ).then((response) => response.json()).then((json) => _humps.camelizeKeys.call(void 0, json)).catch((err) => {
    console.log(err);
  });
  return promise;
};
var FetcherMol = {
  convertMol
};
var fetcher_mol_default = FetcherMol;

// src/standalone/sagas/saga_mol.ts
function* analysisMol(action) {
  const { payload } = action;
  const { mol } = payload;
  const isValidMolExt = VerifyMolExt(mol);
  const isValidSize = VerifySize(mol);
  if (isValidMolExt && isValidSize) {
    yield _effects.put.call(void 0, {
      type: MOL.ADD_DONE,
      payload
    });
  } else {
    yield _effects.put.call(void 0, {
      type: MOL.ADD_FAIL,
      payload
    });
  }
}
var getMolSrc2 = (state) => state.mol.src;
function* convertMol2(action) {
  const { payload } = action;
  const mol = payload.mol || (yield _effects.select.call(void 0, getMolSrc2));
  const rsp = yield _effects.call.call(void 0, fetcher_mol_default.convertMol, { mol });
  if (rsp && rsp.status) {
    const { smi, mass, svg } = rsp;
    yield _effects.put.call(void 0, {
      type: MOL.CONVERT_DONE,
      payload: {
        mol,
        smi,
        mass,
        svg
      }
    });
  } else {
    yield _effects.put.call(void 0, {
      type: MOL.CONVERT_FAIL,
      payload: { error: rsp && rsp.error }
    });
  }
}
var molSagas = [
  _effects.takeEvery.call(void 0, MOL.ADD_INIT, analysisMol),
  _effects.takeEvery.call(void 0, MOL.ADD_DONE, convertMol2)
];
var saga_mol_default = molSagas;

// src/standalone/sagas/saga_predict.ts






// src/standalone/fetchers/fetcher_predict.ts
var getParamsNmr = ({
  molfile,
  peaks,
  layout,
  shift
}) => {
  const jsonPeaks = JSON.stringify(peaks);
  const jsonShift = JSON.stringify(shift);
  const data = new FormData();
  data.append("molfile", molfile instanceof Blob ? molfile : String(molfile));
  data.append("layout", layout);
  data.append("peaks", jsonPeaks);
  data.append("shift", jsonShift);
  const url = "/api/v1/chemspectra/predict/nmr_peaks_form";
  return { url, data };
};
var getParamsIr = ({ molfile, spectrum }) => {
  const data = new FormData();
  data.append("molfile", molfile instanceof Blob ? molfile : String(molfile));
  data.append("spectrum", spectrum instanceof Blob ? spectrum : String(spectrum));
  const url = "/api/v1/chemspectra/predict/infrared";
  return { url, data };
};
var predict = (payload) => {
  const { layout } = payload;
  const params = layout === "IR" ? getParamsIr(payload) : getParamsNmr(payload);
  const { url, data } = params;
  const promise = fetch(
    url,
    {
      credentials: "same-origin",
      method: "post",
      body: data
    }
  ).then((response) => response.json()).then((json) => json).catch((err) => {
    console.log(err);
  });
  return promise;
};
var FetcherPredict = {
  predict
};
var fetcher_predict_default = FetcherPredict;

// src/standalone/utils/helper.ts
var RmDollarSign = (target) => target.replace(/\$/g, "");

// src/standalone/sagas/saga_predict.ts
function* predictByServer(action) {
  const { payload } = action;
  const rsp = yield _effects.call.call(void 0, fetcher_predict_default.predict, payload);
  if (_optionalChain([rsp, 'optionalAccess', _ => _.outline, 'optionalAccess', _2 => _2.code])) {
    yield _effects.put.call(void 0, {
      type: PREDICT.PREDICT_DONE,
      payload: rsp
    });
  } else {
    yield _effects.put.call(void 0, {
      type: PREDICT.PREDICT_FAIL,
      payload: rsp
    });
  }
}
function* predictToWriteByServer(action) {
  const { payload } = action;
  const {
    peaks,
    layout,
    shift,
    isAscend,
    decimal
  } = payload;
  const rsp = yield _effects.call.call(void 0, fetcher_predict_default.predict, payload);
  if (_optionalChain([rsp, 'optionalAccess', _3 => _3.outline, 'optionalAccess', _4 => _4.code])) {
    yield _effects.put.call(void 0, {
      type: PREDICT.PREDICT_DONE,
      payload: rsp
    });
    const predictions = rsp.output.result[0].shifts;
    const body = _chunkZ223KB75cjs.fn_default.formatPeaksByPrediction(peaks, layout, isAscend, decimal, predictions);
    const wrapper = _chunkZ223KB75cjs.fn_default.peaksWrapper(layout, shift);
    const desc = RmDollarSign(wrapper.head) + body + wrapper.tail;
    yield _effects.put.call(void 0, {
      type: DESC.UPDATE,
      payload: desc
    });
  } else {
    yield _effects.put.call(void 0, {
      type: PREDICT.PREDICT_FAIL,
      payload: rsp
    });
  }
}
var predictSagas = [
  _effects.takeEvery.call(void 0, PREDICT.PREDICT_INIT, predictByServer),
  _effects.takeEvery.call(void 0, PREDICT.PREDICT_TO_WRITE_INIT, predictToWriteByServer)
];
var saga_predict_default = predictSagas;

// src/standalone/sagas/saga_jcamp.ts






function* addOthers2(action) {
  const { payload } = action;
  const jcamp = payload.jcamps[0];
  const isValidJcampExt = VerifyJcampExt(jcamp);
  const isValidSize = VerifySize(jcamp);
  if (isValidJcampExt && isValidSize) {
    const rsp = yield _effects.call.call(void 0, fetcher_file_default.convertFile, { file: jcamp });
    if (rsp && rsp.status) {
      const origData = _base642.default.decode(rsp.jcamp);
      const jcampData = _chunkZ223KB75cjs.fn_default.ExtractJcamp(origData);
      yield _effects.put.call(void 0, {
        type: JCAMP.ADD_OTHERS_RDC,
        payload: { jcamp: jcampData }
      });
    } else {
      yield _effects.put.call(void 0, {
        type: FILE.CONVERT_FAIL,
        payload: { error: rsp && rsp.error }
      });
    }
  } else {
    yield _effects.put.call(void 0, {
      type: FILE.CONVERT_FAIL,
      payload
    });
  }
}
var jcampSagas = [
  _effects.takeEvery.call(void 0, JCAMP.ADD_OTHERS_INIT, addOthers2)
];
var saga_jcamp_default = jcampSagas;

// src/standalone/sagas/index.ts
function* rootSaga() {
  yield _effects.all.call(void 0, [
    ...saga_file_default,
    ...saga_mol_default,
    ...saga_predict_default,
    ...saga_jcamp_default
  ]);
}

// src/standalone/store.ts
var createClientStore = () => {
  const sagaMiddleware = _reduxsaga2.default.call(void 0, );
  const store2 = _redux.createStore.call(void 0, 
    reducers_default,
    _redux.compose.call(void 0, _redux.applyMiddleware.call(void 0, sagaMiddleware))
  );
  sagaMiddleware.run(rootSaga);
  return store2;
};
var store_default = createClientStore;

// src/standalone/frame.tsx
var _classnames = require('classnames'); var _classnames2 = _interopRequireDefault(_classnames);
var _ScopedCssBaseline = require('@mui/material/ScopedCssBaseline'); var _ScopedCssBaseline2 = _interopRequireDefault(_ScopedCssBaseline);



var _styles = require('@mui/material/styles');

// src/standalone/components/content.tsx
var _react = require('react'); var _react2 = _interopRequireDefault(_react);



// src/standalone/actions/action_file.ts
var addFileInit = (payload) => ({
  type: FILE.ADD_INIT,
  payload
});
var saveFileInit = (payload) => ({
  type: FILE.SAVE_INIT,
  payload
});
var refreshFileInit = (payload) => ({
  type: FILE.REFRESH_INIT,
  payload
});

// src/standalone/actions/action_predict.ts
var predictInit = (payload) => ({
  type: PREDICT.PREDICT_INIT,
  payload
});
var addPredJsonInit = (payload) => ({
  type: PREDICT.ADD_PRED_JSON_INIT,
  payload
});
var addPredJsonFail = () => ({
  type: PREDICT.ADD_PRED_JSON_FAIL
});
var predictToWriteInit = (payload) => ({
  type: PREDICT.PREDICT_TO_WRITE_INIT,
  payload
});

// src/standalone/actions/action_desc.ts
var updateDesc = (payload) => ({
  type: DESC.UPDATE,
  payload
});

// src/standalone/actions/action_jcamp.ts
var addOthersInit = (payload) => ({
  type: JCAMP.ADD_OTHERS_INIT,
  payload
});

// src/standalone/components/content.tsx
var _jsxruntime = require('react/jsx-runtime');
var titleStyle = {
  backgroundColor: "#f5f7fa",
  border: "1px solid #e4e7eb",
  borderRadius: 12,
  margin: "24px 0",
  padding: "48px 24px",
  textAlign: "center"
};
var headingStyle = {
  color: "#1f2933",
  fontSize: "1.75rem",
  fontWeight: 600,
  margin: "0 0 12px"
};
var leadStyle = {
  color: "#52606d",
  fontSize: 16,
  lineHeight: 1.5,
  margin: "0 auto 16px",
  maxWidth: 640
};
var containerStyle = {
  margin: "16px 0 0"
};
var editorStyle = {
  border: "1px solid #cbd2d9",
  borderRadius: 8,
  boxSizing: "border-box",
  color: "#1f2933",
  display: "block",
  font: "inherit",
  fontSize: 14,
  margin: "12px 0 0",
  minHeight: 64,
  padding: "8px 12px",
  resize: "vertical",
  width: "100%"
};
var renderTitle = (editorOnly) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { style: titleStyle, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h1", { style: headingStyle, children: "Welcome to ChemSpectra" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { style: leadStyle, children: editorOnly ? "Add a spectrum file and click Submit to view and edit it." : "Add a spectrum file, optionally with a molfile for predictions, and click Submit to view and edit it." }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "a",
    {
      target: "_blank",
      rel: "noopener noreferrer",
      href: "https://github.com/ComPlat/react-spectra-editor/blob/master/docs/user-manual.md",
      children: "User manual"
    }
  )
] });
var toSlice = (entry, key, curveIdx) => {
  if (!entry || Array.isArray(entry[key])) return entry;
  const list = [];
  list[curveIdx] = entry;
  return { [key]: list };
};
var resolveOperationParams = (params) => {
  const spectraList = Array.isArray(_optionalChain([params, 'optionalAccess', _5 => _5.spectra_list])) ? params.spectra_list : [];
  const curveIdx = _nullishCoalesce(_optionalChain([params, 'optionalAccess', _6 => _6.curveSt, 'optionalAccess', _7 => _7.curveIdx]), () => ( 0));
  const spectrum = spectraList[curveIdx] || spectraList[0] || {};
  return {
    ...spectrum,
    shift: toSlice(spectrum.shift, "shifts", curveIdx),
    integration: toSlice(spectrum.integration, "integrations", curveIdx),
    multiplicity: toSlice(spectrum.multiplicity, "multiplicities", curveIdx),
    curveSt: { curveIdx }
  };
};
var buildSavePayload = (params, mass) => {
  const {
    peaks,
    shift,
    scan,
    thres,
    analysis,
    integration,
    multiplicity,
    waveLength,
    cyclicvoltaSt,
    curveSt,
    dscMetaData
  } = resolveOperationParams(params);
  const { curveIdx } = curveSt;
  const selectedShift = _optionalChain([shift, 'optionalAccess', _8 => _8.shifts, 'optionalAccess', _9 => _9[curveIdx]]);
  const fPeaks = selectedShift ? _chunkZ223KB75cjs.fn_default.rmRef(peaks, shift, curveIdx) : peaks;
  return {
    peakStr: _chunkZ223KB75cjs.fn_default.toPeakStr(fPeaks),
    shift: selectedShift,
    mass,
    scan,
    thres,
    predict: JSON.stringify(analysis),
    integration: JSON.stringify(_nullishCoalesce(_optionalChain([integration, 'optionalAccess', _10 => _10.integrations, 'optionalAccess', _11 => _11[curveIdx]]), () => ( {}))),
    multiplicity: JSON.stringify(_nullishCoalesce(_optionalChain([multiplicity, 'optionalAccess', _12 => _12.multiplicities, 'optionalAccess', _13 => _13[curveIdx]]), () => ( {}))),
    waveLength: JSON.stringify(waveLength),
    cyclicvolta: JSON.stringify(cyclicvoltaSt),
    dscMetaData: JSON.stringify(dscMetaData)
  };
};
var Content = class extends _react2.default.Component {
  constructor(props) {
    super(props);
    this.writeMpy = this.writeMpy.bind(this);
    this.writePeak = this.writePeak.bind(this);
    this.formatPks = this.formatPks.bind(this);
    this.formatMpy = this.formatMpy.bind(this);
    this.checkWriteOp = this.checkWriteOp.bind(this);
    this.saveOp = this.saveOp.bind(this);
    this.refreshOp = this.refreshOp.bind(this);
    this.predictOp = this.predictOp.bind(this);
    this.buildOpsByLayout = this.buildOpsByLayout.bind(this);
    this.buildForecast = this.buildForecast.bind(this);
    this.buildOthers = this.buildOthers.bind(this);
  }
  getPeaksByLayout(peaks, layout, multiplicity, curveIdx = 0) {
    if (["IR"].indexOf(layout) >= 0) return peaks;
    if (["13C"].indexOf(layout) >= 0) return _chunkZ223KB75cjs.fn_default.CarbonFeatures(peaks, multiplicity);
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    const { stack, shift } = selectedMultiplicity;
    const nmrMpyCenters = stack.map((stk) => {
      const { mpyType } = stk;
      const centers = stk.peaks;
      return {
        x: _chunkZ223KB75cjs.fn_default.CalcMpyCenter(centers, shift, mpyType),
        y: 0
      };
    });
    const defaultCenters = [{ x: -1e3, y: 0 }];
    return nmrMpyCenters.length > 0 ? nmrMpyCenters : defaultCenters;
  }
  formatPks({
    peaks,
    layout,
    shift,
    isAscend,
    decimal,
    isIntensity,
    integration,
    curveSt,
    waveLength
  }) {
    const { fileSt } = this.props;
    const { jcamp, jcampList } = fileSt;
    let data = null;
    if (jcamp) {
      data = _chunkZ223KB75cjs.fn_default.buildData(jcamp);
    } else if (jcampList) {
      const { curveIdx } = curveSt;
      const selectedJcamp = jcampList[curveIdx];
      data = _chunkZ223KB75cjs.fn_default.buildData(selectedJcamp);
    }
    const { entity } = data || {};
    const { features } = entity || {};
    const { temperature } = entity || {};
    const { maxY, minY } = Array.isArray(features) ? {} : features.editPeak || features.autoPeak;
    const boundary = { maxY, minY };
    const { curveIdx: atIndex = 0 } = curveSt || {};
    const body = _chunkZ223KB75cjs.fn_default.peaksBody({ peaks, layout, decimal, shift, isAscend, isIntensity, boundary, integration, atIndex, waveLength, temperature });
    const wrapper = _chunkZ223KB75cjs.fn_default.peaksWrapper(layout, shift, atIndex);
    const desc = RmDollarSign(wrapper.head) + body + wrapper.tail;
    return desc;
  }
  formatMpy({
    multiplicity,
    integration,
    shift,
    isAscend,
    decimal,
    layout,
    curveSt
  }) {
    const { curveIdx } = curveSt;
    const { fileSt } = this.props;
    const { entity } = _chunkZ223KB75cjs.fn_default.buildData(fileSt.jcamp);
    const { features } = entity || {};
    const { observeFrequency } = Array.isArray(features) ? features[0] : features.editPeak || features.autoPeak;
    const freq = observeFrequency;
    const freqStr = freq ? `${parseInt(freq, 10)} MHz, ` : "";
    const { integrations } = integration;
    const selectedIntegration = integrations[curveIdx];
    const { refArea, refFactor } = selectedIntegration;
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    const shiftVal = selectedMultiplicity.shift;
    const ms = selectedMultiplicity.stack;
    const is = selectedIntegration.stack;
    const macs = ms.map((m) => {
      const { peaks, mpyType, xExtent } = m;
      const { xL, xU } = xExtent;
      const it = is.filter((i) => i.xL === xL && i.xU === xU)[0] || { area: 0 };
      const area = it.area * refFactor / refArea;
      const center = _chunkZ223KB75cjs.fn_default.calcMpyCenter(peaks, shiftVal, mpyType);
      const xs = m.peaks.map((p) => p.x).sort((a, b) => a - b);
      const [aIdx, bIdx] = isAscend ? [0, xs.length - 1] : [xs.length - 1, 0];
      const mxA = mpyType === "m" ? (xs[aIdx] - shiftVal).toFixed(decimal) : 0;
      const mxB = mpyType === "m" ? (xs[bIdx] - shiftVal).toFixed(decimal) : 0;
      return {
        ...m,
        area,
        center,
        mxA,
        mxB
      };
    }).sort((a, b) => isAscend ? a.center - b.center : b.center - a.center);
    const str = macs.map((m) => {
      const c = m.center;
      const type = m.mpyType;
      const it = Math.round(m.area);
      const js = m.js.map((j) => `J = ${j.toFixed(1)} Hz`).join(", ");
      const atomCount = layout === "1H" ? `, ${it}H` : "";
      const location = type === "m" ? `${m.mxA}\u2013${m.mxB}` : `${c.toFixed(decimal)}`;
      return m.js.length === 0 ? `${location} (${type}${atomCount})` : `${location} (${type}, ${js}${atomCount})`;
    }).join(", ");
    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];
    const { label, value, name } = selectedShift.ref;
    const solvent = label ? `${name.split("(")[0].trim()} [${value.toFixed(decimal)} ppm], ` : "";
    return `${layout} NMR (${freqStr}${solvent}ppm) \u03B4 = ${str}.`;
  }
  writeMpy(params) {
    const {
      layout,
      shift,
      isAscend,
      decimal,
      multiplicity,
      integration,
      curveSt
    } = resolveOperationParams(params);
    if (["1H", "13C", "19F"].indexOf(layout) < 0) return;
    const desc = this.formatMpy({
      multiplicity,
      integration,
      shift,
      isAscend,
      decimal,
      layout,
      curveSt
    });
    const { updateDescAct } = this.props;
    updateDescAct(desc);
  }
  writePeak(params) {
    const {
      peaks,
      layout,
      shift,
      isAscend,
      decimal,
      isIntensity,
      integration,
      curveSt,
      waveLength
    } = resolveOperationParams(params);
    const desc = this.formatPks({
      peaks,
      layout,
      shift,
      isAscend,
      decimal,
      isIntensity,
      integration,
      curveSt,
      waveLength
    });
    const { updateDescAct } = this.props;
    updateDescAct(desc);
  }
  checkWriteOp({
    peaks,
    layout,
    shift,
    isAscend,
    decimal
  }) {
    const {
      predictToWriteInitAct,
      molSt,
      fileSt
    } = this.props;
    const molfile = molSt.src;
    const cleanPeaks = _chunkZ223KB75cjs.fn_default.rmShiftFromPeaks(peaks, shift);
    predictToWriteInitAct({
      molfile,
      layout,
      shift,
      isAscend,
      decimal,
      peaks: cleanPeaks,
      spectrum: fileSt.src
    });
  }
  saveOp(params) {
    const { saveFileInitAct, molSt } = this.props;
    saveFileInitAct(buildSavePayload(params, molSt.mass));
  }
  refreshOp({
    peaks,
    scan,
    shift,
    thres,
    analysis,
    integration,
    multiplicity,
    curveSt
  }) {
    const {
      refreshFileInitAct,
      molSt
    } = this.props;
    const { mass } = molSt;
    const fPeaks = _chunkZ223KB75cjs.fn_default.rmRef(peaks, shift);
    const peakStr = _chunkZ223KB75cjs.fn_default.toPeakStr(fPeaks);
    const predict2 = JSON.stringify(analysis);
    const { curveIdx } = curveSt;
    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];
    const { integrations } = integration;
    const selectedIntegration = integrations[curveIdx];
    const { multiplicities } = multiplicity;
    const selectedMultiplicity = multiplicities[curveIdx];
    refreshFileInitAct({
      peakStr,
      shift: selectedShift,
      mass,
      scan,
      thres,
      predict: predict2,
      integration: JSON.stringify(selectedIntegration),
      multiplicity: JSON.stringify(selectedMultiplicity)
    });
  }
  predictOp({
    peaks,
    layout,
    shift,
    multiplicity,
    curveSt
  }) {
    const { predictInitAct, molSt, fileSt } = this.props;
    const molfile = molSt.src;
    const { curveIdx } = curveSt;
    const targetPeaks = this.getPeaksByLayout(peaks, layout, multiplicity, curveIdx);
    const { shifts } = shift;
    const selectedShift = shifts[curveIdx];
    predictInitAct({
      molfile,
      peaks: targetPeaks,
      layout,
      shift: selectedShift,
      spectrum: fileSt.src
    });
  }
  // updatInput(e) {
  //   const molecule = e.target.value;
  //   this.setState({ molecule });
  // }
  buildForecast() {
    const { molSt, predictSt } = this.props;
    const predictObj = {
      btnCb: this.predictOp,
      refreshCb: this.refreshOp,
      molecule: molSt.src ? molSt.src.name : "",
      predictions: predictSt
    };
    return predictObj;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  buildOpsByLayout(entity, editorOnly) {
    let ops = [
      { name: "write peaks", value: this.writePeak },
      { name: "save", value: this.saveOp }
    ];
    if (["1H", "13C", "19F"].indexOf(entity.layout) >= 0) {
      ops = [
        { name: "write multiplicity", value: this.writeMpy },
        ...ops
      ];
    }
    return ops;
  }
  buildOthers() {
    const { addOthersInitAct, othersSt } = this.props;
    return {
      others: othersSt,
      addOthersCb: addOthersInitAct
    };
  }
  render() {
    const {
      fileSt,
      descSt,
      editorOnly,
      molSt
    } = this.props;
    if (!fileSt) return renderTitle(editorOnly);
    const {
      entity,
      xLabel,
      yLabel,
      isExist
    } = _chunkZ223KB75cjs.fn_default.buildData(fileSt.jcamp);
    let currEntity = entity;
    let currXLabel = xLabel;
    let currYLabel = yLabel;
    let multiEntities = [];
    if (!isExist) {
      const { jcampList } = fileSt;
      if (!jcampList || jcampList.length === 0) return renderTitle(editorOnly);
      multiEntities = jcampList.map((jcamp) => {
        const {
          entity: itemEntity,
          xLabel: itemXLabel,
          yLabel: itemYLabel
        } = _chunkZ223KB75cjs.fn_default.buildData(jcamp);
        currEntity = itemEntity;
        currXLabel = itemXLabel;
        currYLabel = itemYLabel;
        return itemEntity;
      });
    }
    const { svg } = molSt;
    const operations = this.buildOpsByLayout(currEntity, editorOnly);
    const forecast = this.buildForecast();
    const others = this.buildOthers();
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { style: containerStyle, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _chunkZ223KB75cjs.SpectraEditor,
        {
          entity: currEntity,
          multiEntities,
          others,
          xLabel: currXLabel,
          yLabel: currYLabel,
          forecast,
          operations,
          editorOnly,
          molSvg: svg
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "textarea",
        {
          rows: 2,
          "aria-label": "Written peaks",
          placeholder: "Written peaks and multiplicities appear here",
          style: editorStyle,
          value: descSt,
          readOnly: true
        }
      ) })
    ] });
  }
};
var mapStateToProps = (state) => ({
  molSt: state.mol,
  fileSt: state.file,
  predictSt: state.predict,
  descSt: state.desc,
  othersSt: state.jcamp.others
});
var mapDispatchToProps = (dispatch) => _redux.bindActionCreators.call(void 0, {
  saveFileInitAct: saveFileInit,
  refreshFileInitAct: refreshFileInit,
  predictInitAct: predictInit,
  predictToWriteInitAct: predictToWriteInit,
  updateDescAct: updateDesc,
  addOthersInitAct: addOthersInit
}, dispatch);
var content_default = _reactredux.connect.call(void 0, 
  mapStateToProps,
  mapDispatchToProps
)(Content);

// src/standalone/components/input_mol.tsx


var _reactdropzone = require('react-dropzone'); var _reactdropzone2 = _interopRequireDefault(_reactdropzone);

var _Tooltip = require('@mui/material/Tooltip'); var _Tooltip2 = _interopRequireDefault(_Tooltip);

// src/standalone/actions/action_mol.ts
var addMolInit = (payload) => ({
  type: MOL.ADD_INIT,
  payload
});

// src/standalone/components/styles.ts
var dropBox = {
  alignItems: "center",
  border: "2px dashed #9aa5b1",
  borderRadius: 8,
  boxSizing: "border-box",
  color: "#3e4c59",
  cursor: "pointer",
  display: "flex",
  fontSize: 15,
  height: 44,
  justifyContent: "center",
  overflow: "hidden",
  padding: "0 12px",
  textOverflow: "ellipsis",
  transition: "background-color 120ms, border-color 120ms",
  whiteSpace: "nowrap",
  width: "100%",
  "&:hover": {
    backgroundColor: "#f0f4f8",
    borderColor: "#52606d"
  }
};
var dropBoxMuted = {
  borderColor: "#cbd2d9",
  color: "#9aa5b1"
};
var hint = {
  fontSize: 13,
  lineHeight: 1.5,
  margin: 0,
  paddingLeft: 16
};

// src/standalone/components/input_mol.tsx

var styles = () => ({
  baseDD: dropBox,
  hint
});
var tpHint = (classes) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { className: _classnames2.default.call(void 0, classes.hint, "txt-sv-tp"), children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "*.mol" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "up to 200 MB" })
] });
var msgDefault = "Add Molfile";
var showByMolfile = (molSt) => {
  const { src, mass } = molSt;
  if (src) {
    const txtMass = parseFloat(String(mass)).toFixed(2);
    return `${src.name} (${txtMass} g/mol)`;
  }
  return msgDefault;
};
var content = (classes, desc) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _Tooltip2.default,
  {
    title: tpHint(classes),
    placement: "bottom",
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: desc })
  }
);
function InputMol({
  classes,
  molSt,
  addMolInitAct
}) {
  const onDrop = (mols) => addMolInitAct({ mol: mols[0] });
  const desc = showByMolfile(molSt);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _reactdropzone2.default,
    {
      onDrop,
      children: ({ getRootProps, getInputProps }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "div",
        {
          ...getRootProps(),
          className: _classnames2.default.call(void 0, classes.baseDD),
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ...getInputProps() }),
            content(classes, desc)
          ]
        }
      )
    }
  );
}
var mapStateToProps2 = (state) => ({
  molSt: state.mol
});
var mapDispatchToProps2 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  addMolInitAct: addMolInit
}, dispatch);
var input_mol_default = _reactredux.connect.call(void 0, 
  mapStateToProps2,
  mapDispatchToProps2
)(_chunkZ223KB75cjs.with_styles_default.call(void 0, styles)(InputMol));

// src/standalone/components/input_file.tsx






var styles2 = () => ({
  baseDD: dropBox,
  hint
});
var tpHint2 = (classes) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { className: _classnames2.default.call(void 0, classes.hint, "txt-sv-tp"), children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "*.dx, *.jdx, *.JCAMP, *.RAW, *.mz(X)ML, *.cdf" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "*.zip (Bruker FID folder)" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "up to 200 MB" })
] });
var msgDefault2 = "Add Spectrum";
var content2 = (classes, desc) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _Tooltip2.default,
  {
    title: tpHint2(classes),
    placement: "bottom",
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: desc })
  }
);
function InputFile({
  classes,
  srcFileSt,
  addFileInitAct
}) {
  const fileName = srcFileSt && srcFileSt.name;
  const onDrop = (files) => addFileInitAct({ file: files[0] });
  const desc = fileName || msgDefault2;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _reactdropzone2.default,
    {
      onDrop,
      disabled: false,
      children: ({ getRootProps, getInputProps }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "div",
        {
          ...getRootProps(),
          className: classes.baseDD,
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ...getInputProps() }),
            content2(classes, desc)
          ]
        }
      )
    }
  );
}
var mapStateToProps3 = (state) => ({
  srcFileSt: state.file.src
});
var mapDispatchToProps3 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  addFileInitAct: addFileInit
}, dispatch);
var input_file_default = _reactredux.connect.call(void 0, 
  mapStateToProps3,
  mapDispatchToProps3
)(_chunkZ223KB75cjs.with_styles_default.call(void 0, styles2)(InputFile));

// src/standalone/components/input_form.tsx


var _Button = require('@mui/material/Button'); var _Button2 = _interopRequireDefault(_Button);

// src/standalone/actions/action_form.ts
var submitForm = (payload) => ({
  type: FORM.SUBMIT,
  payload
});

// src/standalone/components/input_form.tsx

var btnSx = {
  borderRadius: "8px",
  fontSize: 15,
  height: 44,
  px: 3,
  textTransform: "none"
};
var btnSubmit = (isValidExt, submitFormAct) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _Button2.default,
  {
    disabled: !isValidExt,
    variant: "contained",
    color: "primary",
    disableElevation: true,
    className: "txt-sv-subBtn",
    sx: btnSx,
    onClick: submitFormAct,
    children: "Submit"
  }
);
function InputForm({
  fileSt,
  submitFormAct
}) {
  const { src } = fileSt;
  const isValidMsExt = VerifyMsExt(src);
  const isValidJcampExt = VerifyJcampExt(src);
  const isValidExt = isValidMsExt || isValidJcampExt;
  return btnSubmit(isValidExt, submitFormAct);
}
var mapStateToProps4 = (state) => ({
  fileSt: state.file
});
var mapDispatchToProps4 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  submitFormAct: submitForm
}, dispatch);
var input_form_default = _reactredux.connect.call(void 0, 
  mapStateToProps4,
  mapDispatchToProps4
)(InputForm);

// src/standalone/components/input_pred_json.tsx






// src/standalone/utils/util_predict.ts
var parsePredictionJson = (str) => {
  let json;
  try {
    json = JSON.parse(str);
  } catch (e) {
    return null;
  }
  const result = _optionalChain([json, 'optionalAccess', _14 => _14.output, 'optionalAccess', _15 => _15.result]);
  return Array.isArray(result) ? json : null;
};

// src/standalone/components/input_pred_json.tsx

var styles3 = () => ({
  baseDD: { ...dropBox, ...dropBoxMuted },
  hint
});
var tpHint3 = (classes) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { className: _classnames2.default.call(void 0, classes.hint, "txt-sv-tp"), children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "optional" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "a prediction *.json saved by ChemSpectra" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: "up to 200 MB" })
] });
var msgDefault3 = "(Optional) Add Prediction";
var msgExist = "Predicted";
var content3 = (classes, desc) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _Tooltip2.default,
  {
    title: tpHint3(classes),
    placement: "bottom",
    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: desc })
  }
);
function InputPredJson({
  classes,
  addPredJsonInitAct,
  addPredJsonFailAct,
  predictSt
}) {
  const hasPredict = predictSt.output.result.length !== 0;
  const desc = hasPredict ? msgExist : msgDefault3;
  const onDrop = (files) => {
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const str = typeof reader.result === "string" ? reader.result : "";
      const prediction = parsePredictionJson(str);
      if (prediction) {
        addPredJsonInitAct(prediction);
      } else {
        addPredJsonFailAct();
      }
    };
    reader.readAsBinaryString(file);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _reactdropzone2.default,
    {
      onDrop,
      children: ({ getRootProps, getInputProps }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "div",
        {
          ...getRootProps(),
          className: _classnames2.default.call(void 0, classes.baseDD),
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ...getInputProps() }),
            content3(classes, desc)
          ]
        }
      )
    }
  );
}
var mapStateToProps5 = (state) => ({
  predictSt: state.predict
});
var mapDispatchToProps5 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  addPredJsonInitAct: addPredJsonInit,
  addPredJsonFailAct: addPredJsonFail
}, dispatch);
var input_pred_json_default = _reactredux.connect.call(void 0, 
  mapStateToProps5,
  mapDispatchToProps5
)(_chunkZ223KB75cjs.with_styles_default.call(void 0, styles3)(InputPredJson));

// src/standalone/components/loading.tsx


var _material = require('@mui/material');

var styles4 = () => ({
  card: {
    alignItems: "center",
    display: "flex",
    gap: 16,
    padding: "20px 28px"
  }
});
function Loading({ loadingSt, classes }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Dialog, { open: loadingSt, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.card, role: "status", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.CircularProgress, { disableShrink: true, size: 32, thickness: 4 }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _material.Typography, { sx: { color: "#3e4c59", fontSize: 15 }, children: "Processing\u2026" })
  ] }) });
}
var mapStateToProps6 = (state) => ({
  loadingSt: state.loading
});
var mapDispatchToProps6 = (dispatch) => _redux.bindActionCreators.call(void 0, {}, dispatch);
var loading_default = _reactredux.connect.call(void 0, 
  mapStateToProps6,
  mapDispatchToProps6
)(_chunkZ223KB75cjs.with_styles_default.call(void 0, styles4)(Loading));

// src/standalone/components/notice.tsx








var _Close = require('@mui/icons-material/Close'); var _Close2 = _interopRequireDefault(_Close);



var _colors = require('@mui/material/colors');
var _CheckCircle = require('@mui/icons-material/CheckCircle'); var _CheckCircle2 = _interopRequireDefault(_CheckCircle);
var _Warning = require('@mui/icons-material/Warning'); var _Warning2 = _interopRequireDefault(_Warning);
var _Error = require('@mui/icons-material/Error'); var _Error2 = _interopRequireDefault(_Error);
var _Info = require('@mui/icons-material/Info'); var _Info2 = _interopRequireDefault(_Info);

// src/standalone/actions/action_notice.ts
var manualClear = (payload) => ({
  type: NOTICE.MANUAL_CLEAR,
  payload
});

// src/standalone/components/notice.tsx

var stylesBar = (theme2) => ({
  success: {
    backgroundColor: _colors.green[600]
  },
  error: {
    backgroundColor: theme2.palette.error.dark
  },
  info: {
    backgroundColor: theme2.palette.primary.dark
  },
  warning: {
    backgroundColor: _colors.amber[700]
  },
  icon: {
    fontSize: 20
  },
  iconVariant: {
    opacity: 0.9,
    marginRight: theme2.spacing.unit
  },
  message: {
    display: "flex",
    alignItems: "center"
  }
});
var variantIcon = {
  success: _CheckCircle2.default,
  warning: _Warning2.default,
  error: _Error2.default,
  info: _Info2.default
};
function BarContent(props) {
  const {
    classes,
    className,
    message,
    onClose,
    variant,
    open,
    ...other
  } = props;
  const Icon = variantIcon[variant];
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _material.Snackbar,
    {
      anchorOrigin: {
        vertical: "bottom",
        horizontal: "right"
      },
      open,
      autoHideDuration: 6e3,
      onClose,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _material.SnackbarContent,
        {
          className: _classnames2.default.call(void 0, classes[variant], className),
          "aria-describedby": "client-snackbar",
          message: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "span",
            {
              id: "client-snackbar",
              className: _classnames2.default.call(void 0, classes.message, "txt-notice"),
              children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { className: _classnames2.default.call(void 0, classes.icon, classes.iconVariant) }),
                message
              ]
            }
          ),
          action: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _material.IconButton,
              {
                "aria-label": "Close",
                color: "inherit",
                className: classes.close,
                onClick: onClose,
                size: "large",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _Close2.default, { className: classes.icon })
              },
              "close"
            )
          ],
          ...other
        }
      )
    }
  );
}
var BarContentWrapper = _chunkZ223KB75cjs.with_styles_default.call(void 0, stylesBar)(BarContent);
var stylesNotice = (theme2) => ({
  margin: {
    margin: theme2.spacing.unit
  }
});
function BarContentMain(variant, className, message, open, onClose) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    BarContentWrapper,
    {
      variant,
      className,
      message,
      open,
      onClose
    }
  );
}
function Notice({
  classes,
  noticeSt,
  manualClearAct
}) {
  const { status, message } = noticeSt;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: status && message ? BarContentMain(
    status,
    classes.margin,
    message,
    Boolean(status),
    manualClearAct
  ) : null });
}
var mapStateToProps7 = (state) => ({
  noticeSt: state.notice
});
var mapDispatchToProps7 = (dispatch) => _redux.bindActionCreators.call(void 0, {
  manualClearAct: manualClear
}, dispatch);
var notice_default = _redux.compose.call(void 0, 
  _chunkZ223KB75cjs.with_styles_default.call(void 0, stylesNotice),
  _reactredux.connect.call(void 0, mapStateToProps7, mapDispatchToProps7)
)(Notice);

// src/standalone/frame.tsx

var theme = _styles.createTheme.call(void 0, {
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  }
});
var styles5 = () => ({
  page: {
    backgroundColor: "#fff",
    padding: "16px 24px"
  },
  // The inputs and Submit in one row that wraps on narrow windows.
  inputBar: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: 12
  },
  slotWide: {
    flex: "2 1 240px",
    minWidth: 0
  },
  slotNarrow: {
    flex: "1 1 200px",
    minWidth: 0
  },
  slotText: {
    color: "#52606d",
    flex: "3 1 320px",
    fontSize: 14,
    lineHeight: 1.5,
    margin: 0
  }
});
function FullVersion({ classes }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.inputBar, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.slotWide, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_mol_default, {}) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.slotWide, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_file_default, {}) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.slotNarrow, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_pred_json_default, {}) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_form_default, {})
  ] });
}
var editortext = (classes) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: _classnames2.default.call(void 0, classes.slotText, "txt-sv-etext"), children: "Add a spectrum file (*.dx, *.jdx, *.JCAMP, *.zip from Bruker, *.RAW from Thermo Fisher, *.mz(X)ML) and click Submit. One 1D spectrum at a time; 2D spectra are not supported." });
function EditorVersion({ classes }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: classes.inputBar, children: [
    editortext(classes),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: classes.slotWide, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_file_default, {}) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, input_form_default, {})
  ] });
}
function Frame({ classes, editorOnly }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _styles.ThemeProvider, { theme, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _ScopedCssBaseline2.default, { className: classes.page, children: [
    editorOnly ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, EditorVersion, { classes }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FullVersion, { classes }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, content_default, { editorOnly }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, notice_default, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, loading_default, {})
  ] }) });
}
var frame_default = _chunkZ223KB75cjs.with_styles_default.call(void 0, styles5)(Frame);

// src/standalone/index.tsx

var store = null;
var getStore = () => {
  if (!store) store = store_default();
  return store;
};
function ChemSpectraClient({ editorOnly = false }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _reactredux.Provider, { store: getStore(), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, frame_default, { editorOnly }) });
}


exports.ChemSpectraClient = ChemSpectraClient;
