"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.seperatingSubLayout = exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _classnames = _interopRequireDefault(require("classnames"));
var _reactRedux = require("react-redux");
var _redux = require("redux");
var _Grid = _interopRequireDefault(require("@mui/material/Grid"));
var _index = _interopRequireDefault(require("./panel/index"));
var _cyclic_voltamery_data = _interopRequireDefault(require("./panel/cyclic_voltamery_data"));
var _index2 = _interopRequireDefault(require("./cmd_bar/index"));
var _index3 = _interopRequireDefault(require("./d3_multi/index"));
var _forecast_viewer = _interopRequireDefault(require("./forecast_viewer"));
var _curve = require("../actions/curve");
var _cyclic_voltammetry = require("../actions/cyclic_voltammetry");
var _format = _interopRequireDefault(require("../helpers/format"));
var _list_graph = require("../constants/list_graph");
var _with_styles = _interopRequireDefault(require("../helpers/with_styles"));
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable react/default-props-match-prop-types,
react/require-default-props, react/no-unused-prop-types, react/jsx-boolean-value,
prefer-object-spread */

const styles = () => ({
  root: {
    flexGrow: 1
  },
  appBar: {
    backgroundColor: '#fff',
    boxShadow: 'none'
  },
  tabLabel: {
    fontSize: '14px'
  },
  cvEditor: {
    // 230, not 220: `commonStyle.card` reserves 10px above the toolbar for the
    // outlined selects' floating labels, and this constant is the budget left
    // over after it. Keep the two in step.
    height: 'calc(90vh - 230px)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    overflow: 'hidden'
  },
  cvTopRow: {
    flex: '1 1 auto',
    minHeight: 0,
    overflow: 'hidden'
  },
  cvViewerCol: {
    height: '100%',
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column'
  },
  cvViewerWrap: {
    flex: '1 1 auto',
    minHeight: 0
  },
  // Natural height only: the chart above sizes itself to cvViewerWrap, so any share of the
  // column this panel grows into is height the chart never gets back - see ContainerSize.
  cvPanelBelow: {
    flex: '0 0 auto',
    marginTop: 16,
    width: '100%'
  }
});
const seperatingSubLayout = (entities, featureCondition, layoutSt) => {
  // Only SEC and GC have sub-layouts (the plot filters their curves by unit);
  // other layouts must not be split into tabs just because units differ.
  if (!_format.default.isSECLayout(layoutSt) && !_format.default.isGCLayout(layoutSt)) {
    return null;
  }
  const storedDict = {};
  entities.forEach(entity => {
    const {
      feature
    } = entity;
    const keyValue = feature[featureCondition];
    if (keyValue in storedDict) {
      storedDict[keyValue].push(entity);
    } else {
      storedDict[keyValue] = [entity];
    }
  });
  return Object.assign({}, storedDict);
};
exports.seperatingSubLayout = seperatingSubLayout;
class MultiJcampsViewer extends _react.default.Component {
  // eslint-disable-line
  render() {
    const {
      classes,
      curveSt,
      operations,
      entityFileNames,
      entities,
      userManualLink,
      molSvg,
      exactMass,
      layoutSt,
      integrationSt,
      descriptions,
      canChangeDescription,
      onDescriptionChanged,
      forecast,
      editorOnly
    } = this.props;
    if (!entities || entities.length === 0) return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {});
    const separateCondition = _format.default.isGCLayout(layoutSt) ? 'yUnit' : 'xUnit';
    const seperatedSubLayouts = seperatingSubLayout(entities, separateCondition, layoutSt);
    const {
      curveIdx
    } = curveSt;
    const entity = entities[curveIdx];
    const {
      feature,
      topic
    } = entity;
    const {
      integrations
    } = integrationSt;
    const currentIntegration = integrations[curveIdx];
    const hasEdit = !!feature?.data?.[0]?.x?.length;
    const xLabel = feature?.xUnit || '';
    const yLabel = feature?.yUnit || '';
    const isCyclicVolta = _format.default.isCyclicVoltaLayout(layoutSt);
    const isNmr = _format.default.isNmrLayout(layoutSt);
    const isIr = _format.default.isIrLayout(layoutSt);
    // As for a single spectrum: a host that gives a forecast gets the analysis view.
    const showForecast = !!forecast && Object.keys(forecast).length > 0 && (isNmr || isIr);
    return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: classes.root,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_index2.default, {
        feature: feature,
        hasEdit: hasEdit,
        forecast: forecast || {},
        operations: operations,
        editorOnly: editorOnly,
        hideThreshold: !_format.default.isNmrLayout(layoutSt),
        showNormalize: !isCyclicVolta && entities.length > 1
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: (0, _classnames.default)(_list_graph.LIST_HOST_HOOK_CLASS.EDITOR_ROOT, isCyclicVolta && classes.cvEditor),
        children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_Grid.default, {
          container: true,
          className: isCyclicVolta ? classes.cvTopRow : undefined,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)(_Grid.default, {
            item: true,
            xs: 9,
            className: isCyclicVolta ? classes.cvViewerCol : undefined,
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
              className: isCyclicVolta ? classes.cvViewerWrap : undefined,
              children: showForecast ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_forecast_viewer.default, {
                entities: entities,
                topic: topic,
                cLabel: "",
                xLabel: xLabel,
                yLabel: yLabel,
                feature: feature,
                forecast: forecast,
                isNmr: isNmr,
                isIr: isIr,
                isUvvis: false,
                isXRD: false
              }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_index3.default, {
                entities: entities,
                topic: topic,
                xLabel: xLabel,
                yLabel: yLabel,
                feature: feature
              })
            }), isCyclicVolta ? /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
              className: classes.cvPanelBelow,
              children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_cyclic_voltamery_data.default, {
                jcampIdx: curveIdx,
                feature: feature,
                userManualLink: userManualLink ? userManualLink.cv : undefined
              })
            }) : null]
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_Grid.default, {
            item: true,
            xs: 3,
            align: "center",
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_index.default, {
              jcampIdx: curveIdx,
              entityFileNames: entityFileNames,
              userManualLink: userManualLink,
              feature: feature,
              molSvg: molSvg,
              exactMass: exactMass,
              subLayoutsInfo: seperatedSubLayouts,
              integration: currentIntegration,
              descriptions: descriptions,
              editorOnly: editorOnly,
              canChangeDescription: canChangeDescription,
              onDescriptionChanged: onDescriptionChanged,
              hideCyclicVolta: isCyclicVolta
            })
          })]
        })
      })]
    });
  }
}
const mapStateToProps = (state, _) => (
// eslint-disable-line
{
  curveSt: state.curve,
  cyclicVoltaSt: state.cyclicvolta,
  entities: state.curve.listCurves,
  layoutSt: state.layout,
  integrationSt: state.integration.present
});
const mapDispatchToProps = dispatch => (0, _redux.bindActionCreators)({
  setAllCurvesAct: _curve.setAllCurves,
  addNewCylicVoltaPairPeakAct: _cyclic_voltammetry.addNewCylicVoltaPairPeak,
  addCylicVoltaMaxPeakAct: _cyclic_voltammetry.addCylicVoltaMaxPeak,
  addCylicVoltaMinPeakAct: _cyclic_voltammetry.addCylicVoltaMinPeak,
  addCylicVoltaPeckerAct: _cyclic_voltammetry.addCylicVoltaPecker
}, dispatch);
MultiJcampsViewer.propTypes = {
  classes: _propTypes.default.object.isRequired,
  multiEntities: _propTypes.default.array.isRequired,
  entityFileNames: _propTypes.default.array.isRequired,
  molSvg: _propTypes.default.string.isRequired,
  setAllCurvesAct: _propTypes.default.func.isRequired,
  curveSt: _propTypes.default.object.isRequired,
  cyclicVoltaSt: _propTypes.default.object.isRequired,
  addNewCylicVoltaPairPeakAct: _propTypes.default.func.isRequired,
  addCylicVoltaMaxPeakAct: _propTypes.default.func.isRequired,
  addCylicVoltaMinPeakAct: _propTypes.default.func.isRequired,
  operations: _propTypes.default.array.isRequired,
  forecast: _propTypes.default.object,
  editorOnly: _propTypes.default.bool,
  userManualLink: _propTypes.default.object,
  entities: _propTypes.default.array,
  layoutSt: _propTypes.default.string.isRequired,
  exactMass: _propTypes.default.string,
  integrationSt: _propTypes.default.object.isRequired,
  descriptions: _propTypes.default.array.isRequired,
  canChangeDescription: _propTypes.default.bool.isRequired,
  onDescriptionChanged: _propTypes.default.func
};
MultiJcampsViewer.defaultProps = {
  multiEntities: [],
  entityFileNames: [],
  molSvg: '',
  cLabel: '',
  xLabel: '',
  yLabel: '',
  entities: [],
  forecast: {},
  editorOnly: false,
  descriptions: [],
  canChangeDescription: false
};
var _default = exports.default = (0, _redux.compose)((0, _reactRedux.connect)(mapStateToProps, mapDispatchToProps), (0, _with_styles.default)(styles))(MultiJcampsViewer);