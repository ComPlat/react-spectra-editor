/* eslint-disable react/jsx-props-no-spreading, react/prop-types,
react/function-component-definition */
import React from 'react';
import { ClassNames } from '@emotion/react';
import { useTheme } from '@mui/material/styles';
import type { StylesOrCreator, WithStylesProps } from '../types/index';

const withStyles = (stylesOrCreator: StylesOrCreator) => <P extends WithStylesProps>(
  Component: React.ComponentType<P>,
) => {
  type OwnProps = Omit<P, 'classes'> & WithStylesProps;
  const WithEmotionStyles = React.forwardRef<unknown, OwnProps>((props, ref) => {
    const theme = useTheme();
    const refProps = ref ? { ref } : {};
    return (
      <ClassNames>
        {({ css }) => {
          const styleMap = typeof stylesOrCreator === 'function'
            ? stylesOrCreator(theme)
            : stylesOrCreator;
          const computedClasses: Record<string, string> = {};
          Object.keys(styleMap || {}).forEach((key) => {
            computedClasses[key] = css(styleMap[key]);
          });
          const propClasses = (props as WithStylesProps).classes;
          const classes = propClasses
            ? { ...computedClasses, ...propClasses }
            : computedClasses;
          const mergedProps = { ...refProps, ...props, classes } as unknown as P;
          return <Component {...mergedProps} />;
        }}
      </ClassNames>
    );
  });
  WithEmotionStyles.displayName = `WithStyles(${Component.displayName || Component.name || 'Component'})`;
  return WithEmotionStyles;
};

export default withStyles;
