import React from 'react';
import { vi } from 'vitest';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChangeAxes from '../../../../components/cmd_bar/r08_change_axes';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const store = mockStore({
  axesUnits: { axes: [{ xUnit: '', yUnit: '' }] },
  curve: { curveIdx: 0 },
  layout: LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
});
const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);

describe('<ChangeAxes />', () => {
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

  it('render', async () => {
    const renderer = (
      <AppWrapper store={store}>
        <ChangeAxes />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('ChangeAxes');
    expect(renderResult).toBeInTheDocument();
  });
});
