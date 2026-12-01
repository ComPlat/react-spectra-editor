import React from 'react';
import { vi } from 'vitest';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import Pecker from '../../../../components/cmd_bar/07_pecker';
import { LIST_UI_SWEEP_TYPE } from '../../../../constants/list_ui';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const store = mockStore({
  ui: { sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN },
  layout: LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
  curve: {
    curveIdx: 0,
  },
  cyclicvolta: {
    spectraList: [],
  },
});
const nmrStore = mockStore({
  ui: { sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN },
  layout: LIST_LAYOUT.H1,
  curve: {
    curveIdx: 0,
  },
  cyclicvolta: {
    spectraList: [],
  },
});

const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);
nmrStore.dispatch = vi.fn(dispatchMock);

describe('<Pecker />', () => {
  let AppWrapper: React.ComponentType<{ store: MockAppStore; children: React.ReactNode }>;
  beforeEach(() => {
    AppWrapper = function ProviderWrapper({ store: providerStore, children }) {
      return (
        <Provider store={providerStore}>
          {' '}
          {children}
          {' '}
        </Provider>
      );
    };
  });

  it('render when cyclic voltammetry layout', async () => {
    const renderer = (
      <AppWrapper store={store}>
        <Pecker />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Pecker');
    expect(renderResult).toBeInTheDocument();
    expect(renderResult?.childElementCount).toEqual(4);
  });

  it('render it is not cyclic voltammetry layout', async () => {
    const renderer = (
      <AppWrapper store={nmrStore}>
        <Pecker />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Peak');
    expect(renderResult).not.toBeInTheDocument();
  });
});
