import type { AnyRecord } from '../types/index';

export interface ExtentY {
  yL: number;
  yU: number;
}

export interface ExtentX {
  xL: number;
  xU: number;
}

export interface SweepFocusLike {
  data?: AnyRecord[];
  dataPks?: AnyRecord[];
  currentExtent?: {
    yExtent?: ExtentY;
    [key: string]: any;
  };
  h?: number;
  scales?: {
    y: {
      invert: (value: number) => number;
    };
    [key: string]: any;
  };
  [key: string]: any;
}

const resolveVisibleYExtent = (focus: SweepFocusLike): ExtentY => {
  const { currentExtent, h, scales } = focus;
  if (currentExtent && currentExtent.yExtent) {
    return currentExtent.yExtent;
  }

  const yes = [h as number, 0].map(scales!.y.invert).sort((a, b) => a - b);
  return { yL: yes[0], yU: yes[1] };
};

const buildSweepPayloadFromXBounds = (
  focus: SweepFocusLike,
  xA: number | string,
  xB: number | string,
): {
  xExtent: ExtentX;
  yExtent: ExtentY;
  data: AnyRecord[] | undefined;
  dataPks: AnyRecord[] | undefined;
} => {
  const { data, dataPks } = focus;
  const xes = [xA, xB].map((x) => Number(x)).sort((a, b) => a - b);

  return {
    xExtent: { xL: xes[0], xU: xes[1] },
    yExtent: resolveVisibleYExtent(focus),
    data,
    dataPks,
  };
};

export { buildSweepPayloadFromXBounds, resolveVisibleYExtent };
