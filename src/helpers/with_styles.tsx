/* eslint-disable react/jsx-props-no-spreading, react/prop-types,
react/function-component-definition */
import React from 'react';
import createCache from '@emotion/cache';
import type { EmotionCache } from '@emotion/cache';
import {
  CacheProvider,
  ClassNames,
  __unsafe_useEmotionCache,
} from '@emotion/react';
import { useTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import type { StylesMap, StylesOrCreator, WithStylesProps } from '../types/index';

const EMPTY_THEME: Record<string, never> = {};

let rseCache: EmotionCache | null = null;
const getRseCache = (): EmotionCache | null => {
  if (typeof document === 'undefined') return null;
  if (!rseCache) {
    // Non-prepended cache keeps editor rules after MUI and host stylesheets,
    // matching @mui/styles (JSS) cascade order.
    rseCache = createCache({ key: 'rse', prepend: false });
  }
  return rseCache;
};

const areClassesInserted = (
  cache: EmotionCache,
  classes: Record<string, string>,
): boolean => {
  const prefix = `${cache.key}-`;
  return Object.values(classes).every((cls) => (
    cls.startsWith(prefix) && cache.inserted[cls.slice(prefix.length)] !== undefined
  ));
};

const mergeClasses = (
  base: Record<string, string>,
  overrides?: Record<string, string>,
): Record<string, string> => {
  if (!overrides) return base;
  const merged: Record<string, string> = { ...base };
  Object.keys(overrides).forEach((key) => {
    const val = overrides[key];
    if (!val) return;
    merged[key] = merged[key] ? `${merged[key]} ${val}` : val;
  });
  return merged;
};

const isShallowEqualTheme = (
  a: object | null,
  b: object,
): boolean => {
  if (!a) return false;
  if (a === b) return true;
  const aRec = a as Record<string, unknown>;
  const bRec = b as Record<string, unknown>;
  const keysA = Object.keys(aRec);
  const keysB = Object.keys(bRec);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(bRec, k) && aRec[k] === bRec[k]);
};

const withStyles = (stylesOrCreator: StylesOrCreator) => {
  const staticStyleMap = typeof stylesOrCreator === 'function' ? null : stylesOrCreator;
  const themeCache = new WeakMap<object, Record<string, string>>();
  let lastTheme: object | null = null;
  let lastClasses: Record<string, string> | null = null;
  let staticClasses: Record<string, string> | null = null;

  return <P extends WithStylesProps>(Component: React.ComponentType<P>) => {
    type OwnProps = Omit<P, 'classes'> & WithStylesProps;
    const WithEmotionStyles = React.forwardRef<unknown, OwnProps>((props, ref) => {
      const theme = useTheme();
      const outerCache = __unsafe_useEmotionCache();
      const activeCache = getRseCache();
      const refProps = ref ? { ref } : {};
      const cacheKeyTheme = (theme && typeof theme === 'object' ? theme : EMPTY_THEME) as object;

      const renderWithCss = (css: (...args: any[]) => string) => {
        let computedClasses = staticStyleMap ? staticClasses : themeCache.get(cacheKeyTheme);
        if (!computedClasses && !staticStyleMap && lastClasses && isShallowEqualTheme(lastTheme, cacheKeyTheme)) {
          computedClasses = lastClasses;
          themeCache.set(cacheKeyTheme, lastClasses);
        }

        if (!computedClasses || (activeCache && !areClassesInserted(activeCache, computedClasses))) {
          const styleMap = staticStyleMap || (stylesOrCreator as (t: Theme) => StylesMap)(theme);
          const nextClasses: Record<string, string> = {};
          Object.keys(styleMap || {}).forEach((key) => {
            nextClasses[key] = css(styleMap[key]);
          });
          computedClasses = nextClasses;
          if (staticStyleMap) {
            staticClasses = nextClasses;
          } else {
            themeCache.set(cacheKeyTheme, nextClasses);
            lastTheme = cacheKeyTheme;
            lastClasses = nextClasses;
          }
        }

        const classes = mergeClasses(computedClasses, (props as WithStylesProps).classes);
        const mergedProps = { ...refProps, ...props, classes } as unknown as P;
        const element = <Component {...mergedProps} />;
        return outerCache ? <CacheProvider value={outerCache}>{element}</CacheProvider> : element;
      };

      const content = <ClassNames>{({ css }) => renderWithCss(css)}</ClassNames>;
      return activeCache ? <CacheProvider value={activeCache}>{content}</CacheProvider> : content;
    });
    WithEmotionStyles.displayName = `WithStyles(${Component.displayName || Component.name || 'Component'})`;
    return WithEmotionStyles;
  };
};

export default withStyles;
