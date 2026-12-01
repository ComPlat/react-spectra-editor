import { vi } from 'vitest';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-redux';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Peak from '../../../../components/cmd_bar/03_peak';
import { LIST_UI_SWEEP_TYPE } from '../../../../constants/list_ui';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import { extractAutoPeaks } from '../../../../helpers/extractPeaksEdit';

vi.mock('../../../../helpers/extractPeaksEdit', () => ({
  extractAutoPeaks: vi.fn(() => []),
}));

const mockStore = configureStore([]);
const store = mockStore({
  ui: { sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN },
  layout: LIST_LAYOUT.IR,
  curve: { curveIdx: 0 },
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
  threshold: {
    selectedIdx: 0,
    list: [
      {
        isEdit: true,
        value: false,
        upper: false,
        lower: false,
      },
    ],
  },
  shift: { shifts: [] },
  cyclicvolta: {},
});
const nmrStore = mockStore({
  ui: { sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN },
  layout: LIST_LAYOUT.H1,
  curve: { curveIdx: 0 },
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
  threshold: {
    selectedIdx: 0,
    list: [
      {
        isEdit: true,
        value: false,
        upper: false,
        lower: false,
      },
    ],
  },
  shift: { shifts: [] },
  cyclicvolta: {},
});

const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);
nmrStore.dispatch = vi.fn(dispatchMock);

describe('<Peak />', () => {
  let AppWrapper;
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

  it('render when has Set reference button', async () => {
    const renderer = (
      <AppWrapper store={nmrStore}>
        <Peak feature={{}} />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Peak');
    expect(renderResult).toBeInTheDocument();
    expect(renderResult.childElementCount).toEqual(4);
  });

  it('render when does not hav Set reference button', async () => {
    const renderer = (
      <AppWrapper store={store}>
        <Peak feature={{}} />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Peak');
    expect(renderResult).toBeInTheDocument();
    expect(renderResult.childElementCount).toEqual(3);
  });

  it('Clear All Peaks uses the selected curve\'s shift offset, not curve 0\'s', () => {
    extractAutoPeaks.mockClear();
    const curveIdx = 2;
    const nonZeroCurveStore = mockStore({
      ui: { sweepType: LIST_UI_SWEEP_TYPE.ZOOMIN },
      layout: LIST_LAYOUT.H1,
      curve: { curveIdx },
      editPeak: {
        present: {
          selectedIdx: 0,
          peaks: [{ prevOffset: 0, pos: [], neg: [] }],
        },
      },
      threshold: {
        selectedIdx: 0,
        list: [
          {
            isEdit: true, value: false, upper: false, lower: false,
          },
          {
            isEdit: true, value: false, upper: false, lower: false,
          },
          {
            isEdit: true, value: false, upper: false, lower: false,
          },
        ],
      },
      shift: { shifts: [] },
      cyclicvolta: {},
    });
    nonZeroCurveStore.dispatch = vi.fn(dispatchMock);

    const { container } = render(
      <AppWrapper store={nonZeroCurveStore}>
        <Peak feature={{}} />
      </AppWrapper>,
    );

    fireEvent.click(container.querySelector('.btn-sv-bar-one'));
    fireEvent.click(container.querySelector('.btn-sv-bar-yes'));

    expect(extractAutoPeaks).toHaveBeenCalledTimes(1);
    expect(extractAutoPeaks.mock.calls[0][4]).toEqual(curveIdx);
  });
});
