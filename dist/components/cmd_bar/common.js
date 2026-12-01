"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.focusStyle = exports.commonStyle = exports.TOOLBAR_GROUP_GAP = exports.MuButton = void 0;
var _react = _interopRequireDefault(require("react"));
var _styles = require("@mui/material/styles");
var _Button = _interopRequireDefault(require("@mui/material/Button"));
/* eslint-disable no-unused-vars, max-len, indent, react/function-component-definition, react/self-closing-comp, react/prop-types, react/jsx-props-no-spreading */

const MuButton = exports.MuButton = (0, _styles.styled)(_Button.default)({
  border: '1px solid #ccc',
  borderRadius: 4,
  fontFamily: 'Helvetica',
  fontSize: 20,
  height: 30,
  lineHeight: '20px',
  minWidth: 30,
  padding: 0,
  width: 30,
  color: 'black'
});
MuButton.displayName = 'MuButton';
const commonStyle = exports.commonStyle = {
  card: {
    margin: '0 0 5px 0',
    // The outlined selects below (Submit, Write Peaks, Write Intensity, Decimal) are
    // compressed to `selectInput.height = 30`, well under MUI's outlined geometry, so
    // their shrunk InputLabel floats to about -9px - outside this box. Without the
    // padding it only rendered because nothing above clipped; a host that bounds the
    // editor with `overflow: hidden` truncates the labels. Reserve the room here so it
    // holds for any host.
    paddingTop: 10,
    border: '1px solid white',
    borderRadius: 4
  },
  group: {
    display: 'inline-block',
    margin: '0px 0px 0px 10px',
    verticalAlign: 'middle'
  },
  // Submit's group: the auto left margin takes the free space of its flex line, so it
  // sits at the far right however the toolbar wraps.
  groupRightMost: {
    display: 'inline-block',
    margin: '0px 0px 0px auto',
    verticalAlign: 'middle'
  },
  groupRight: {
    display: 'inline-block',
    margin: '0px 0px 0px 10px',
    verticalAlign: 'middle'
  },
  btnHt: {
    backgroundColor: '#2196f3',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#51c6f3'
    }
  },
  iconWp: {
    border: '1px dashed',
    borderRadius: '4px'
  },
  icon: {
    fontSize: 20
  },
  iconMdi: {
    fontSize: 20
  },
  txt: {
    fontFamily: 'Helvetica',
    fontSize: 12,
    fontStyle: 'italic',
    fontWeight: 'bold'
  },
  txtLabel: {
    fontFamily: 'Helvetica',
    fontSize: 12
  },
  txtInput: {
    fontFamily: 'Helvetica',
    fontSize: 12,
    height: 30
  },
  txtOpt: {
    fontFamily: 'Helvetica',
    fontSize: 12
  },
  selectLabel: {
    fontFamily: 'Helvetica',
    fontSize: 12
  },
  selectInput: {
    height: 30
  },
  txtLabelBottomInput: {
    fontFamily: 'Helvetica',
    backgroundColor: 'white',
    fontSize: 12,
    margin: '22% 0 0 7px',
    padding: '0 10px 0 10px',
    transform: 'scale(0.75)'
  },
  txtLabelTopInput: {
    fontFamily: 'Helvetica',
    backgroundColor: 'white',
    fontSize: 12,
    margin: '-8% 0 0 7px',
    padding: '0 10px 0 10px',
    transform: 'scale(0.75)'
  }
};
const focusStyle = (criteria, cls) => criteria ? [cls.btnHt] : [];

// Gap between the buttons of a collapsible toolbar group. collapsible_toolbar_group.js has
// imported this since 422f0ab, but it was never defined, so the style got `gap: undefined`
// and the groups rendered with no gap. 0 keeps that rendering; choose a real gap separately.
exports.focusStyle = focusStyle;
const TOOLBAR_GROUP_GAP = exports.TOOLBAR_GROUP_GAP = 0;

// eslint-disable-line