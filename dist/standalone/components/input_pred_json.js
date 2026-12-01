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
var _action_predict = require("../actions/action_predict");
var _util_predict = require("../utils/util_predict");
var _styles = require("./styles");
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/jsx-props-no-spreading */

const styles = () => ({
  baseDD: {
    ..._styles.dropBox,
    ..._styles.dropBoxMuted
  },
  hint: _styles.hint
});
const tpHint = classes => /*#__PURE__*/(0, _jsxRuntime.jsxs)("ul", {
  className: (0, _classnames.default)(classes.hint, 'txt-sv-tp'),
  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
    children: "optional"
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
    children: "a prediction *.json saved by ChemSpectra"
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
    children: "up to 200 MB"
  })]
});
const msgDefault = '(Optional) Add Prediction';
const msgExist = 'Predicted';
const content = (classes, desc) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_Tooltip.default, {
  title: tpHint(classes),
  placement: "bottom",
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
    children: desc
  })
});
function InputPredJson({
  classes,
  addPredJsonInitAct,
  addPredJsonFailAct,
  predictSt
}) {
  const hasPredict = predictSt.output.result.length !== 0;
  const desc = hasPredict ? msgExist : msgDefault;
  const onDrop = files => {
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const str = reader.result;
      const prediction = (0, _util_predict.parsePredictionJson)(str);
      if (prediction) {
        addPredJsonInitAct(prediction);
      } else {
        addPredJsonFailAct();
      }
    };
    reader.readAsBinaryString(file);
  };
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
  predictSt: state.predict
});
const mapDispatchToProps = dispatch => (0, _redux.bindActionCreators)({
  addPredJsonInitAct: _action_predict.addPredJsonInit,
  addPredJsonFailAct: _action_predict.addPredJsonFail
}, dispatch);
InputPredJson.propTypes = {
  classes: _propTypes.default.object.isRequired,
  predictSt: _propTypes.default.object.isRequired,
  addPredJsonInitAct: _propTypes.default.func.isRequired,
  addPredJsonFailAct: _propTypes.default.func.isRequired
};
var _default = exports.default = (0, _reactRedux.connect)(mapStateToProps, mapDispatchToProps)((0, _with_styles.default)(styles)(InputPredJson));