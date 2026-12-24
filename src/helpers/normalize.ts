// Normalization for the multi-spectra comparison view: every curve is scaled
// so that its highest peak matches the highest peak of the reference curve.
// The y axis then shows percent of that peak height.

export interface YPoint {
  y: number;
  [key: string]: any;
}

const maxY = (data: YPoint[] | undefined | null): number | null => {
  if (!Array.isArray(data) || data.length === 0) return null;
  let max = -Infinity;
  data.forEach((d) => {
    if (d && Number.isFinite(d.y) && d.y > max) max = d.y;
  });
  return Number.isFinite(max) ? max : null;
};

const scaleToReference = <T extends YPoint>(
  data: T[],
  refMax: number,
): T[] => {
  const curMax = maxY(data);
  if (!(refMax > 0) || !(curMax != null && curMax > 0)) return data;
  const factor = refMax / curMax;
  return data.map((d) => ({ ...d, y: d.y * factor }));
};

const toPercent = (y: number, refMax: number): number => (refMax > 0 ? (y / refMax) * 100 : y);

export { maxY, scaleToReference, toPercent };
