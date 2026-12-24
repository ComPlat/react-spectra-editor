import type { AnyRecord } from '../../../types/index';

export interface BackendLcmsIntegral {
  from: unknown;
  to: unknown;
  value: unknown;
  integral: unknown;
  wavelength: unknown;
}

export function formatLcmsPeaksForBackend(hplcMsSt?: AnyRecord | null): AnyRecord[] {
  const allPeaks: AnyRecord[] = [];
  if (hplcMsSt && hplcMsSt.uvvis && hplcMsSt.uvvis.spectraList) {
    hplcMsSt.uvvis.spectraList.forEach((spectrum: AnyRecord) => {
      if (spectrum.peaks && spectrum.peaks.length > 0) {
        const { pageValue } = spectrum;
        spectrum.peaks.forEach((peak: AnyRecord) => {
          allPeaks.push({ ...peak, wavelength: pageValue });
        });
      }
    });
  }
  return allPeaks;
}

export function formatLcmsIntegralsForBackend(hplcMsSt?: AnyRecord | null): BackendLcmsIntegral[] {
  const allIntegrals: BackendLcmsIntegral[] = [];
  if (hplcMsSt && hplcMsSt.uvvis && hplcMsSt.uvvis.spectraList) {
    hplcMsSt.uvvis.spectraList.forEach((spectrum: AnyRecord) => {
      if (spectrum.integrations && spectrum.integrations.length > 0) {
        const { pageValue } = spectrum;
        spectrum.integrations.forEach((integral: AnyRecord) => {
          allIntegrals.push({
            from: integral.xL,
            to: integral.xU,
            value: integral.area,
            integral: integral.absoluteArea,
            wavelength: pageValue,
          });
        });
      }
    });
  }
  return allIntegrals;
}

export function getLcmsMzPageData(hplcMsSt?: AnyRecord | null): AnyRecord[] | null {
  const tic = hplcMsSt?.tic;
  const ms = hplcMsSt?.ms;
  if (!tic || !ms) return null;
  const polarity = tic.polarity || 'positive';
  let polarityKey = 'neutral';
  if (polarity === 'negative') polarityKey = 'negative';
  else if (polarity === 'positive') polarityKey = 'positive';
  const ticDataX = tic[polarityKey]?.data?.x;
  if (!Array.isArray(ticDataX) || !Number.isFinite(tic.currentPageValue)) return null;
  let currentIndex: number = ms[polarityKey]?.pageValues?.findIndex(
    (value: unknown) => Number.isFinite(value)
      && Math.abs((value as number) - tic.currentPageValue) < 1e-6,
  );
  if (!Number.isFinite(currentIndex) || currentIndex < 0) {
    currentIndex = ticDataX.findIndex(
      (x: number) => Math.abs(x - tic.currentPageValue) < 1e-6,
    );
  }
  if (currentIndex < 0) return null;
  const peaks = ms[polarityKey]?.peaks?.[currentIndex];
  return Array.isArray(peaks) ? peaks : null;
}
