"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.COLLAPSE_THRESHOLD = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _classnames = _interopRequireDefault(require("classnames"));
var _ChevronRight = _interopRequireDefault(require("@mui/icons-material/ChevronRight"));
var _Tooltip = _interopRequireDefault(require("@mui/material/Tooltip"));
var _with_styles = _interopRequireDefault(require("../../helpers/with_styles"));
var _common = require("./common");
var _jsxRuntime = require("react/jsx-runtime");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
/* eslint-disable react/function-component-definition, react/require-default-props,
react/jsx-props-no-spreading */

const COLLAPSE_THRESHOLD = exports.COLLAPSE_THRESHOLD = 4;
const styles = () => ({
  groupItemsShell: {
    display: 'inline-flex',
    overflow: 'hidden',
    transition: 'max-width 260ms ease, opacity 200ms ease'
  },
  groupItemsCollapsed: {
    maxWidth: 0,
    opacity: 0
  },
  groupItemsExpanded: {
    maxWidth: 720,
    opacity: 1
  },
  groupItemsTrack: {
    alignItems: 'flex-end',
    display: 'inline-flex',
    flexWrap: 'nowrap',
    gap: _common.TOOLBAR_GROUP_GAP,
    whiteSpace: 'nowrap'
  },
  groupChevron: {
    fontSize: 20,
    transition: 'transform 220ms ease'
  },
  groupChevronExpanded: {
    transform: 'rotate(90deg)'
  }
});
const countItems = children => _react.default.Children.toArray(children).length;
const CollapsibleToolbarGroup = ({
  classes,
  className,
  children,
  collapseThreshold,
  ...rest
}) => {
  const itemCount = countItems(children);
  const isCollapsible = itemCount > collapseThreshold;
  const [expanded, setExpanded] = (0, _react.useState)(false);
  if (!isCollapsible) {
    return /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: className,
      ...rest,
      children: children
    });
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
    className: className,
    ...rest,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_Tooltip.default, {
      title: expanded ? 'Collapse' : 'Expand',
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_common.MuButton, {
          className: "btn-sv-bar-group-toggle",
          onClick: () => setExpanded(prev => !prev),
          "aria-expanded": expanded,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_ChevronRight.default, {
            className: (0, _classnames.default)(classes.groupChevron, expanded && classes.groupChevronExpanded)
          })
        })
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
      className: (0, _classnames.default)(classes.groupItemsShell, expanded ? classes.groupItemsExpanded : classes.groupItemsCollapsed),
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        className: classes.groupItemsTrack,
        children: children
      })
    })]
  });
};
CollapsibleToolbarGroup.propTypes = {
  classes: _propTypes.default.object.isRequired,
  className: _propTypes.default.string,
  children: _propTypes.default.node,
  collapseThreshold: _propTypes.default.number
};
CollapsibleToolbarGroup.defaultProps = {
  collapseThreshold: COLLAPSE_THRESHOLD
};
var _default = exports.default = (0, _with_styles.default)(styles)(CollapsibleToolbarGroup);