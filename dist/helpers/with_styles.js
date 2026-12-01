"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _react2 = require("@emotion/react");
var _styles = require("@mui/material/styles");
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/jsx-props-no-spreading, react/prop-types,
react/function-component-definition */

const withStyles = stylesOrCreator => Component => {
  const WithEmotionStyles = /*#__PURE__*/_react.default.forwardRef((props, ref) => {
    const theme = (0, _styles.useTheme)();
    const refProps = ref ? {
      ref
    } : {};
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_react2.ClassNames, {
      children: ({
        css
      }) => {
        const styleMap = typeof stylesOrCreator === 'function' ? stylesOrCreator(theme) : stylesOrCreator;
        const computedClasses = {};
        Object.keys(styleMap || {}).forEach(key => {
          computedClasses[key] = css(styleMap[key]);
        });
        const propClasses = props.classes;
        const classes = propClasses ? {
          ...computedClasses,
          ...propClasses
        } : computedClasses;
        const mergedProps = {
          ...refProps,
          ...props,
          classes
        };
        return /*#__PURE__*/(0, _jsxRuntime.jsx)(Component, {
          ...mergedProps
        });
      }
    });
  });
  WithEmotionStyles.displayName = `WithStyles(${Component.displayName || Component.name || 'Component'})`;
  return WithEmotionStyles;
};
var _default = exports.default = withStyles;