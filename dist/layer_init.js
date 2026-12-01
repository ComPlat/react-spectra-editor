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
var _submit = require("./actions/submit");
var _layout = require("./actions/layout");
var _invert_y = require("./actions/invert_y");
var _manager = require("./actions/manager");
var _meta = require("./actions/meta");
var _jcamp = require("./actions/jcamp");
var _layer_prism = _interopRequireDefault(require("./layer_prism"));
var _format = _interopRequireDefault(require("./helpers/format"));
var _entity_signature = require("./helpers/entity_signature");
var _extractEntityLCMS = require("./helpers/extractEntityLCMS");
var _timeAxis = require("./features/lc-ms/entities/timeAxis");
var _multi_jcamps_viewer = _interopRequireDefault(require("./components/multi_jcamps_viewer"));
var _hplc_viewer = _interopRequireDefault(require("./components/hplc_viewer"));
var _curve = require("./actions/curve");
var _hplc_ms = require("./actions/hplc_ms");
var _list_layout = require("./constants/list_layout");
var _ui = require("./actions/ui");
var _with_styles = _interopRequireDefault(require("./helpers/with_styles"));
var _jsxRuntime = require("react/jsx-runtime");
/* eslint-disable prefer-object-spread, default-param-last */

const hasActiveZoom = sweepExtent => {
  if (!sweepExtent) return false;
  return !!(sweepExtent.xExtent || sweepExtent.yExtent);
};
const styles = () => ({});
const isUnrecognized = entity => !entity?.layout || _format.default.isPlainLayout(entity.layout);
const datasetIdOf = entity => entity?.idDt ?? entity?.id ?? entity?.datasetId;
const sameDatasetAs = (prevEntity, entity) => {
  const prevId = datasetIdOf(prevEntity);
  const nextId = datasetIdOf(entity);
  return prevId == null || nextId == null || prevId === nextId;
};
// Whether the file asks for y to be drawn inverted (##$CSINVERTY), in either feature
// shape: { editPeak, autoPeak } or the array the CV/SEC/AIF/CDS/GC extractors return.
const requestsInvertedY = entity => {
  const {
    features
  } = entity || {};
  const list = Array.isArray(features) ? features : [features?.editPeak, features?.autoPeak, features?.[0]];
  return list.some(feature => feature?.invertedY === true);
};
class LayerInit extends _react.default.Component {
  constructor(props) {
    super(props);
    const {
      sweepExtent,
      restoreSweepExtentAct
    } = props;
    if (hasActiveZoom(sweepExtent)) {
      restoreSweepExtentAct(sweepExtent);
    } else {
      // Clear any zoom left in the shared store by a previously opened
      // spectrum, so it cannot block the RESETALL/layout sync on mount.
      restoreSweepExtentAct({
        xExtent: false,
        yExtent: false
      });
    }
    this.normChange = this.normChange.bind(this);
    this.execReset = this.execReset.bind(this);
    this.initReducer = this.initReducer.bind(this);
    this.updateOthers = this.updateOthers.bind(this);
    this.updateMultiEntities = this.updateMultiEntities.bind(this);
  }
  componentDidMount() {
    this.execReset();
    this.initReducer();
    this.updateOthers();
    this.updateMultiEntities(true);
  }
  componentDidUpdate(prevProps) {
    const {
      others,
      multiEntities,
      entity,
      operations
    } = this.props;
    const entityChanged = (0, _entity_signature.entitySignature)(prevProps.entity) !== (0, _entity_signature.entitySignature)(entity);
    this.normChange(prevProps, entityChanged);
    if (prevProps.operations !== operations || entityChanged) {
      this.initReducer();
    }
    if (prevProps.others !== others) {
      this.updateOthers();
    }
    if ((0, _entity_signature.multiEntitiesSignature)(prevProps.multiEntities) !== (0, _entity_signature.multiEntitiesSignature)(multiEntities) || entityChanged) {
      this.updateMultiEntities(false);
    }
  }
  normChange(prevProps, entityChanged) {
    const {
      entity,
      multiEntities,
      clearHplcMsStateAct
    } = this.props;
    if (entityChanged) {
      const prevIsLcms = _format.default.isLCMsLayout(prevProps.entity?.layout);
      const nextIsLcms = _format.default.isLCMsLayout(entity?.layout);
      const lcmsSessionActive = prevIsLcms && nextIsLcms && Array.isArray(multiEntities) && (0, _extractEntityLCMS.isLcMsGroup)(multiEntities);
      if ((prevIsLcms || nextIsLcms) && !lcmsSessionActive) {
        const prevSig = (0, _entity_signature.entitySignature)(prevProps.entity);
        const nextSig = (0, _entity_signature.entitySignature)(entity);
        if (prevSig !== nextSig) {
          clearHplcMsStateAct();
        }
      }
      this.execReset(prevProps.entity);
    }
  }
  execReset(prevEntity = null) {
    const {
      entity,
      layoutSt,
      updateMetaPeaksAct,
      resetInitCommonAct,
      resetInitMsAct,
      resetInitNmrAct,
      resetInitCommonWithIntergationAct,
      resetDetectorAct,
      updateDSCMetaDataAct,
      resetMultiplicityAct,
      updateLayoutAct,
      seedInvertYAct
    } = this.props;
    if (!entity) return;
    resetInitCommonAct();
    resetDetectorAct();
    const {
      features = {}
    } = entity;
    // An unrecognised entity (readLayout's PLAIN, or a host-constructed falsy layout)
    // gets PLAIN, never whatever layout the previous entity left in state -- except
    // when it replaces another unrecognised entity in this same mount, e.g. a host
    // refreshing the dataset after a save. Then the current layout is either PLAIN or
    // one the user picked by hand, and is kept. Different ids mean a different dataset.
    const sameDataset = sameDatasetAs(prevEntity, entity);
    let {
      layout
    } = entity;
    if (isUnrecognized(entity)) {
      const keepCurrent = prevEntity && isUnrecognized(prevEntity) && sameDataset;
      layout = keepCurrent ? layoutSt : _list_layout.LIST_LAYOUT.PLAIN;
    }
    updateLayoutAct(layout);
    // The y-axis starts the way the file asks. A user's toggle is kept across a refresh
    // of the same dataset, i.e. while the file's own request is unchanged; nothing is
    // dispatched then, so the current value simply stays.
    const invertY = requestsInvertedY(entity);
    const keepInvertY = prevEntity && sameDataset && requestsInvertedY(prevEntity) === invertY;
    if (!keepInvertY) seedInvertYAct(invertY);
    if (_format.default.isMsLayout(layout)) {
      const autoPeak = features.autoPeak || features[0];
      const editPeak = features.editPeak || features[0];
      const baseFeat = editPeak || autoPeak;
      resetInitMsAct(baseFeat);
    } else if (_format.default.isNmrLayout(layout)) {
      const {
        integration,
        multiplicity,
        simulation
      } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration,
        multiplicity,
        simulation
      });
    } else if (_format.default.isHplcUvVisLayout(layout)) {
      const {
        integration
      } = features;
      updateMetaPeaksAct(entity);
      resetInitCommonWithIntergationAct({
        integration
      });
    } else if (_format.default.isDSCLayout(layout)) {
      const {
        dscMetaData
      } = features;
      updateDSCMetaDataAct(dscMetaData);
    } else if (_format.default.isPlainLayout(layout)) {
      // The PLAIN chart hides integrals and multiplets, but a host's submit/export
      // path still reads them: overwrite this curve's slices (the build* features
      // are empty, never falsy, for PLAIN) and DSC metadata rather than keep
      // whatever the previous spectrum left there.
      const {
        integration,
        multiplicity,
        simulation
      } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration,
        multiplicity,
        simulation
      });
      updateDSCMetaDataAct(undefined);
    }
    if (!_format.default.isNmrLayout(layout) && !_format.default.isPlainLayout(layout)) {
      resetMultiplicityAct();
    }
  }
  initReducer() {
    const {
      operations,
      updateOperationAct
    } = this.props;
    if (Array.isArray(operations) && operations.length > 0) {
      updateOperationAct(operations[0]);
    }
  }
  updateOthers() {
    const {
      others,
      addOthersAct
    } = this.props;
    if (others) {
      addOthersAct(others);
    }
  }

  // SET_ALL_CURVES's payload is always the array of entities: several reducers read it as
  // one. On mount, the host's `curveIdx` prop rides along in `meta`, next to the LC/MS hints.
  buildSetAllCurvesMeta(isInitial, extraMeta) {
    const {
      curveIdx
    } = this.props;
    const meta = {
      ...(extraMeta || {})
    };
    if (isInitial && Number.isFinite(curveIdx)) meta.curveIdx = curveIdx;
    return Object.keys(meta).length ? meta : undefined;
  }
  updateMultiEntities(isInitial = false) {
    const {
      multiEntities,
      setAllCurvesAct,
      entity
    } = this.props;
    if (!entity) return;
    const lcmsCurveMeta = () => {
      const uvvisFromMulti = Array.isArray(multiEntities) ? multiEntities.find(e => (0, _extractEntityLCMS.getLcMsInfo)(e).kind === 'uvvis') : null;
      const mzFromMulti = Array.isArray(multiEntities) ? multiEntities.find(e => (0, _extractEntityLCMS.getLcMsInfo)(e).kind === 'mz') : null;
      const idDt = uvvisFromMulti?.idDt ?? uvvisFromMulti?.id ?? uvvisFromMulti?.datasetId ?? entity?.idDt ?? entity?.id ?? entity?.datasetId ?? null;
      const lcmsUvvisWavelength = entity?.lcms_uvvis_wavelength ?? entity?.lcmsUvvisWavelength ?? uvvisFromMulti?.lcms_uvvis_wavelength ?? uvvisFromMulti?.lcmsUvvisWavelength;
      const lcmsMzPage = entity?.lcms_mz_page ?? entity?.lcmsMzPage ?? mzFromMulti?.lcms_mz_page ?? mzFromMulti?.lcmsMzPage ?? uvvisFromMulti?.lcms_mz_page ?? uvvisFromMulti?.lcmsMzPage;
      const mzInfo = mzFromMulti ? (0, _extractEntityLCMS.getLcMsInfo)(mzFromMulti) : null;
      const lcmsPolarity = entity?.lcms_polarity ?? entity?.lcmsPolarity ?? entity?.ticPolarity ?? mzFromMulti?.lcms_polarity ?? mzFromMulti?.lcmsPolarity ?? (mzInfo?.kind === 'mz' ? mzInfo.polarity : null);
      const out = {};
      if (idDt != null) out.idDt = idDt;
      if (lcmsUvvisWavelength != null && lcmsUvvisWavelength !== '') {
        out.lcmsUvvisWavelength = lcmsUvvisWavelength;
      }
      if (lcmsMzPage != null && lcmsMzPage !== '') {
        out.lcmsMzPage = lcmsMzPage;
      }
      if (lcmsPolarity != null && lcmsPolarity !== '') {
        out.lcmsPolarity = lcmsPolarity;
      }
      return Object.keys(out).length ? out : undefined;
    };
    const isMultiSpectra = Array.isArray(multiEntities) && multiEntities.length > 1;
    if (isMultiSpectra) {
      const meta = _format.default.isLCMsLayout(entity.layout) ? lcmsCurveMeta() : undefined;
      setAllCurvesAct((0, _timeAxis.reconcileLcMsTimeAxes)(multiEntities), this.buildSetAllCurvesMeta(isInitial, meta));
      return;
    }
    if (_format.default.isLCMsLayout(entity.layout)) {
      const entities = Array.isArray(multiEntities) && multiEntities.length > 0 ? multiEntities : [entity];
      setAllCurvesAct((0, _timeAxis.reconcileLcMsTimeAxes)(entities), this.buildSetAllCurvesMeta(isInitial, lcmsCurveMeta()));
      return;
    }
    if (_format.default.isCyclicVoltaLayout(entity.layout)) {
      const entities = Array.isArray(multiEntities) && multiEntities.length > 0 ? multiEntities : [entity];
      setAllCurvesAct(entities, this.buildSetAllCurvesMeta(isInitial));
      return;
    }
    setAllCurvesAct(false);
  }
  render() {
    const {
      entity,
      cLabel,
      xLabel,
      yLabel,
      forecast,
      operations,
      descriptions,
      molSvg,
      editorOnly,
      exactMass,
      canChangeDescription,
      onDescriptionChanged,
      multiEntities,
      entityFileNames,
      userManualLink,
      onLcmsPageRequest
    } = this.props;
    const {
      layout
    } = entity;
    const hasMultiEntities = Array.isArray(multiEntities) && multiEntities.length > 0;
    const hasLcmsEntity = hasMultiEntities && multiEntities.some(multiEntity => _format.default.isLCMsLayout(multiEntity?.layout));
    const isDetectedLcmsGroup = hasLcmsEntity && (0, _extractEntityLCMS.isLcMsGroup)(multiEntities);
    // For multi mode, trust multiEntities over single entity to avoid mixed-layout misrouting.
    const isLcms = hasMultiEntities ? isDetectedLcmsGroup : _format.default.isLCMsLayout(layout);
    const target = isLcms ? null : entity.spectra && Array.isArray(entity.spectra) && entity.spectra[0] || null;
    const xxLabel = !xLabel && xLabel === '' && target && target.xUnit ? `X (${target.xUnit})` : xLabel;
    const yyLabel = !yLabel && yLabel === '' && target && target.yUnit ? `Y (${target.yUnit})` : yLabel;
    const isMultiSpectra = Array.isArray(multiEntities) && multiEntities.length > 1;
    if (isLcms) {
      return /*#__PURE__*/(0, _jsxRuntime.jsx)(_hplc_viewer.default, {
        entityFileNames: entityFileNames,
        userManualLink: userManualLink,
        molSvg: molSvg,
        forecast: forecast,
        operations: operations,
        descriptions: descriptions,
        canChangeDescription: canChangeDescription,
        onDescriptionChanged: onDescriptionChanged,
        editorOnly: editorOnly,
        onLcmsPageRequest: onLcmsPageRequest
      });
    }
    if (isMultiSpectra) {
      return /*#__PURE__*/(0, _jsxRuntime.jsx)(_multi_jcamps_viewer.default, {
        multiEntities: multiEntities,
        entityFileNames: entityFileNames,
        userManualLink: userManualLink,
        molSvg: molSvg,
        exactMass: exactMass,
        forecast: forecast,
        editorOnly: editorOnly,
        operations: operations,
        descriptions: descriptions,
        canChangeDescription: canChangeDescription,
        onDescriptionChanged: onDescriptionChanged
      });
    } else if (_format.default.isCyclicVoltaLayout(layout)) {
      // eslint-disable-line
      return /*#__PURE__*/(0, _jsxRuntime.jsx)(_multi_jcamps_viewer.default, {
        multiEntities: [entity],
        entityFileNames: entityFileNames,
        userManualLink: userManualLink,
        molSvg: molSvg,
        exactMass: exactMass,
        forecast: forecast,
        editorOnly: editorOnly,
        operations: operations,
        descriptions: descriptions,
        canChangeDescription: canChangeDescription,
        onDescriptionChanged: onDescriptionChanged
      });
    }
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_layer_prism.default, {
      entity: entity,
      cLabel: cLabel,
      xLabel: xxLabel,
      yLabel: yyLabel,
      forecast: forecast,
      operations: operations,
      descriptions: descriptions,
      molSvg: molSvg,
      editorOnly: editorOnly,
      exactMass: exactMass,
      entityFileNames: entityFileNames,
      userManualLink: userManualLink,
      canChangeDescription: canChangeDescription,
      onDescriptionChanged: onDescriptionChanged
    });
  }
}
const mapStateToProps = (state, props) => (
// eslint-disable-line
{
  layoutSt: state.layout
});
const mapDispatchToProps = dispatch => (0, _redux.bindActionCreators)({
  resetInitCommonAct: _manager.resetInitCommon,
  resetInitNmrAct: _manager.resetInitNmr,
  resetInitMsAct: _manager.resetInitMs,
  resetInitCommonWithIntergationAct: _manager.resetInitCommonWithIntergation,
  resetDetectorAct: _manager.resetDetector,
  resetMultiplicityAct: _manager.resetMultiplicity,
  updateOperationAct: _submit.updateOperation,
  updateLayoutAct: _layout.updateLayout,
  seedInvertYAct: _invert_y.seedInvertY,
  updateMetaPeaksAct: _meta.updateMetaPeaks,
  addOthersAct: _jcamp.addOthers,
  setAllCurvesAct: _curve.setAllCurves,
  updateDSCMetaDataAct: _meta.updateDSCMetaData,
  clearHplcMsStateAct: _hplc_ms.clearHplcMsState,
  restoreSweepExtentAct: _ui.restoreSweepExtent
}, dispatch);
LayerInit.defaultProps = {
  multiEntities: undefined,
  curveIdx: undefined,
  sweepExtent: undefined
};
LayerInit.propTypes = {
  entity: _propTypes.default.object.isRequired,
  layoutSt: _propTypes.default.string.isRequired,
  multiEntities: _propTypes.default.array,
  // eslint-disable-line
  curveIdx: _propTypes.default.number,
  sweepExtent: _propTypes.default.object,
  entityFileNames: _propTypes.default.array,
  // eslint-disable-line
  restoreSweepExtentAct: _propTypes.default.func.isRequired,
  others: _propTypes.default.object.isRequired,
  cLabel: _propTypes.default.string.isRequired,
  xLabel: _propTypes.default.string.isRequired,
  yLabel: _propTypes.default.string.isRequired,
  molSvg: _propTypes.default.string.isRequired,
  editorOnly: _propTypes.default.bool.isRequired,
  exactMass: _propTypes.default.string.isRequired,
  forecast: _propTypes.default.object.isRequired,
  operations: _propTypes.default.array.isRequired,
  descriptions: _propTypes.default.array.isRequired,
  resetInitCommonAct: _propTypes.default.func.isRequired,
  resetInitNmrAct: _propTypes.default.func.isRequired,
  resetInitMsAct: _propTypes.default.func.isRequired,
  resetInitCommonWithIntergationAct: _propTypes.default.func.isRequired,
  updateOperationAct: _propTypes.default.func.isRequired,
  updateLayoutAct: _propTypes.default.func.isRequired,
  seedInvertYAct: _propTypes.default.func.isRequired,
  updateMetaPeaksAct: _propTypes.default.func.isRequired,
  addOthersAct: _propTypes.default.func.isRequired,
  canChangeDescription: _propTypes.default.bool.isRequired,
  onDescriptionChanged: _propTypes.default.func,
  // eslint-disable-line
  onLcmsPageRequest: _propTypes.default.func,
  setAllCurvesAct: _propTypes.default.func.isRequired,
  userManualLink: _propTypes.default.object,
  // eslint-disable-line
  resetDetectorAct: _propTypes.default.func.isRequired,
  resetMultiplicityAct: _propTypes.default.func.isRequired,
  updateDSCMetaDataAct: _propTypes.default.func.isRequired,
  clearHplcMsStateAct: _propTypes.default.func.isRequired
};
LayerInit.defaultProps = {
  onLcmsPageRequest: null
};
var _default = exports.default = (0, _reactRedux.connect)(
// eslint-disable-line
mapStateToProps, mapDispatchToProps)((0, _with_styles.default)(styles)(LayerInit)); // eslint-disable-line