import React from 'react';
import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-redux';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import HPLCViewer from '../../../components/hplc_viewer';
import { LIST_LAYOUT } from '../../../constants/list_layout';
import type { AnyRecord } from '../../../types/index';

vi.mock('../../../components/cmd_bar/index', () => ({
  default: function MockCmdBar({
    editorOnly,
    hideThreshold,
  }: {
    editorOnly?: boolean;
    hideThreshold?: boolean;
  }) {
    return (
      <div data-testid="cmd-bar">
        {editorOnly ? 'editorOnly' : 'editable'}
        -
        {hideThreshold ? 'hideThreshold' : 'showThreshold'}
      </div>
    );
  },
}));

vi.mock('../../../components/d3_line_rect/index', () => ({
  default: function MockD3LineRect({
    ticEntities,
    uvvisEntities,
    mzEntities,
  }: {
    ticEntities?: AnyRecord[];
    uvvisEntities?: AnyRecord[];
    mzEntities?: AnyRecord[];
  }) {
    return (
      <div data-testid="viewer-line-rect">
        tic:
        {ticEntities?.length || 0}
        -uvvis:
        {uvvisEntities?.length || 0}
        -mz:
        {mzEntities?.length || 0}
      </div>
    );
  },
}));

vi.mock('../../../components/panel/index', () => ({
  default: function MockPanel({ integration }: { integration?: AnyRecord }) {
    return (
      <div data-testid="panel-viewer">
        {integration ? 'hasIntegration' : 'noIntegration'}
      </div>
    );
  },
}));

const mockStore = configureStore<AnyRecord, any>([]);
const theme = createTheme();

const renderWithStore = (state: AnyRecord, extraProps: AnyRecord = {}) => {
  const store = mockStore(state);
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <HPLCViewer
          operations={[]}
          entityFileNames={[]}
          userManualLink={{}}
          molSvg=""
          theoryMass=""
          descriptions={[]}
          canChangeDescription={false}
          onDescriptionChanged={() => {}}
          editorOnly
          {...extraProps}
        />
      </ThemeProvider>
    </Provider>,
  );
};

describe('<HPLCViewer />', () => {
  it('renders empty view when there are no entities', () => {
    renderWithStore({
      curve: { listCurves: [], curveIdx: 0 },
      layout: LIST_LAYOUT.LC_MS,
      integration: { present: { integrations: [] } },
      hplcMs: {},
    });

    expect(screen.queryByTestId('cmd-bar')).not.toBeInTheDocument();
    expect(screen.queryByTestId('viewer-line-rect')).not.toBeInTheDocument();
    expect(screen.queryByTestId('panel-viewer')).not.toBeInTheDocument();
  });

  it('renders LCMS blocks with split entities and selected integration', () => {
    const entities = [
      {
        csCategory: ['tic', 'positive'],
        feature: { xUnit: 'min', yUnit: 'intensity' },
        topic: { x: [1, 2], y: [10, 20] },
      },
      {
        csCategory: ['uvvis'],
        feature: { xUnit: 'nm', yUnit: 'AU' },
        topic: { x: [210], y: [0.4] },
      },
      {
        csCategory: ['mz', 'negative'],
        feature: { xUnit: 'm/z', yUnit: 'counts' },
        topic: { x: [100], y: [5] },
      },
    ];

    renderWithStore({
      curve: { listCurves: entities, curveIdx: 1 },
      layout: LIST_LAYOUT.LC_MS,
      integration: { present: { integrations: [null, { id: 'int-2' }, null] } },
      hplcMs: { tic: { polarity: 'positive' } },
    });

    expect(screen.getByTestId('cmd-bar')).toHaveTextContent('editorOnly-hideThreshold');
    expect(screen.getByTestId('viewer-line-rect')).toHaveTextContent('tic:1-uvvis:1-mz:1');
    expect(screen.getByTestId('panel-viewer')).toHaveTextContent('hasIntegration');
  });
});
