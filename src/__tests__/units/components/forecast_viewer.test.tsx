import React from 'react';
import { vi } from 'vitest';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

import ForecastViewer from '../../../components/forecast_viewer';
import type { AnyRecord } from '../../../types/index';

vi.mock('../../../components/d3_line/index', () => ({
  default: function MockD3Line() {
    return <div data-testid="viewer-line" />;
  },
}));
vi.mock('../../../components/forecast/nmr_viewer', () => ({
  default: function MockNmrViewer() {
    return <div />;
  },
}));
vi.mock('../../../components/forecast/ir_viewer', () => ({
  default: function MockIrViewer() {
    return <div />;
  },
}));

const mockStore = configureStore<AnyRecord, any>([]);

const storeState = {
  ui: { viewer: 'SPECTRUM' },
  jcamp: { jcamps: [{ others: [] }] },
  wavelength: {},
  curve: { curveIdx: 0 },
};

const baseProps = {
  topic: {},
  feature: {},
  cLabel: '',
  xLabel: '',
  yLabel: '',
  isNmr: false,
  isIr: false,
  isUvvis: false,
  isXRD: false,
};

describe('ForecastViewer — does not re-dispatch FORECAST.INIT_STATUS on host-churned-but-equivalent forecast', () => {
  it('dispatches once on mount, not again for a fresh-but-content-equal forecast object', () => {
    const store = mockStore(storeState);
    store.dispatch = vi.fn(() => Promise.resolve({}));

    const forecastA = { molecule: { id: 1 }, predictions: { running: false } };
    const { rerender } = render(
      <Provider store={store}>
        <ForecastViewer {...baseProps} forecast={forecastA} />
      </Provider>,
    );
    const dispatchCountAfterMount = (store.dispatch as ReturnType<typeof vi.fn>).mock.calls.length;
    expect(dispatchCountAfterMount).toBeGreaterThan(0);

    for (let i = 0; i < 5; i += 1) {
      const forecastEquivalent = { molecule: { id: 1 }, predictions: { running: false } };
      rerender(
        <Provider store={store}>
          <ForecastViewer {...baseProps} forecast={forecastEquivalent} />
        </Provider>,
      );
    }

    expect((store.dispatch as ReturnType<typeof vi.fn>).mock.calls.length)
      .toEqual(dispatchCountAfterMount);
  });

  it('still dispatches when the forecast predictions genuinely change', () => {
    const store = mockStore(storeState);
    store.dispatch = vi.fn(() => Promise.resolve({}));

    const forecastA = { molecule: { id: 1 }, predictions: { running: false } };
    const { rerender } = render(
      <Provider store={store}>
        <ForecastViewer {...baseProps} forecast={forecastA} />
      </Provider>,
    );
    const dispatchCountAfterMount = (store.dispatch as ReturnType<typeof vi.fn>).mock.calls.length;

    const forecastB = { molecule: { id: 1 }, predictions: { running: true, refreshed: true } };
    rerender(
      <Provider store={store}>
        <ForecastViewer {...baseProps} forecast={forecastB} />
      </Provider>,
    );

    expect((store.dispatch as ReturnType<typeof vi.fn>).mock.calls.length)
      .toBeGreaterThan(dispatchCountAfterMount);
  });
});
