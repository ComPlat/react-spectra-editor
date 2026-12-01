"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _reactRedux = require("react-redux");
var _redux = require("redux");
var _reactDropzone = _interopRequireDefault(require("react-dropzone"));
var _classnames = _interopRequireDefault(require("classnames"));
var _Tooltip = _interopRequireDefault(require("@mui/material/Tooltip"));
var _with_styles = _interopRequireDefault(require("../../helpers/with_styles"));
var _action_mol = require("../actions/action_mol");
var _styles = require("./styles");
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/jsx-props-no-spreading */

const styles = () => ({
  baseDD: _styles.dropBox,
  hint: _styles.hint
});
const tpHint = classes => /*#__PURE__*/(0, _jsxRuntime.jsxs)("ul", {
  className: (0, _classnames.default)(classes.hint, 'txt-sv-tp'),
  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
    children: "*.mol"
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
    children: "up to 200 MB"
  })]
});
const msgDefault = 'Add Molfile';
const showByMolfile = molSt => {
  const {
    src,
    mass
  } = molSt;
  if (src) {
    const txtMass = parseFloat(mass).toFixed(2);
    return `${src.name} (${txtMass} g/mol)`;
  }
  return msgDefault;
};
const content = (classes, desc) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Tooltip.default, {
  title: tpHint(classes),
  placement: "bottom",
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
    children: desc
  })
});
function InputMol({
  classes,
  molSt,
  addMolInitAct
}) {
  const onDrop = mols => addMolInitAct({
    mol: mols[0]
  });
  const desc = showByMolfile(molSt, classes);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactDropzone.default, {
    className: "dropbox",
    onDrop: onDrop,
    children: ({
      getRootProps,
      getInputProps
    }) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      ...getRootProps(),
      className: (0, _classnames.default)(classes.baseDD),
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
        ...getInputProps()
      }), content(classes, desc)]
    })
  });
}
const mapStateToProps = (state, props) => (
// eslint-disable-line
{
  molSt: state.mol
});
const mapDispatchToProps = dispatch => (0, _redux.bindActionCreators)({
  addMolInitAct: _action_mol.addMolInit
}, dispatch);
InputMol.propTypes = {
  classes: _propTypes.default.object.isRequired,
  molSt: _propTypes.default.object.isRequired,
  addMolInitAct: _propTypes.default.func.isRequired
};
var _default = exports.default = (0, _reactRedux.connect)(mapStateToProps, mapDispatchToProps)((0, _with_styles.default)(styles)(InputMol));