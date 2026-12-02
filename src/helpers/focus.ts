const itgIdTag = (d: { xL: number; xU: number }): string => (
  `${Math.round(1000 * d.xL)}-${Math.round(1000 * d.xU)}`
);

const mpyIdTag = (d: { xExtent: { xL: number; xU: number } }): string => (
  `${Math.round(1000 * d.xExtent.xL)}-${Math.round(1000 * d.xExtent.xU)}`
);

export { itgIdTag, mpyIdTag };
