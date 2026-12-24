import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import { createTheme, StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';

import withStyles from '../../../helpers/with_styles';
import MultiplicityPanel from '../../../components/panel/multiplicity';
import { LIST_LAYOUT } from '../../../constants/list_layout';
import type { AnyRecord, WithStylesProps } from '../../../types/index';

const mockStore = configureStore<AnyRecord, any>([]);

const getEmotionCssRules = (key: string): string[] => (
  Array.from(document.head.querySelectorAll(`style[data-emotion="${key}"]`))
    .flatMap((el) => {
      const styleEl = el as HTMLStyleElement;
      if (styleEl.sheet?.cssRules) {
        return Array.from(styleEl.sheet.cssRules).map((r) => r.cssText);
      }
      return [styleEl.textContent || ''];
    })
);

describe('withStyles Emotion adapter', () => {
  it('appends editor styles after host <style> even under StyledEngineProvider injectFirst', () => {
    const hostStyle = document.createElement('style');
    hostStyle.setAttribute('data-testid', 'host-eln');
    hostStyle.textContent = '.txt-sv-panel-txt { font-size: 14px !important; }';
    document.head.appendChild(hostStyle);

    try {
      interface BoxProps extends WithStylesProps {
        classes: Record<string, string>;
      }
      const Box = ({ classes }: BoxProps) => (
        <Button className={classes.panelText}>Check Order</Button>
      );
      const StyledBox = withStyles(() => ({
        panelText: { fontSize: '11px !important' },
      }))(Box);

      render(
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={createTheme()}>
            <StyledBox />
          </ThemeProvider>
        </StyledEngineProvider>,
      );

      const headNodes = Array.from(document.head.children);
      const hostIdx = headNodes.indexOf(hostStyle);
      const muiStyle = headNodes.find((el) => el.getAttribute('data-emotion') === 'css');
      const rseStyle = headNodes.find((el) => el.getAttribute('data-emotion') === 'rse');

      expect(hostIdx).toBeGreaterThan(-1);
      expect(muiStyle).toBeDefined();
      expect(rseStyle).toBeDefined();
      expect(headNodes.indexOf(muiStyle!)).toBeLessThan(hostIdx);
      expect(headNodes.indexOf(rseStyle!)).toBeGreaterThan(hostIdx);
    } finally {
      hostStyle.remove();
    }
  });

  it('concatenates parent classes with computed classes instead of overwriting', () => {
    interface SampleProps extends WithStylesProps {
      classes: Record<string, string>;
    }
    const Sample = ({ classes }: SampleProps) => (
      <div data-testid="merged" className={`${classes.root} | ${classes.extra}`} />
    );
    const StyledSample = withStyles({
      root: { color: 'red' },
    })(Sample);

    render(
      <StyledSample classes={{ root: 'parent-root', extra: 'parent-extra' }} />,
    );

    const el = screen.getByTestId('merged');
    const [rootClasses, extraClass] = el.className.split(' | ');
    expect(rootClasses).toContain('rse-');
    expect(rootClasses).toContain('parent-root');
    expect(extraClass).toBe('parent-extra');
  });

  it('memoizes computed styles per theme across re-renders', () => {
    const calls: string[] = [];
    interface ThemeBoxProps extends WithStylesProps {
      classes: Record<string, string>;
      label: string;
    }
    const ThemeBox = ({ classes, label }: ThemeBoxProps) => (
      <span className={classes.root}>{label}</span>
    );
    const StyledThemeBox = withStyles((theme) => {
      calls.push(theme.palette.primary.main);
      return { root: { color: theme.palette.primary.main } };
    })(ThemeBox);

    const themeA = createTheme({ palette: { primary: { main: '#112233' } } });
    const themeB = createTheme({ palette: { primary: { main: '#445566' } } });

    const { rerender } = render(
      <ThemeProvider theme={themeA}>
        <StyledThemeBox label="first" />
      </ThemeProvider>,
    );
    expect(calls).toEqual(['#112233']);

    rerender(
      <ThemeProvider theme={themeA}>
        <StyledThemeBox label="second" />
      </ThemeProvider>,
    );
    expect(calls).toEqual(['#112233']);

    rerender(
      <ThemeProvider theme={themeB}>
        <StyledThemeBox label="third" />
      </ThemeProvider>,
    );
    expect(calls).toEqual(['#112233', '#445566']);
  });
});

describe('MultiplicityPanel checkbox styling', () => {
  it('uses .Mui-checked selector instead of JSS &$checked', () => {
    const store = mockStore({
      layout: LIST_LAYOUT.H1,
      curve: { curveIdx: 0 },
      decimal: { value: 2 },
      integration: { present: {} },
      multiplicity: {
        present: {
          selectedIdx: 0,
          multiplicities: [
            {
              shift: 0,
              smExtext: { xL: 1, xU: 2 },
              edited: false,
              stack: [
                {
                  xExtent: { xL: 1, xU: 2 },
                  peaks: [{ x: 1.5, y: 100 }],
                  mpyType: 's',
                  js: [],
                },
              ],
            },
          ],
        },
      },
    });

    const { container } = render(
      <Provider store={store}>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={createTheme()}>
            <MultiplicityPanel expand onExapnd={() => {}} />
          </ThemeProvider>
        </StyledEngineProvider>
      </Provider>,
    );

    const checkedRoot = container.querySelector('.MuiCheckbox-root.Mui-checked');
    expect(checkedRoot).toBeInTheDocument();

    const rseRules = getEmotionCssRules('rse').join('\n');
    expect(rseRules).toContain('.Mui-checked');
    expect(rseRules).not.toContain('$checked');
  });
});
