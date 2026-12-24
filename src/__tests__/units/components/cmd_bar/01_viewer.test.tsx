import React from 'react';
import { vi } from 'vitest';
import configureStore, { MockStoreEnhanced } from 'redux-mock-store';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import Viewer from '../../../../components/cmd_bar/01_viewer';
import { LIST_UI_VIEWER_TYPE } from '../../../../constants/list_ui';
import { LIST_LAYOUT } from '../../../../constants/list_layout';
import type { AnyRecord } from '../../../../types/index';

type MockAppStore = MockStoreEnhanced<AnyRecord, any>;

const mockStore = configureStore<AnyRecord, any>([]);
const store = mockStore({
  ui: LIST_UI_VIEWER_TYPE.SPECTRUM,
  layout: LIST_LAYOUT.H1,
});

const dispatchMock = () => Promise.resolve({});
store.dispatch = vi.fn(dispatchMock);

describe('<Viewer />', () => {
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

  it('Render Viewer', async () => {
    const renderer = (
      <AppWrapper store={store}>
        <Viewer editorOnly={false} />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Viewer');
    expect(renderResult).toBeInTheDocument();
    expect(renderResult?.childElementCount).toEqual(2);
  });

  it('Render Viewer in editor only mode', () => {
    const renderer = (
      <AppWrapper store={store}>
        <Viewer editorOnly />
      </AppWrapper>
    );
    const { queryByTestId } = render(renderer);
    const renderResult = queryByTestId('Viewer');
    expect(renderResult).toBeInTheDocument();
    expect(renderResult?.childElementCount).toEqual(1);
  });
});
