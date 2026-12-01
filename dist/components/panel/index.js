"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _classnames = _interopRequireDefault(require("classnames"));
var _reactRedux = require("react-redux");
var _styles = require("@mui/material/styles");
var _info = _interopRequireDefault(require("./info"));
var _peaks = _interopRequireDefault(require("./peaks"));
var _compare = _interopRequireDefault(require("./compare"));
var _multiplicity = _interopRequireDefault(require("./multiplicity"));
var _cyclic_voltamery_data = _interopRequireDefault(require("./cyclic_voltamery_data"));
var _graph_selection = _interopRequireDefault(require("./graph_selection"));
var _cfg = _interopRequireDefault(require("../../helpers/cfg"));
var _format = _interopRequireDefault(require("../../helpers/format"));
var _with_styles = _interopRequireDefault(require("../../helpers/with_styles"));
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/prop-types, react/require-default-props, max-len */

const theme = (0, _styles.createTheme)({
  typography: {
    useNextVariants: true
  },
  palette: {
    background: {
      default: '#D3D3D3'
    }
  }
});
const styles = () => ({
  panels: {
    // `display: table` silently defeated both declarations below it: CSS leaves the
    // effect of `max-height` on a table box undefined, and `overflow` does not make one
    // a scroll container. So this panel never capped and never scrolled - it grew to the
    // full height of its accordions (measured at 1512px for five expanded panels against
    // a 748px column) and simply overflowed whatever contained it. That went unnoticed
    // while the host let the page grow; a host that bounds the editor and clips it
    // instead shows the panel truncated at the bottom with no way to scroll to the rest.
    display: 'block',
    // Take the height from a bounded parent when there is one; `height: 100%` against an
    // unbounded parent computes to `auto`, so the viewport-derived cap below still
    // applies in a host that does not constrain us (and now actually works).
    height: '100%',
    minHeight: 0,
    // 230, not 220 - see the matching constant in multi_jcamps_viewer.js.
    maxHeight: 'calc(90vh - 230px)',
    // ROI
    overflowX: 'hidden',
    overflowY: 'auto',
    margin: '5px 0 0 0',
    padding: '0 0 0 0',
    width: '100%'
  }
});
class PanelViewer extends _react.default.Component {
  constructor(props) {
    super(props);
    this.state = {
      expand: ['info', 'graph']
    };
    this.onToggleExpand = this.onToggleExpand.bind(this);
    this.handleDescriptionChanged = this.handleDescriptionChanged.bind(this);
  }
  handleDescriptionChanged(content, delta, source, editor) {
    if (source === 'user') {
      const contentChanged = editor.getContents();
      this.props.onDescriptionChanged(contentChanged); // eslint-disable-line
    }
  }
  onToggleExpand(input) {
    const {
      expand
    } = this.state;
    const nextExpand = expand.includes(input) ? expand.filter(item => item !== input) : [...expand, input];
    this.setState({
      expand: nextExpand
    });
  }
  render() {
    const {
      expand
    } = this.state;
    const {
      classes,
      feature,
      integration,
      editorOnly,
      molSvg,
      descriptions,
      layoutSt,
      canChangeDescription,
      jcampIdx,
      entityFileNames,
      curveSt,
      userManualLink,
      subLayoutsInfo,
      exactMass,
      entities,
      hideCyclicVolta
    } = this.props;
    const onExpandInfo = () => this.onToggleExpand('info');
    const onExpandPeak = () => this.onToggleExpand('peak');
    const onExpandMpy = () => this.onToggleExpand('mpy');
    const onExpandCompare = () => this.onToggleExpand('compare');
    const onExpandCyclicVolta = () => this.onToggleExpand('cyclicvolta');
    const onExpandGraphSelection = () => this.onToggleExpand('graph');
    const isExpanded = name => expand.includes(name);
    const {
      listCurves
    } = curveSt;
    const curveCount = Array.isArray(listCurves) ? listCurves.length : 0;
    const hideGraphSelection = curveCount <= 1 && !_format.default.isCyclicVoltaLayout(layoutSt) || _format.default.isLCMsLayout(layoutSt);
    return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: (0, _classnames.default)(classes.panels),
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_styles.StyledEngineProvider, {
        injectFirst: true,
        children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_styles.ThemeProvider, {
          theme: theme,
          children: [hideGraphSelection ? null : /*#__PURE__*/(0, _jsxRuntime.jsx)(_graph_selection.default, {
            jcampIdx: jcampIdx,
            entityFileNames: entityFileNames,
            expand: isExpanded('graph'),
            onExapnd: onExpandGraphSelection,
            subLayoutsInfo: subLayoutsInfo
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_info.default, {
            entities: entities,
            feature: feature,
            integration: integration,
            editorOnly: editorOnly,
            expand: isExpanded('info'),
            molSvg: molSvg,
            exactMass: exactMass,
            onExpand: onExpandInfo,
            descriptions: descriptions,
            canChangeDescription: canChangeDescription,
            onDescriptionChanged: this.handleDescriptionChanged
          }), _cfg.default.hidePanelPeak(layoutSt) ? null : /*#__PURE__*/(0, _jsxRuntime.jsx)(_peaks.default, {
            expand: isExpanded('peak'),
            onExapnd: onExpandPeak
          }), _cfg.default.hidePanelMpy(layoutSt) ? null : /*#__PURE__*/(0, _jsxRuntime.jsx)(_multiplicity.default, {
            expand: isExpanded('mpy'),
            onExapnd: onExpandMpy
          }), _cfg.default.hidePanelCompare(layoutSt) || !listCurves || listCurves.length > 1 ? null : /*#__PURE__*/(0, _jsxRuntime.jsx)(_compare.default, {
            expand: isExpanded('compare'),
            onExapnd: onExpandCompare
          }), _cfg.default.hidePanelCyclicVolta(layoutSt) || hideCyclicVolta ? null : /*#__PURE__*/(0, _jsxRuntime.jsx)(_cyclic_voltamery_data.default, {
            jcampIdx: jcampIdx,
            feature: feature,
            expand: isExpanded('cyclicvolta'),
            onExapnd: onExpandCyclicVolta,
            userManualLink: userManualLink ? userManualLink.cv : undefined
          })]
        })
      })
    });
  }
}
const mapStateToProps = (state, _) => (
// eslint-disable-line
{
  layoutSt: state.layout,
  curveSt: state.curve
});
PanelViewer.propTypes = {
  classes: _propTypes.default.object.isRequired,
  feature: _propTypes.default.object.isRequired,
  integration: _propTypes.default.object,
  editorOnly: _propTypes.default.bool.isRequired,
  molSvg: _propTypes.default.string.isRequired,
  descriptions: _propTypes.default.array.isRequired,
  layoutSt: _propTypes.default.string.isRequired,
  canChangeDescription: _propTypes.default.bool.isRequired,
  onDescriptionChanged: _propTypes.default.func,
  entityFileNames: _propTypes.default.array,
  userManualLink: _propTypes.default.object,
  curveSt: _propTypes.default.object.isRequired,
  subLayoutsInfo: _propTypes.default.object,
  exactMass: _propTypes.default.string,
  hideCyclicVolta: _propTypes.default.bool,
  entities: _propTypes.default.array
};
PanelViewer.defaultProps = {
  integration: {}
};
var _default = exports.default = (0, _reactRedux.connect)(
// eslint-disable-line
mapStateToProps, null)((0, _with_styles.default)(styles)(PanelViewer)); // eslint-disable-line