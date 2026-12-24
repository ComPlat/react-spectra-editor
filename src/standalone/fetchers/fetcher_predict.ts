import type { AnyRecord } from '../../types/index';

export interface PredictNmrParams {
  molfile: File | Blob | false;
  peaks: AnyRecord[];
  layout: string;
  shift: AnyRecord;
}

export interface PredictIrParams {
  molfile: File | Blob | false;
  spectrum: File | Blob | false;
  layout: string;
}

export type PredictPayload = PredictNmrParams & PredictIrParams;

interface RequestParams {
  url: string;
  data: FormData;
}

const getParamsNmr = ({
  molfile, peaks, layout, shift,
}: PredictNmrParams): RequestParams => {
  const jsonPeaks = JSON.stringify(peaks);
  const jsonShift = JSON.stringify(shift);
  const data = new FormData();
  data.append('molfile', molfile instanceof Blob ? molfile : String(molfile));
  data.append('layout', layout);
  data.append('peaks', jsonPeaks);
  data.append('shift', jsonShift);

  const url = '/api/v1/chemspectra/predict/nmr_peaks_form';

  return { url, data };
};

const getParamsIr = ({ molfile, spectrum }: PredictIrParams): RequestParams => {
  const data = new FormData();
  data.append('molfile', molfile instanceof Blob ? molfile : String(molfile));
  data.append('spectrum', spectrum instanceof Blob ? spectrum : String(spectrum));

  const url = '/api/v1/chemspectra/predict/infrared';

  return { url, data };
};

const predict = (payload: PredictPayload): Promise<AnyRecord | void> => {
  const { layout } = payload;
  const params = layout === 'IR'
    ? getParamsIr(payload)
    : getParamsNmr(payload);
  const { url, data } = params;

  const promise = fetch(
    url,
    {
      credentials: 'same-origin',
      method: 'post',
      body: data,
    },
  ).then((response) => response.json())
    .then((json: AnyRecord) => json)
    .catch((err) => {
      console.log(err); // eslint-disable-line
    });

  return promise;
};

const FetcherPredict = {
  predict,
};

export default FetcherPredict;
