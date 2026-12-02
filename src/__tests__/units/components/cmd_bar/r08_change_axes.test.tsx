import React from 'react';
import { vi } from 'vitest';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChangeAxes from '../../../../components/cmd_bar/r08_change_axes';
import { AXES } from '../../../../constants/action_type';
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

  it('clears non-empty yUnit in CYCLIC_VOLTAMMETRY and handles missing axesUnits.axes', () => {
    const cvStore = mockStore({
      axesUnits: { axes: [{ xUnit: '', yUnit: 'mA' }] },
      curve: { curveIdx: 0 },
      layout: LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
    });
    const dispatchSpy = vi.fn(dispatchMock);
    cvStore.dispatch = dispatchSpy;
    render(
      <AppWrapper store={cvStore}>
        <ChangeAxes />
      </AppWrapper>,
    );
    expect(dispatchSpy).toHaveBeenCalledWith({
      type: AXES.UPDATE_Y_AXIS,
      payload: { value: '', curveIndex: 0 },
    });

    const missingAxesStore = mockStore({
      axesUnits: { axes: [] },
      curve: { curveIdx: 0 },
      layout: LIST_LAYOUT.CYCLIC_VOLTAMMETRY,
    });
    const noDispatchSpy = vi.fn(dispatchMock);
    missingAxesStore.dispatch = noDispatchSpy;
    render(
      <AppWrapper store={missingAxesStore}>
        <ChangeAxes />
      </AppWrapper>,
    );
    expect(noDispatchSpy).not.toHaveBeenCalled();
  });
});
