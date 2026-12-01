import React from 'react';
import { vi } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import GraphSelectionPanel from '../../../../components/panel/graph_selection';
import '@testing-library/jest-dom';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const emptyStore = mockStore({ curve: {}, layout: '' });
const store = mockStore({
  curve: {
    curveIdx: 0,
    listCurves: [],
  },
  layout: 'CYCLIC VOLTAMMETRY',
});
const dispatchMock = () => Promise.resolve({});
emptyStore.dispatch = vi.fn(dispatchMock);
store.dispatch = vi.fn(dispatchMock);

/*
  Charaterization Tests
*/

describe('GraphSelectionPanel', () => {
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

  afterEach(() => {
    cleanup();
  });

  test('Render with empty store', () => {
    const renderer = (
      <AppWrapper store={emptyStore}>
        <GraphSelectionPanel expand={false} onExapnd={() => {}} entityFileNames={[]} />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    expect(queryByTestId('GraphSelectionPanel')).toBeNull();
  });

  test('Render with store', () => {
    const renderer = (
      <AppWrapper store={store}>
        <GraphSelectionPanel expand={false} onExapnd={() => {}} entityFileNames={[]} />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    expect(queryByTestId('GraphSelectionPanel')).toBeInTheDocument();
  });
});
