const almostEqual = (a: number, b: number): boolean => (
  Math.abs(a - b) < 0.00000001 * Math.abs(a + b)
);

const calcSlope = (x1: number, y1: number, x2: number, y2: number): number => {
  if (x2 === x1) {
    return 0;
  }
  return ((y2 - y1) / (x2 - x1));
};

const findClosest = (arr: number[], target: number): number => arr.reduce((prev, curr) => Math.abs(curr - target) < Math.abs(prev - target) ? curr : prev); // eslint-disable-line

export {
  almostEqual, calcSlope, findClosest,  // eslint-disable-line
};
