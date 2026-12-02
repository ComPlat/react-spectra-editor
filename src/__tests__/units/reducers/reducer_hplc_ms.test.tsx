import hplcMsReducer from '../../../reducers/reducer_hplc_ms';
import { CURVE, HPLC_MS } from '../../../constants/action_type';
import { ExtractJcamp } from '../../../helpers/chem';
import lcMsMzChemstationJcamp from '../../fixtures/lc_ms_jcamp_mz_chemstation';

const createTicCurve = (polarity: 'positive' | 'negative' | 'neutral', x = [1, 2], y = [10, 20]) => ({
  csCategory: ['tic', polarity],
  features: [{ data: [{ x, y }] }],
});

const createUvvisCurve = () => ({
  csCategory: ['uvvis'],
  features: [
    {
      pageSymbol: 'Wavelength=210',
      data: [{ x: [1, 2], y: [0.1, 0.2] }],
      integrations: [{ xL: 1, xU: 2 }],
      peaks: [{ x: 1.5, y: 0.15 }],
    },
    {
      pageValue: '220',
      data: [{ x: [3, 4], y: [0.3, 0.4] }],
      integrations: [{ xL: 3, xU: 4 }],
      peaks: [{ x: 3.5, y: 0.35 }],
    },
  ],
});

const createUvvisCurveNoServerIntegrations = () => ({
  csCategory: ['uvvis'],
  features: [
    {
      pageSymbol: 'Wavelength=210',
      data: [{ x: [1, 2], y: [0.1, 0.2] }],
      integrations: [],
      peaks: [{ x: 1.5, y: 0.15 }],
    },
    {
      pageValue: '220',
      data: [{ x: [3, 4], y: [0.3, 0.4] }],
      integrations: [],
      peaks: [{ x: 3.5, y: 0.35 }],
    },
  ],
});

const createMzCurve = (polarity: 'positive' | 'negative' | 'neutral', pageValue?: number) => ({
  csCategory: ['mz', polarity],
  features: [{
    ...(pageValue !== undefined ? { pageValue } : {}),
    data: [{ x: [100, 101], y: [5, 6] }],
  }],
});

describe('Test redux reducer_hplc_ms', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('gets default state', () => {
    const state = hplcMsReducer(undefined, { type: '@@INIT' } as any);
    expect(state.layout).toEqual('LC/MS');
    expect(state.tic.polarity).toEqual('positive');
    expect(state.uvvis.spectraList).toEqual([]);
    expect(state.lcmsIntegrationsExport).toEqual('percent');
    expect(state.lcmsDatasetKey).toEqual(null);
  });

  it('sets lcmsIntegrationsExport and normalizes invalid values', () => {
    const s0 = hplcMsReducer(undefined, { type: '@@INIT' } as any);
    const s1 = hplcMsReducer(s0, {
      type: HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT,
      payload: { lcmsIntegrationsExport: 'both' },
    } as any);
    expect(s1.lcmsIntegrationsExport).toEqual('both');
    const s2 = hplcMsReducer(s1, {
      type: HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT,
      payload: { lcmsIntegrationsExport: 'invalid' },
    } as any);
    expect(s2.lcmsIntegrationsExport).toEqual('percent');
  });

  it('sets LCMS curves and applies TIC fallback polarity', () => {
    const action = {
      type: CURVE.SET_ALL_CURVES,
      payload: [
        createTicCurve('negative'),
        createUvvisCurve(),
        createMzCurve('positive'),
      ],
    };

    const state = hplcMsReducer(undefined, action as any);

    expect(state.uvvis.listWaveLength).toEqual([210, 220]);
    expect(state.uvvis.selectedWaveLength).toEqual(210);
    expect(state.uvvis.currentSpectrum!.pageValue).toEqual(210);

    expect(state.tic.available).toEqual({
      positive: false,
      negative: true,
      neutral: false,
    });
    expect(state.tic.polarity).toEqual('negative');
    expect(state.tic.negative.data.x).toEqual([1, 2]);

    expect(state.ms.positive.peaks[0]).toEqual([
      { x: 100, y: 5 },
      { x: 101, y: 6 },
    ]);
    expect(state.ms.positive.pageValues).toEqual([null]);
  });

  it('keeps previous state when SET_ALL_CURVES does not contain UVVIS', () => {
    const hydrated = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload: [createTicCurve('positive'), createUvvisCurve(), createMzCurve('positive')],
    } as any);
    expect(hydrated.uvvis.spectraList.length).toBeGreaterThan(0);

    const next = hplcMsReducer(hydrated, {
      type: CURVE.SET_ALL_CURVES,
      payload: [createMzCurve('negative')],
    } as any);

    expect(next).toBe(hydrated);
  });

  it('clears hplc/ms state on HPLC_MS.CLEAR_STATE while preserving export preference', () => {
    const hydrated = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload: [createTicCurve('positive'), createUvvisCurve(), createMzCurve('positive')],
      meta: { idDt: 'dataset-A' },
    } as any);
    const withExport = hplcMsReducer(hydrated, {
      type: HPLC_MS.SET_LCMS_INTEGRATIONS_EXPORT,
      payload: { lcmsIntegrationsExport: 'both' },
    } as any);
    expect(withExport.lcmsDatasetKey).toEqual('dataset-A');
    expect(withExport.uvvis.spectraList.length).toBeGreaterThan(0);

    const cleared = hplcMsReducer(withExport, { type: HPLC_MS.CLEAR_STATE } as any);
    expect(cleared.lcmsDatasetKey).toEqual(null);
    expect(cleared.uvvis.spectraList).toEqual([]);
    expect(cleared.tic.available).toEqual({ positive: false, negative: false, neutral: false });
    expect(cleared.lcmsIntegrationsExport).toEqual('both');
  });

  it('clears integrations and peaks for all UVVIS spectra', () => {
    const hydrated = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload: [createTicCurve('positive'), createUvvisCurve()],
    } as any);

    const withSelectedSpectrum = hplcMsReducer(hydrated, {
      type: HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH,
      payload: { target: { value: 220 } },
    } as any);

    expect(withSelectedSpectrum.uvvis.currentSpectrum?.pageValue).toEqual(220);
    expect(withSelectedSpectrum.uvvis.spectraList[1].integrations.length).toBeGreaterThan(0);
    expect(withSelectedSpectrum.uvvis.spectraList[1].peaks.length).toBeGreaterThan(0);

    const clearedIntegrations = hplcMsReducer(withSelectedSpectrum, {
      type: HPLC_MS.CLEAR_INTEGRATION_ALL_HPLCMS,
    } as any);
    expect(clearedIntegrations.uvvis.spectraList.every((
      sp: any,
    ) => sp.integrations.length === 0)).toEqual(true);

    const clearedPeaks = hplcMsReducer(clearedIntegrations, {
      type: HPLC_MS.CLEAR_ALL_PEAKS_HPLCMS,
    } as any);
    expect(clearedPeaks.uvvis.spectraList.every((sp: any) => sp.peaks.length === 0)).toEqual(true);
    expect(clearedPeaks.uvvis.currentSpectrum?.pageValue).toEqual(220);
  });

  it('restores TIC RT from sessionStorage for the same dataset id', () => {
    const payload = [
      createTicCurve('positive', [1, 2, 3], [10, 20, 30]),
      createUvvisCurve(),
      createMzCurve('positive'),
    ];
    const state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'persist-rt-1' },
    } as any);
    // The reducer keeps this choice per idDt; the state it returns is not needed.
    hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_CURRENT_PAGE_VALUE,
      payload: { currentPageValue: 2 },
    } as any);
    const cleared = hplcMsReducer(undefined, { type: '@@INIT' } as any);
    expect(cleared.tic.currentPageValue).toEqual(null);
    const reloaded = hplcMsReducer(cleared, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'persist-rt-1' },
    } as any);
    expect(reloaded.tic.currentPageValue).toEqual(2);
  });

  it('restores TIC polarity and RT page from meta (ELN / JCAMP reopen)', () => {
    const payload = [
      createTicCurve('negative', [1, 2, 3], [10, 20, 30]),
      createUvvisCurve(),
      createMzCurve('negative'),
    ];
    const state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { lcmsPolarity: 'negative', lcmsMzPage: 2 },
    } as any);
    expect(state.tic.polarity).toEqual('negative');
    expect(state.tic.currentPageValue).toEqual(2);
  });

  it('restores TIC RT from UVVIS ##$CSLCMSMZPAGE (lcms_mz_page on uvvis curve)', () => {
    const uvvis = { ...createUvvisCurve(), lcms_mz_page: 2 };
    const payload = [
      createTicCurve('positive', [1, 2, 3], [10, 20, 30]),
      uvvis,
      createMzCurve('positive'),
    ];
    const state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
    } as any);
    expect(state.tic.currentPageValue).toEqual(2);
  });

  it('lets a user-selected TIC page override UVVIS ##$CSLCMSMZPAGE after bootstrap', () => {
    const uvvis = { ...createUvvisCurve(), lcms_mz_page: 2 };
    const payload = [
      createTicCurve('positive', [1, 2, 3], [10, 20, 30]),
      uvvis,
      createMzCurve('positive'),
    ];
    let state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
    } as any);

    expect(state.tic.currentPageValue).toEqual(2);

    state = hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_CURRENT_PAGE_VALUE,
      payload: { currentPageValue: 3 },
    } as any);

    expect(state.tic.currentPageValue).toEqual(3);

    const afterReload = hplcMsReducer(state, {
      type: CURVE.SET_ALL_CURVES,
      payload,
    } as any);
    expect(afterReload.tic.currentPageValue).toEqual(3);
  });

  it('selects wavelength from meta.lcmsUvvisWavelength when nothing to restore from state', () => {
    const payload = [
      createTicCurve('positive'),
      createUvvisCurve(),
      createMzCurve('positive'),
    ];
    const state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'test-dt', lcmsUvvisWavelength: 220 },
    } as any);
    expect(state.uvvis.selectedWaveLength).toEqual(220);
    expect(state.uvvis.wavelengthIdx).toEqual(1);
    expect(state.lcmsDatasetKey).toEqual('test-dt');
  });

  it('preserves unsaved UVVIS peaks and integrations when SET_ALL_CURVES refreshes curves', () => {
    const payload = [
      createTicCurve('positive', [1, 2, 3], [10, 20, 30]),
      createUvvisCurveNoServerIntegrations(),
      createMzCurve('positive'),
    ];
    let state = hplcMsReducer(undefined, { type: CURVE.SET_ALL_CURVES, payload } as any);
    state = hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_HPLCMS_PEAKS,
      payload: {
        spectrumId: state.uvvis.listWaveLength![0],
        peaks: [{ x: 1.1, y: 0.11 }],
      },
    } as any);
    state = hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_HPLCMS_INTEGRATIONS,
      payload: {
        spectrumId: state.uvvis.listWaveLength![0],
        integration: {
          xExtent: { xL: 1, xU: 1.5 },
          data: { x: [1, 1.5], y: [0.1, 0.15] },
        },
      },
    } as any);
    const refreshedPayload = [
      createTicCurve('positive', [1, 2, 3, 4], [10, 20, 30, 40]),
      createUvvisCurveNoServerIntegrations(),
      createMzCurve('positive'),
    ];
    state = hplcMsReducer(state, { type: CURVE.SET_ALL_CURVES, payload: refreshedPayload } as any);
    expect(state.uvvis.spectraList[0].peaks).toEqual([{ x: 1.1, y: 0.11 }]);
    expect(state.uvvis.spectraList[0].integrations.length).toEqual(1);
  });

  it('preserves selected wavelength when SET_ALL_CURVES reloads the same UVVIS order', () => {
    const payload = [
      createTicCurve('positive'),
      createUvvisCurve(),
      createMzCurve('positive'),
    ];
    let state = hplcMsReducer(undefined, { type: CURVE.SET_ALL_CURVES, payload } as any);
    state = hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH,
      payload: { target: { value: 220 } },
    } as any);
    expect(state.uvvis.selectedWaveLength).toEqual(220);
    const reloaded = hplcMsReducer(state, { type: CURVE.SET_ALL_CURVES, payload } as any);
    expect(reloaded.uvvis.selectedWaveLength).toEqual(220);
    expect(reloaded.uvvis.wavelengthIdx).toEqual(1);
  });

  it('restores selected wavelength after a full reset with a new dataset id', () => {
    const payload = [
      createTicCurve('positive'),
      createUvvisCurve(),
      createMzCurve('positive'),
    ];
    const state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'before-save' },
    } as any);
    // The reducer keeps this choice per idDt; the state it returns is not needed.
    hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_UVVIS_WAVE_LENGTH,
      payload: { target: { value: 220 } },
    } as any);

    const resetState = hplcMsReducer(undefined, { type: '@@INIT' } as any);
    const reloaded = hplcMsReducer(resetState, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'after-save' },
    } as any);

    expect(reloaded.uvvis.selectedWaveLength).toEqual(220);
    expect(reloaded.uvvis.wavelengthIdx).toEqual(1);
  });

  it('keeps user-selected TIC polarity when SET_ALL_CURVES reloads the same dataset', () => {
    const payload = [
      createTicCurve('positive', [1, 2, 3], [10, 20, 30]),
      createTicCurve('negative', [1, 2, 3], [10, 20, 30]),
      createUvvisCurve(),
      createMzCurve('negative', 2),
    ];
    let state = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'eln-dataset' },
    } as any);
    state = hplcMsReducer(state, {
      type: HPLC_MS.SELECT_TIC_CURVE,
      payload: { polarity: 'negative' },
    } as any);
    expect(state.tic.polarity).toEqual('negative');

    const reloaded = hplcMsReducer(state, {
      type: CURVE.SET_ALL_CURVES,
      payload,
      meta: { idDt: 'eln-dataset', lcmsPolarity: 'positive' },
    } as any);
    expect(reloaded.tic.polarity).toEqual('negative');
  });

  it('aligns currentPageValue with the new MZ feature pageValue (cross-polarity case)', () => {
    const initial = hplcMsReducer(undefined, {
      type: CURVE.SET_ALL_CURVES,
      payload: [
        createTicCurve('positive', [8.58, 8.59], [10, 20]),
        createTicCurve('negative', [8.575, 8.585], [30, 40]),
        createUvvisCurve(),
        createMzCurve('positive', 8.58),
      ],
    } as any);
    expect(initial.tic.polarity).toEqual('positive');
    expect(initial.tic.currentPageValue).toEqual(8.58);

    const polarityFlipped = hplcMsReducer(
      { ...initial, tic: { ...initial.tic, polarity: 'negative' } },
      {
        type: CURVE.SET_ALL_CURVES,
        payload: [
          createTicCurve('positive', [8.58, 8.59], [10, 20]),
          createTicCurve('negative', [8.575, 8.585], [30, 40]),
          createUvvisCurve(),
          createMzCurve('negative', 8.575),
        ],
      } as any,
    );

    expect(polarityFlipped.tic.polarity).toEqual('negative');
    expect(polarityFlipped.tic.currentPageValue).toEqual(8.575);
  });

  it('uvvis undo/redo restores peaks after UPDATE_HPLCMS_PEAKS', () => {
    const payload = [
      createTicCurve('positive'),
      createUvvisCurve(),
      createMzCurve('positive'),
    ];
    let state = hplcMsReducer(undefined, { type: CURVE.SET_ALL_CURVES, payload } as any);
    const origPeaks = state.uvvis.spectraList[0].peaks;
    state = hplcMsReducer(state, {
      type: HPLC_MS.UPDATE_HPLCMS_PEAKS,
      payload: {
        spectrumId: state.uvvis.listWaveLength![0],
        peaks: [...origPeaks, { x: 5, y: 0.5 }],
      },
    } as any);
    expect(state.uvvis.spectraList[0].peaks.length).toEqual(origPeaks.length + 1);
    expect(state.uvvisEditHistory.past.length).toEqual(1);
    state = hplcMsReducer(state, { type: HPLC_MS.UVVIS_UNDO } as any);
    expect(state.uvvis.spectraList[0].peaks).toEqual(origPeaks);
    expect(state.uvvisEditHistory.future.length).toEqual(1);
    state = hplcMsReducer(state, { type: HPLC_MS.UVVIS_REDO } as any);
    expect(state.uvvis.spectraList[0].peaks.length).toEqual(origPeaks.length + 1);
  });

  describe('TIC minute normalization reaches hplcMs state, not just listCurves.topic (issue #619)', () => {
    // Minute normalization happens once, in chem.js's extrSpectraMs, on the raw
    // parsed spectra — before entity.features/entity.spectra exist. Building
    // curves by hand (like createTicCurve above) bypasses that step entirely, so
    // this exercises the real ExtractJcamp parse to prove the fix reaches every
    // consumer of entity.features, not only the topic/feature extractParams builds.
    const buildTicJcamp = (xUnits: string, xValues: number[], yValues: number[]) => {
      const lines = [
        '##TITLE=Spectrum',
        '##JCAMP-DX=5.00',
        '##DATA TYPE=MASS TIC',
        '##DATA CLASS=XYPOINTS',
        `##XUNITS=${xUnits}`,
        '##YUNITS=COUNTS',
        `##FIRSTX=${xValues[0]}`,
        `##LASTX=${xValues[xValues.length - 1]}`,
        `##NPOINTS=${xValues.length}`,
        '##XYDATA=(XY..XY)',
        ...xValues.map((x, i) => `${x}, ${yValues[i]}`),
        '##END=',
      ];
      return `\n${lines.join('\n')}\n`;
    };

    const uvvisJcamp = `

$$ === CHEMSPECTRA UVVIS PEAK TABLE ===
##TITLE=probe-uvvis
##JCAMP-DX=5.00
##DATA TYPE=LC/MS
##DATA CLASS=PEAK TABLE
##SYMBOL=X, Y
##XUNITS=MINUTES
##YUNITS=DETECTOR SIGNAL
##$CSCATEGORY=UVVIS PEAK TABLE
##PAGE=210.0
##NPOINTS=3
##DATA TABLE= (XY..XY), PEAKS
1.0, 10;
5.0, 20;
14.0, 30;
##END=
`;

    it('a seconds-tagged TIC ends up minutes-scaled in state.hplcMs.tic and currentPageValue', () => {
      const ticEntity = ExtractJcamp(buildTicJcamp('SECONDS', [67.369, 450, 838.976], [100, 200, 300]));
      const uvvisEntity = ExtractJcamp(uvvisJcamp);

      const state: any = hplcMsReducer(undefined, {
        type: CURVE.SET_ALL_CURVES,
        payload: [ticEntity, uvvisEntity],
      } as any);

      expect(state.tic.polarity).toEqual('neutral');
      const { x } = state.tic.neutral.data;
      [1.1228166666666666, 7.5, 13.982933333333333].forEach((expected, i) => {
        expect(x[i]).toBeCloseTo(expected);
      });
      // the auto-selected retention time must be the minutes value, not the raw 67.369 seconds
      expect(state.tic.currentPageValue).toBeCloseTo(1.1228166666666666);
    });

    // Review finding B3: resolveSecToMinScale only rescaled data[0].x. An m/z
    // entity's ##PAGE=T=... retention-time markers go through a separate code
    // path (parseChemstationPages / the ntuples rebuild) that never touched
    // them, and hydrate.js unconditionally overrides tic.currentPageValue with
    // that raw page value whenever an m/z feature yields one — so even after
    // the TIC axis itself was fixed, a seconds-tagged m/z sibling could still
    // clobber currentPageValue with an unscaled seconds number.
    it("an m/z entity's seconds-tagged ##PAGE values do not clobber tic.currentPageValue with a raw-seconds RT (B3)", () => {
      const ticEntity = ExtractJcamp(buildTicJcamp('SECONDS', [67.369, 450, 838.976], [100, 200, 300]));
      const uvvisEntity = ExtractJcamp(uvvisJcamp);
      // lc_ms_jcamp_mz_chemstation's own ##PAGE=T= values are already minutes
      // (its first page, 1.1228166666666666, matches lc_ms_jcamp_tic_chemstation's
      // ##FIRSTX exactly) — multiply them by 60 to simulate the seconds-tagged
      // case the bug report describes.
      const secondsTaggedMz = lcMsMzChemstationJcamp.replace(
        /##PAGE=T= ([\d.]+)/g,
        (_match: string, num: string) => `##PAGE=T= ${Number(num) * 60}`,
      );
      const mzEntity = ExtractJcamp(secondsTaggedMz);

      const state: any = hplcMsReducer(undefined, {
        type: CURVE.SET_ALL_CURVES,
        payload: [ticEntity, mzEntity, uvvisEntity],
      } as any);

      expect(state.tic.neutral.data.x[0]).toBeCloseTo(1.1228166666666666);
      // the m/z feature's retention time must be minutes-consistent with the
      // TIC axis, not the raw 67.369-second page value it was tagged with.
      expect(state.tic.currentPageValue).toBeCloseTo(1.1228166666666666);
    });
  });
});
