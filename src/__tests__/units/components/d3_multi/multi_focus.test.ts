import * as d3 from 'd3';
import { vi } from 'vitest';
import MultiFocus from '../../../../components/d3_multi/multi_focus';
import LineFocus from '../../../../components/d3_line/line_focus';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

// Review finding B5 (#232): the CV current-density factor on the chart
// (computeYTransformFactor) must convert the electrode area to cm² exactly
// once. Physically 100 mm² == 1 cm², so the factor for the two must match —
// double-dividing by 100 for mm² made it 100x too small.
// (computeYTransformFactor is pure — it ignores `this` — so it is called via
//  the prototype.)
describe('MultiFocus.computeYTransformFactor — CV current density (B5)', () => {
  const compute = (cvSt: AnyRecord) => MultiFocus.prototype.computeYTransformFactor.call({}, LIST_LAYOUT.CYCLIC_VOLTAMMETRY, cvSt, { yUnit: 'A' });

  it('treats 100 mm² the same as 1 cm²', () => {
    const fMm2 = compute({ useCurrentDensity: true, areaValue: 100, areaUnit: 'mm²' });
    const fCm2 = compute({ useCurrentDensity: true, areaValue: 1, areaUnit: 'cm²' });
    expect(fMm2).toBeCloseTo(fCm2);
    expect(fMm2).toBeCloseTo(1.0); // double /100 for mm² gives 0.01
  });

  it('gives A/cm² for a mm² area (factor = 100 / area_mm²)', () => {
    // 50 mm² == 0.5 cm² → factor 1 / 0.5 = 2
    expect(compute({ useCurrentDensity: true, areaValue: 50, areaUnit: 'mm²' })).toBeCloseTo(2.0);
  });

  it('returns 1.0 when current density is off', () => {
    expect(compute({ useCurrentDensity: false })).toBeCloseTo(1.0);
  });
});

// S1: a multi-selection including an unrecognised-datatype entity draws here, so
// this must use the shared Format.isNonReversedXLayout too.
describe('MultiFocus.reverseXAxis (S1)', () => {
  const mf = Object.create(MultiFocus.prototype);

  it('does not reverse the axis for PLAIN', () => {
    expect(mf.reverseXAxis(LIST_LAYOUT.PLAIN)).toBe(false);
  });

  it('still reverses the axis for NMR layouts', () => {
    expect(mf.reverseXAxis(LIST_LAYOUT.C13)).toBe(true);
  });

  it('still does not reverse the axis for AIF', () => {
    expect(mf.reverseXAxis(LIST_LAYOUT.AIF)).toBe(false);
  });

  // These were missing from this component's own list, so a multi-selection of
  // them drew reversed while a single one drew ascending.
  it.each([LIST_LAYOUT.EMISSIONS, LIST_LAYOUT.DLS_ACF, LIST_LAYOUT.DLS_INTENSITY])(
    'does not reverse the axis for %s',
    (layout) => {
      expect(mf.reverseXAxis(layout)).toBe(false);
    },
  );
});

describe('MultiFocus.update MountBrush integration mode forwarding', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('forwards isUiAddIntgSt to MountBrush and mounts brushX when integration add mode is active', () => {
    const container = d3.select(document.body).append('div').attr('class', 'd3Line');
    const svg = container.append('svg');
    svg.append('g').attr('class', 'focus-main');

    const mf = new MultiFocus({
      W: 500,
      H: 300,
      entities: [],
      clickUiTargetAct: vi.fn(),
      selectUiSweepAct: vi.fn(),
      scrollUiWheelAct: vi.fn(),
    });
    mf.svg = svg;

    mf.update({
      entities: [],
      curveSt: { curveIdx: 0, isShowAllCurve: false, isNormalized: false },
      filterSeed: [],
      filterPeak: [],
      tTrEndPts: [],
      tSfPeaks: [],
      editPeakSt: {
        selectedIdx: 0,
        peaks: [],
      },
      layoutSt: LIST_LAYOUT.H1,
      sweepExtentSt: { xExtent: false, yExtent: false },
      isUiAddIntgSt: true,
      isUiSplitIntgSt: false,
      isUiVisualSplitIntgSt: false,
      isUiNoBrushSt: true,
      cyclicvoltaSt: { spectraList: [] },
      shiftSt: { shifts: [] },
      integrationSt: { integrations: [] },
      mtplySt: { multiplicities: [] },
      uiSt: {},
      yInvertedSt: false,
    });

    expect(mf.isUiAddIntgSt).toBe(true);
    expect(svg.selectAll('.brushX').size()).toBe(1);
    expect(svg.selectAll('.brush').size()).toBe(0);
  });
});

describe('HPLC peak marker and text DOM IDs', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it.each([
    ['MultiFocus', MultiFocus],
    ['LineFocus', LineFocus],
  ])('%s assigns #mpp... to peak paths and #bpt... to peak labels without duplicate IDs', (_name, FocusCtor) => {
    const svg = d3.select(document.body).append('svg');
    const pPath = svg.append('g').attr('class', 'pPath');
    const bpTxt = svg.append('g').attr('class', 'bpTxt');

    const focus = Object.create(FocusCtor.prototype);
    Object.assign(focus, {
      svg,
      tags: { pPath, bpTxt },
      layout: LIST_LAYOUT.HPLC_UVVIS,
      jcampIdx: 0,
      cyclicvoltaSt: { spectraList: [] },
      yTransformFactor: 1,
      dataPks: [{ x: 1.25, y: 100 }],
      scales: {
        x: d3.scaleLinear().domain([0, 10]).range([0, 500]),
        y: d3.scaleLinear().domain([0, 200]).range([200, 0]),
      },
      currentExtent: null,
      shouldUpdate: {
        sameXY: false,
        sameEpSt: false,
        sameDtPk: false,
        sameSfPk: false,
        sameJcampIdx: false,
      },
      onClickTarget: vi.fn(),
    });

    focus.drawPeaks(null);

    expect(document.querySelectorAll('#mpp1250')).toHaveLength(1);
    expect(document.querySelectorAll('#bpt1250')).toHaveLength(1);
    const peakPath = document.querySelector('#mpp1250') as SVGElement;
    const peakText = document.querySelector('#bpt1250') as SVGElement;
    expect(peakPath.tagName.toLowerCase()).toBe('path');
    expect(peakText.tagName.toLowerCase()).toBe('text');
    expect(peakText.getAttribute('fill')).toBe('#228B22');

    peakPath.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    expect(peakText.style.fill).toBe('blue');

    peakPath.dispatchEvent(new MouseEvent('mouseout', { bubbles: true }));
    expect(peakText.style.fill).toBe('');
    expect(peakText.getAttribute('fill')).toBe('#228B22');
  });
});
