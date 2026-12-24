import { camelizeKeys } from 'humps';
import type { AnyRecord } from '../../types/index';

export interface ConvertMolTarget {
  mol: File | Blob | false;
}

const convertMol = (target: ConvertMolTarget): Promise<AnyRecord | void> => {
  const { mol } = target;
  const data = new FormData();
  data.append('molfile', mol instanceof Blob ? mol : String(mol));

  const promise = fetch(
    '/api/v1/chemspectra/molfile/convert',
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

const FetcherMol = {
  convertMol,
};

export default FetcherMol;
