import { LIST_LAYOUT } from './list_layout';

const optionsAxisX: Record<string, string[]> = {
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: ['', 'Voltage in V', 'Voltage vs Ref in V', 'Potential in V', 'Potential vs Ref in V'],
};

const optionsAxisY: Record<string, string[]> = {
  [LIST_LAYOUT.CYCLIC_VOLTAMMETRY]: ['', 'Current in A', 'Current in mA'],
};

const LIST_AXES: {
  x: Record<string, string[]>;
  y: Record<string, string[]>;
} = {
  x: optionsAxisX,
  y: optionsAxisY,
};

export {
  LIST_AXES, // eslint-disable-line import/prefer-default-export
};
