import { vi } from 'vitest';
import {
  render, screen, fireEvent,
} from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import SectionLoading from '../../../components/forecast/section_loading';
import Notice from '../../../standalone/components/notice';
import TriBtn from '../../../components/cmd_bar/tri_btn';
import { LIST_LAYOUT } from '../../../constants/list_layout';
import type { AnyRecord } from '../../../types/index';

const mockStore = configureStore<AnyRecord, any>([]);
const theme = createTheme();

describe('UI component bug regressions', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('SectionLoading clears its 5s timeout on unmount', () => {
    vi.useFakeTimers();
    const setSpy = vi.spyOn(globalThis, 'setTimeout');
    const clearSpy = vi.spyOn(globalThis, 'clearTimeout');
    const { unmount } = render(<SectionLoading />);
    const fiveSecCalls = setSpy.mock.calls.filter(([, delay]) => delay === 5000);
    expect(fiveSecCalls).toHaveLength(1);
    const fiveSecCallIdx = setSpy.mock.calls.findIndex(([, delay]) => delay === 5000);
    const timerHandle = setSpy.mock.results[fiveSecCallIdx]?.value;
    unmount();
    expect(clearSpy).toHaveBeenCalledWith(timerHandle);
  });

  it('Notice renders with MUI v5 theme spacing and no undefined class on close button', () => {
    const store = mockStore({
      notice: { status: 'info', message: 'Spectrum loaded' },
    });
    store.dispatch = vi.fn();
    render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <Notice />
        </ThemeProvider>
      </Provider>,
    );
    expect(screen.getByText('Spectrum loaded')).toBeInTheDocument();
    const closeBtn = screen.getByRole('button', { name: 'Close' });
    expect(closeBtn.className).not.toContain('undefined');
    const rseCss = Array.from(document.head.querySelectorAll('style[data-emotion="rse"]'))
      .flatMap((el) => {
        const styleEl = el as HTMLStyleElement;
        return styleEl.sheet?.cssRules
          ? Array.from(styleEl.sheet.cssRules).map((r) => r.cssText)
          : [styleEl.textContent || ''];
      })
      .join('\n');
    expect(rseCss).toContain('margin: 8px');
    expect(rseCss).toContain('margin-right: 8px');
    fireEvent.click(closeBtn);
    expect(store.dispatch).toHaveBeenCalled();
  });

  it('TriBtn stage two does not render a disabled attribute on span', () => {
    const store = mockStore({ layout: LIST_LAYOUT.IR });
    const onConfirm = vi.fn();
    const { container } = render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <TriBtn
            content={{ tp: 'Clear integrations' }}
            cb={onConfirm}
            isClearAllDisabled={false}
          >
            <span>Clear</span>
          </TriBtn>
        </ThemeProvider>
      </Provider>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Delete ALL?')).toBeInTheDocument();
    const spans = container.querySelectorAll('span');
    spans.forEach((span) => {
      expect(span.hasAttribute('disabled')).toBe(false);
    });
  });
});
