import type { AnyRecord } from '../types/index';

// Name of a curve as shown in the graph selection panel: the host-provided
// file name, else the spectrum title, else "Spectrum N".
const fallbackName = (entityFileNames: string[] | undefined | null, idx: number): string => {
  if (entityFileNames && idx < entityFileNames.length) {
    return entityFileNames[idx];
  }
  return '';
};

const curveDisplayName = (
  spectra: AnyRecord | undefined | null,
  idx: number,
  entityFileNames?: string[] | null,
): string => (
  fallbackName(entityFileNames, idx)
  || spectra?.title
  || spectra?.feature?.title
  || spectra?.spectrum?.title
  || `Spectrum ${idx + 1}`
);

export default curveDisplayName;
