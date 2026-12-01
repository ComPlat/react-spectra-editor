export interface DetectorOption {
  name: string;
  label: string;
}

const rI: DetectorOption = {
  name: 'Refractive index',
  label: 'RI',
};

const uV: DetectorOption = {
  name: 'Ultraviolet',
  label: 'UV',
};

const LIST_DETECTORS: DetectorOption[] = [
  rI, uV,
];

export {
  LIST_DETECTORS, // eslint-disable-line import/prefer-default-export
};
