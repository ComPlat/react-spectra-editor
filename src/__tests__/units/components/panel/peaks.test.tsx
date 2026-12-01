import React from 'react';
import { vi } from 'vitest';
import { render } from '@testing-library/react';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Peaks from '../../../../components/panel/peaks';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const store = mockStore({
  editPeak: {
    present: {
      selectedIdx: 0,
      peaks: [
        {
          prevOffset: 0,
          pos: [],
          neg: [],
        },
      ],
    },
  },
  curve: {
    listCurves: [{ feature: {} }],
    curveIdx: 0,
  },
  layout: LIST_LAYOUT.SEC,
});
const failedStore = mockStore({
  editPeak: {
    present: {
      selectedIdx: 0,
      peaks: [
        {
          prevOffset: 0,
          pos: [],
          neg: [],
        },
      ],
    },
  },
  curve: {
    listCurves: [{}],
    curveIdx: 1,
  },
  layout: LIST_LAYOUT.SEC,
});
const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);

const theme = createTheme({
  typography: {
    useNextVariants: true,
  },
} as AnyRecord);

describe('<Peaks />', () => {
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

  test('Render peaks panel info', () => {
    const renderer = (
      <AppWrapper store={store}>
        <ThemeProvider theme={theme}>
          <Peaks expand={false} onExapnd={() => {}} />
        </ThemeProvider>
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    expect(queryByTestId('PeaksPanelInfo')).toBeInTheDocument();
  });

  test('Render peaks panel with invalid store list', () => {
    const renderer = (
      <AppWrapper store={failedStore}>
        <ThemeProvider theme={theme}>
          <Peaks expand={false} onExapnd={() => {}} />
        </ThemeProvider>
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    expect(queryByTestId('PeaksPanelInfo')).not.toBeInTheDocument();
  });
});
