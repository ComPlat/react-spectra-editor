import { camelizeKeys } from 'humps';
import type { AnyRecord } from '../../types/index';

export interface ConvertFileTarget {
  file: File | Blob;
  mass?: number | string | false;
  mol?: File | Blob | false;
}

export interface ShiftSaveData {
  peak?: {
    x?: number | string;
    [key: string]: any;
  } | false | null;
  ref?: {
    name?: string;
    value?: number | string;
    [key: string]: any;
  } | false | null;
  [key: string]: any;
}

export interface SaveFileTarget {
  src: File | Blob;
  dst: File | Blob;
  filename?: string;
  mol?: File | Blob | false;
  dstList?: File[] | false;
  peakStr?: string;
  shift?: ShiftSaveData | false | null;
  mass?: number | string | false;
  scan?: unknown;
  thres?: unknown;
  predict?: string;
  integration?: string;
  multiplicity?: string;
  waveLength?: string;
  cyclicvolta?: string;
  dscMetaData?: string;
}

export interface RefreshFileTarget {
  src: File | Blob;
  dst: File | Blob;
  filename?: string;
  dstList?: File[] | false;
  mol?: File | Blob | false;
  peakStr?: string;
  shift?: ShiftSaveData | false | null;
  mass?: number | string | false;
  scan?: unknown;
  thres?: unknown;
  predict?: string;
  integration?: string;
  multiplicity?: string;
  waveLength?: string;
  cyclicvolta?: string;
}

export interface SaveFileResult {
  ok: boolean;
  error?: unknown;
}

// The backend reads an absent field as "none" and parses several as JSON. A value the editor
// does not have (undefined) would otherwise go out as the string "undefined", which fails
// to parse.
const appendDefined = (data: FormData, key: string, value: unknown): void => {
  if (value !== undefined) {
    data.append(key, value instanceof Blob ? value : String(value));
  }
};

const convertFile = (target: ConvertFileTarget): Promise<AnyRecord | void> => {
  const { file, mass, mol } = target;
  const data = new FormData();
  data.append('file', file);
  data.append('molfile', mol instanceof Blob ? mol : String(mol));
  data.append('mass', String(mass));

  const promise = fetch(
    '/api/v1/chemspectra/file/convert',
    {
      credentials: 'same-origin',
      method: 'post',
      body: data,
    },
  ).then((response) => response.json())
    .then((json) => camelizeKeys(json) as AnyRecord)
    .catch((err) => {
      console.log(err); // eslint-disable-line
    });

  return promise;
};

const saveFile = (target: SaveFileTarget): Promise<SaveFileResult> => {
  const {
    src, dst, filename, mol, dstList, peakStr, shift, mass, scan, thres, predict,
    integration, multiplicity, waveLength, cyclicvolta, dscMetaData,
  } = target;

  const data = new FormData();
  data.append('src', src);
  data.append('dst', dst);
  appendDefined(data, 'molfile', mol);
  appendDefined(data, 'filename', filename);
  appendDefined(data, 'peaks_str', peakStr);
  if (shift) {
    appendDefined(data, 'shift_select_x', shift.peak ? shift.peak.x : undefined);
    if (shift.ref && typeof shift.ref === 'object') {
      appendDefined(data, 'shift_ref_name', shift.ref.name);
      appendDefined(data, 'shift_ref_value', shift.ref.value);
    }
  }
  appendDefined(data, 'mass', mass);
  appendDefined(data, 'scan', scan);
  appendDefined(data, 'thres', thres);
  appendDefined(data, 'predict', predict);
  appendDefined(data, 'integration', integration);
  appendDefined(data, 'multiplicity', multiplicity);
  appendDefined(data, 'wave_length', waveLength);
  appendDefined(data, 'cyclic_volta', cyclicvolta);
  appendDefined(data, 'dsc_meta_data', dscMetaData);

  if (dstList) {
    dstList.forEach((dstFile) => {
      data.append('dst_list', dstFile);
    });
  }

  const promise = fetch(
    '/api/v1/chemspectra/file/save',
    {
      credentials: 'same-origin',
      method: 'post',
      body: data,
    },
  ).then((response): Promise<SaveFileResult> => {
    // A refusal is { error } as JSON, not a zip: report it instead of downloading it.
    if (!response.ok) {
      return response.json()
        .catch(() => ({}))
        .then((body: AnyRecord) => ({ ok: false, error: body && body.error }));
    }
    return response.blob().then((blob) => {
      const a = document.createElement('a');
      a.style.cssText = 'display: none';
      document.body.appendChild(a);
      const url = window.URL.createObjectURL(blob);
      a.href = url;
      a.download = `${filename}.zip`;
      a.click();
      window.URL.revokeObjectURL(url);
      return { ok: true };
    });
  }).catch((err) => {
    console.log(err); // eslint-disable-line
    return { ok: false };
  });

  return promise;
};

const refreshFile = (target: RefreshFileTarget): Promise<AnyRecord | void> => {
  const {
    src, dst, filename, dstList, mol, peakStr, shift, mass, scan, thres, predict,
    integration, multiplicity, waveLength, cyclicvolta,
  } = target;

  const data = new FormData();
  data.append('src', src);
  data.append('dst', dst);
  appendDefined(data, 'molfile', mol);
  appendDefined(data, 'filename', filename);
  appendDefined(data, 'peaks_str', peakStr);
  if (shift) {
    appendDefined(data, 'shift_select_x', shift.peak ? shift.peak.x : undefined);
    if (shift.ref && typeof shift.ref === 'object') {
      appendDefined(data, 'shift_ref_name', shift.ref.name);
      appendDefined(data, 'shift_ref_value', shift.ref.value);
    }
  }
  appendDefined(data, 'mass', mass);
  appendDefined(data, 'scan', scan);
  appendDefined(data, 'thres', thres);
  appendDefined(data, 'predict', predict);
  appendDefined(data, 'integration', integration);
  appendDefined(data, 'multiplicity', multiplicity);
  appendDefined(data, 'wave_length', waveLength);
  appendDefined(data, 'cyclic_volta', cyclicvolta);
  // Refresh Simulation: chem-spectra-app simulates the NMR spectrum from the molfile only
  // when asked, and compares the value with exactly 'true'.
  data.append('simulatenmr', 'true');

  if (dstList) {
    dstList.forEach((dstFile) => {
      data.append('dst_list', dstFile);
    });
  }

  const promise = fetch(
    '/api/v1/chemspectra/file/refresh',
    {
      credentials: 'same-origin',
      method: 'post',
      body: data,
    },
  ).then((response) => response.json())
    .then((json) => camelizeKeys(json) as AnyRecord)
    .catch((err) => {
      console.log(err); // eslint-disable-line
    });

  return promise;
};

const FetcherFile = {
  convertFile, saveFile, refreshFile,
};

export default FetcherFile;
