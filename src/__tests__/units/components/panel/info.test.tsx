import React from 'react';
import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import InfoPanel from '../../../../components/panel/info';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const store = mockStore({
  curve: {
    listCurves: [{ feature: {} }],
    curveIdx: 0,
  },
  layout: LIST_LAYOUT.H1,
  shift: {
    shifts: [],
  },
  simulation: {
    nmrSimPeaks: [],
  },
  detector: {
    curves: [
      {
        curveIdx: 0,
        selectedDetector: { name: 'Refractive index', label: 'RI' },
      },
    ],
  },
  meta: {
    dscMetaData: {},
  },
  hplcMs: {
    uvvis: { spectraList: [], listWaveLength: [] },
  },
});
const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);

const theme = createTheme({
  typography: {
    useNextVariants: true,
  },
} as AnyRecord);

const feature = {};
const baseProps = {
  feature,
  integration: {},
  editorOnly: false,
  molSvg: '',
  descriptions: '',
  canChangeDescription: false,
};

describe('<InfoPanel />', () => {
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

  test('Render info panel', () => {
    const renderer = (
      <AppWrapper store={store}>
        <ThemeProvider theme={theme}>
          <InfoPanel expand={false} onExpand={() => {}} {...baseProps} />
        </ThemeProvider>
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    expect(queryByTestId('PanelInfo')).toBeInTheDocument();
  });

  test('Render M+ exact mass for MS layout', () => {
    const msStore = mockStore({
      curve: {
        listCurves: [{ feature: {} }],
        curveIdx: 0,
      },
      layout: LIST_LAYOUT.MS,
      shift: {
        shifts: [],
      },
      simulation: [],
      detector: {
        curves: [
          {
            curveIdx: 0,
            selectedDetector: { name: 'Refractive index', label: 'RI' },
          },
        ],
      },
      meta: {},
    });

    const renderer = (
      <AppWrapper store={msStore}>
        <ThemeProvider theme={theme}>
          <InfoPanel
            expand
            onExpand={() => {}}
            feature={feature}
            exactMass="121.0653"
          />
        </ThemeProvider>
      </AppWrapper>
    );

    render(renderer);

    expect(screen.getByText('121.064751 g/mol')).toBeInTheDocument();
  });

  test('Shows the simulated signals sorted, to two decimals', () => {
    const simStore = mockStore({
      ...store.getState(),
      simulation: { nmrSimPeaks: [7.264, 1.23, 7.261] },
    });
    render(
      <AppWrapper store={simStore}>
        <ThemeProvider theme={theme}>
          <InfoPanel expand onExpand={() => {}} {...baseProps} />
        </ThemeProvider>
      </AppWrapper>,
    );
    expect(screen.getByText('1.23, 7.26, 7.26')).toBeInTheDocument();
  });

  // LC/MS keeps its UV/VIS integrations per wavelength in the hplcMs store.
  test('Shows the AUC of each LC/MS wavelength', () => {
    const lcmsStore = mockStore({
      ...store.getState(),
      layout: LIST_LAYOUT.LC_MS,
      hplcMs: {
        uvvis: {
          listWaveLength: [254, 280],
          spectraList: [
            { integrations: [{ absoluteArea: 3 }, { absoluteArea: 1 }] },
            { integrations: [] },
          ],
        },
      },
    });
    render(
      <AppWrapper store={lcmsStore}>
        <ThemeProvider theme={theme}>
          <InfoPanel expand onExpand={() => {}} {...baseProps} />
        </ThemeProvider>
      </AppWrapper>,
    );
    expect(screen.getByText('[254 nm]: 3.00 (75.00%), 1.00 (25.00%)')).toBeInTheDocument();
    expect(screen.queryByText(/280 nm/)).not.toBeInTheDocument();
  });

  test('renders fallback "-" instead of "NaN MHz" when observeFrequency is missing, and renders MHz when finite', () => {
    const { rerender } = render(
      <AppWrapper store={store}>
        <ThemeProvider theme={theme}>
          <InfoPanel expand onExpand={() => {}} {...baseProps} feature={{}} />
        </ThemeProvider>
      </AppWrapper>,
    );
    expect(screen.queryByText(/NaN MHz/)).not.toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();

    rerender(
      <AppWrapper store={store}>
        <ThemeProvider theme={theme}>
          <InfoPanel
            expand
            onExpand={() => {}}
            {...baseProps}
            feature={{ observeFrequency: 400.13 }}
          />
        </ThemeProvider>
      </AppWrapper>,
    );
    expect(screen.getByText('400 MHz')).toBeInTheDocument();
  });
});
