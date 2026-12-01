/// <reference types="vite/client" />
/// <reference types="@testing-library/jest-dom" />

declare module '*.css';

declare module '@complat/react-svg-file-zoom-pan' {
  import type { ComponentType } from 'react';

  export interface SvgFileZoomPanProps {
    svg?: string;
    svgString?: string;
    highlightIDs?: string[];
    clickCb?: (id: string, event?: unknown) => void;
    width?: number | string;
    height?: number | string;
    [key: string]: any;
  }

  const SvgFileZoomPan: ComponentType<SvgFileZoomPanProps>;
  export default SvgFileZoomPan;
}

declare module 'base-64' {
  export function encode(input: string): string;
  export function decode(input: string): string;
  const base64: {
    encode: typeof encode;
    decode: typeof decode;
  };
  export default base64;
}

declare module 'd3-tip' {
  export interface D3Tip {
    attr: (...args: any[]) => D3Tip;
    offset: (...args: any[]) => D3Tip;
    html: (...args: any[]) => D3Tip;
    show: (...args: any[]) => D3Tip;
    hide: (...args: any[]) => D3Tip;
    direction: (...args: any[]) => D3Tip;
    style: (...args: any[]) => D3Tip;
    destroy: () => D3Tip;
    (selection: any): void;
  }

  export default function d3Tip(): D3Tip;
}

declare module 'jcampconverter' {
  export interface JcampResult {
    flatten?: any[];
    children?: any[];
    profiling?: any;
    logs?: any[];
    info?: Record<string, any>;
    meta?: Record<string, any>;
    spectra?: any[];
    [key: string]: any;
  }

  const Jcampconverter: {
    convert: (jcamp: string | ArrayBuffer, options?: Record<string, any>) => JcampResult;
  };
  export default Jcampconverter;
}

declare module 'ml-savitzky-golay-generalized' {
  export interface SavitzkyGolayOptions {
    windowSize?: number;
    derivative?: number;
    polynomial?: number;
    [key: string]: any;
  }

  export default function savitzkyGolay(
    ys: number[],
    xs: number | number[],
    options?: SavitzkyGolayOptions,
  ): number[];
}
