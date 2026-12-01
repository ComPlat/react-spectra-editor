/* eslint-disable react/jsx-props-no-spreading, react/prop-types,
react/function-component-definition */
import React from 'react';
import { ClassNames } from '@emotion/react';
import { useTheme } from '@mui/material/styles';

const withStyles = (stylesOrCreator) => (Component) => {
  const WithEmotionStyles = React.forwardRef((props, ref) => {
    const theme = useTheme();
    const refProps = ref ? { ref } : {};
    return (
      <ClassNames>
        {({ css }) => {
          const styleMap = typeof stylesOrCreator === 'function'
            ? stylesOrCreator(theme)
            : stylesOrCreator;
          const computedClasses = {};
          Object.keys(styleMap || {}).forEach((key) => {
            computedClasses[key] = css(styleMap[key]);
          });
          const classes = props.classes
            ? { ...computedClasses, ...props.classes }
            : computedClasses;
          return <Component {...refProps} {...props} classes={classes} />;
        }}
      </ClassNames>
    );
  });
  WithEmotionStyles.displayName = `WithStyles(${Component.displayName || Component.name || 'Component'})`;
  return WithEmotionStyles;
};

export default withStyles;
