/* eslint-disable prefer-object-spread, default-param-last */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import { updateOperation } from './actions/submit';
import { updateLayout } from './actions/layout';
import { seedInvertY } from './actions/invert_y';
import {
  resetInitCommon, resetInitNmr, resetInitMs, resetInitCommonWithIntergation, resetDetector,
  resetMultiplicity,
} from './actions/manager';
import { updateMetaPeaks, updateDSCMetaData } from './actions/meta';
import { addOthers } from './actions/jcamp';
import LayerPrism from './layer_prism';
import Format from './helpers/format';
import { entitySignature, multiEntitiesSignature } from './helpers/entity_signature';
import { getLcMsInfo, isLcMsGroup } from './helpers/extractEntityLCMS';
import { reconcileLcMsTimeAxes } from './features/lc-ms/entities/timeAxis';
import MultiJcampsViewer from './components/multi_jcamps_viewer';
import HPLCViewer from './components/hplc_viewer';
import { setAllCurves } from './actions/curve';
import { clearHplcMsState } from './actions/hplc_ms';
import { LIST_LAYOUT } from './constants/list_layout';
import { restoreSweepExtent } from './actions/ui';
import withStyles from './helpers/with_styles';

const hasActiveZoom = (sweepExtent) => {
  if (!sweepExtent) return false;
  return !!(sweepExtent.xExtent || sweepExtent.yExtent);
};

const styles = () => ({
});

const isUnrecognized = (entity) => !entity?.layout || Format.isPlainLayout(entity.layout);
const datasetIdOf = (entity) => entity?.idDt ?? entity?.id ?? entity?.datasetId;
const sameDatasetAs = (prevEntity, entity) => {
  const prevId = datasetIdOf(prevEntity);
  const nextId = datasetIdOf(entity);
  return prevId == null || nextId == null || prevId === nextId;
};
// Whether the file asks for y to be drawn inverted (##$CSINVERTY), in either feature
// shape: { editPeak, autoPeak } or the array the CV/SEC/AIF/CDS/GC extractors return.
const requestsInvertedY = (entity) => {
  const { features } = entity || {};
  const list = Array.isArray(features)
    ? features : [features?.editPeak, features?.autoPeak, features?.[0]];
  return list.some((feature) => feature?.invertedY === true);
};

class LayerInit extends React.Component {
  constructor(props) {
    super(props);

    const { sweepExtent, restoreSweepExtentAct } = props;
    if (hasActiveZoom(sweepExtent)) {
      restoreSweepExtentAct(sweepExtent);
    } else {
      // Clear any zoom left in the shared store by a previously opened
      // spectrum, so it cannot block the RESETALL/layout sync on mount.
      restoreSweepExtentAct({ xExtent: false, yExtent: false });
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
      others, multiEntities, entity, operations,
    } = this.props;
    const entityChanged = entitySignature(prevProps.entity)
      !== entitySignature(entity);
    this.normChange(prevProps, entityChanged);
    if (prevProps.operations !== operations || entityChanged) {
      this.initReducer();
    }
    if (prevProps.others !== others) {
      this.updateOthers();
    }
    if (multiEntitiesSignature(prevProps.multiEntities)
      !== multiEntitiesSignature(multiEntities)
      || entityChanged) {
      this.updateMultiEntities(false);
    }
  }

  normChange(prevProps, entityChanged) {
    const { entity, multiEntities, clearHplcMsStateAct } = this.props;
    if (entityChanged) {
      const prevIsLcms = Format.isLCMsLayout(prevProps.entity?.layout);
      const nextIsLcms = Format.isLCMsLayout(entity?.layout);
      const lcmsSessionActive = prevIsLcms && nextIsLcms
        && Array.isArray(multiEntities)
        && isLcMsGroup(multiEntities);
      if ((prevIsLcms || nextIsLcms) && !lcmsSessionActive) {
        const prevSig = entitySignature(prevProps.entity);
        const nextSig = entitySignature(entity);
        if (prevSig !== nextSig) {
          clearHplcMsStateAct();
        }
      }
      this.execReset(prevProps.entity);
    }
  }

  execReset(prevEntity = null) {
    const {
      entity, layoutSt, updateMetaPeaksAct,
      resetInitCommonAct, resetInitMsAct, resetInitNmrAct, resetInitCommonWithIntergationAct,
      resetDetectorAct, updateDSCMetaDataAct, resetMultiplicityAct, updateLayoutAct,
      seedInvertYAct,
    } = this.props;
    if (!entity) return;
    resetInitCommonAct();
    resetDetectorAct();
    const { features = {} } = entity;
    // An unrecognised entity (readLayout's PLAIN, or a host-constructed falsy layout)
    // gets PLAIN, never whatever layout the previous entity left in state -- except
    // when it replaces another unrecognised entity in this same mount, e.g. a host
    // refreshing the dataset after a save. Then the current layout is either PLAIN or
    // one the user picked by hand, and is kept. Different ids mean a different dataset.
    const sameDataset = sameDatasetAs(prevEntity, entity);
    let { layout } = entity;
    if (isUnrecognized(entity)) {
      const keepCurrent = prevEntity && isUnrecognized(prevEntity) && sameDataset;
      layout = keepCurrent ? layoutSt : LIST_LAYOUT.PLAIN;
    }
    updateLayoutAct(layout);
    // The y-axis starts the way the file asks. A user's toggle is kept across a refresh
    // of the same dataset, i.e. while the file's own request is unchanged; nothing is
    // dispatched then, so the current value simply stays.
    const invertY = requestsInvertedY(entity);
    const keepInvertY = prevEntity && sameDataset && requestsInvertedY(prevEntity) === invertY;
    if (!keepInvertY) seedInvertYAct(invertY);
    if (Format.isMsLayout(layout)) {
      const autoPeak = features.autoPeak || features[0];
      const editPeak = features.editPeak || features[0];
      const baseFeat = editPeak || autoPeak;
      resetInitMsAct(baseFeat);
    } else if (Format.isNmrLayout(layout)) {
      const { integration, multiplicity, simulation } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration, multiplicity, simulation,
      });
    } else if (Format.isHplcUvVisLayout(layout)) {
      const { integration } = features;
      updateMetaPeaksAct(entity);
      resetInitCommonWithIntergationAct({
        integration,
      });
    } else if (Format.isDSCLayout(layout)) {
      const { dscMetaData } = features;
      updateDSCMetaDataAct(dscMetaData);
    } else if (Format.isPlainLayout(layout)) {
      // The PLAIN chart hides integrals and multiplets, but a host's submit/export
      // path still reads them: overwrite this curve's slices (the build* features
      // are empty, never falsy, for PLAIN) and DSC metadata rather than keep
      // whatever the previous spectrum left there.
      const { integration, multiplicity, simulation } = features;
      updateMetaPeaksAct(entity);
      resetInitNmrAct({
        integration, multiplicity, simulation,
      });
      updateDSCMetaDataAct(undefined);
    }
    if (!Format.isNmrLayout(layout) && !Format.isPlainLayout(layout)) {
      resetMultiplicityAct();
    }
  }

  initReducer() {
    const { operations, updateOperationAct } = this.props;
    if (Array.isArray(operations) && operations.length > 0) {
      updateOperationAct(operations[0]);
    }
  }

  updateOthers() {
    const { others, addOthersAct } = this.props;
    if (others) {
      addOthersAct(others);
    }
  }

  // SET_ALL_CURVES's payload is always the array of entities: several reducers read it as
  // one. On mount, the host's `curveIdx` prop rides along in `meta`, next to the LC/MS hints.
  buildSetAllCurvesMeta(isInitial, extraMeta) {
    const { curveIdx } = this.props;
    const meta = { ...(extraMeta || {}) };
    if (isInitial && Number.isFinite(curveIdx)) meta.curveIdx = curveIdx;
    return Object.keys(meta).length ? meta : undefined;
  }

  updateMultiEntities(isInitial = false) {
    const { multiEntities, setAllCurvesAct, entity } = this.props;
    if (!entity) return;
    const lcmsCurveMeta = () => {
      const uvvisFromMulti = Array.isArray(multiEntities)
        ? multiEntities.find((e) => getLcMsInfo(e).kind === 'uvvis')
        : null;
      const mzFromMulti = Array.isArray(multiEntities)
        ? multiEntities.find((e) => getLcMsInfo(e).kind === 'mz')
        : null;
      const idDt = uvvisFromMulti?.idDt ?? uvvisFromMulti?.id ?? uvvisFromMulti?.datasetId
        ?? entity?.idDt ?? entity?.id ?? entity?.datasetId ?? null;
      const lcmsUvvisWavelength = entity?.lcms_uvvis_wavelength ?? entity?.lcmsUvvisWavelength
        ?? uvvisFromMulti?.lcms_uvvis_wavelength ?? uvvisFromMulti?.lcmsUvvisWavelength;
      const lcmsMzPage = entity?.lcms_mz_page ?? entity?.lcmsMzPage
        ?? mzFromMulti?.lcms_mz_page ?? mzFromMulti?.lcmsMzPage
        ?? uvvisFromMulti?.lcms_mz_page ?? uvvisFromMulti?.lcmsMzPage;
      const mzInfo = mzFromMulti ? getLcMsInfo(mzFromMulti) : null;
      const lcmsPolarity = entity?.lcms_polarity ?? entity?.lcmsPolarity ?? entity?.ticPolarity
        ?? mzFromMulti?.lcms_polarity ?? mzFromMulti?.lcmsPolarity
        ?? (mzInfo?.kind === 'mz' ? mzInfo.polarity : null);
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
      const meta = Format.isLCMsLayout(entity.layout) ? lcmsCurveMeta() : undefined;
      setAllCurvesAct(
        reconcileLcMsTimeAxes(multiEntities),
        this.buildSetAllCurvesMeta(isInitial, meta),
      );
      return;
    }

    if (Format.isLCMsLayout(entity.layout)) {
      const entities = (Array.isArray(multiEntities) && multiEntities.length > 0)
        ? multiEntities
        : [entity];
      setAllCurvesAct(
        reconcileLcMsTimeAxes(entities),
        this.buildSetAllCurvesMeta(isInitial, lcmsCurveMeta()),
      );
      return;
    }

    if (Format.isCyclicVoltaLayout(entity.layout)) {
      const entities = (Array.isArray(multiEntities) && multiEntities.length > 0)
        ? multiEntities
        : [entity];
      setAllCurvesAct(entities, this.buildSetAllCurvesMeta(isInitial));
      return;
    }

    setAllCurvesAct(false);
  }

  render() {
    const {
      entity, cLabel, xLabel, yLabel, forecast, operations,
      descriptions, molSvg, editorOnly, exactMass,
      canChangeDescription, onDescriptionChanged,
      multiEntities, entityFileNames, userManualLink, onLcmsPageRequest,
    } = this.props;
    const { layout } = entity;
    const hasMultiEntities = Array.isArray(multiEntities) && multiEntities.length > 0;
    const hasLcmsEntity = hasMultiEntities
      && multiEntities.some((multiEntity) => Format.isLCMsLayout(multiEntity?.layout));
    const isDetectedLcmsGroup = hasLcmsEntity && isLcMsGroup(multiEntities);
    // For multi mode, trust multiEntities over single entity to avoid mixed-layout misrouting.
    const isLcms = hasMultiEntities
      ? isDetectedLcmsGroup
      : Format.isLCMsLayout(layout);
    const target = isLcms
      ? null
      : (entity.spectra && Array.isArray(entity.spectra) && entity.spectra[0]) || null;

    const xxLabel = (!xLabel && xLabel === '' && target && target.xUnit) ? `X (${target.xUnit})` : xLabel;
    const yyLabel = (!yLabel && yLabel === '' && target && target.yUnit) ? `Y (${target.yUnit})` : yLabel;
    const isMultiSpectra = Array.isArray(multiEntities) && multiEntities.length > 1;
    if (isLcms) {
      return (
        <HPLCViewer
          entityFileNames={entityFileNames}
          userManualLink={userManualLink}
          molSvg={molSvg}
          forecast={forecast}
          operations={operations}
          descriptions={descriptions}
          canChangeDescription={canChangeDescription}
          onDescriptionChanged={onDescriptionChanged}
          editorOnly={editorOnly}
          onLcmsPageRequest={onLcmsPageRequest}
        />
      );
    }
    if (isMultiSpectra) {
      return (
        <MultiJcampsViewer
          multiEntities={multiEntities}
          entityFileNames={entityFileNames}
          userManualLink={userManualLink}
          molSvg={molSvg}
          exactMass={exactMass}
          forecast={forecast}
          editorOnly={editorOnly}
          operations={operations}
          descriptions={descriptions}
          canChangeDescription={canChangeDescription}
          onDescriptionChanged={onDescriptionChanged}
        />
      );
    } else if (Format.isCyclicVoltaLayout(layout)) {  // eslint-disable-line
      return (
        <MultiJcampsViewer
          multiEntities={[entity]}
          entityFileNames={entityFileNames}
          userManualLink={userManualLink}
          molSvg={molSvg}
          exactMass={exactMass}
          forecast={forecast}
          editorOnly={editorOnly}
          operations={operations}
          descriptions={descriptions}
          canChangeDescription={canChangeDescription}
          onDescriptionChanged={onDescriptionChanged}
        />
      );
    }

    return (
      <LayerPrism
        entity={entity}
        cLabel={cLabel}
        xLabel={xxLabel}
        yLabel={yyLabel}
        forecast={forecast}
        operations={operations}
        descriptions={descriptions}
        molSvg={molSvg}
        editorOnly={editorOnly}
        exactMass={exactMass}
        entityFileNames={entityFileNames}
        userManualLink={userManualLink}
        canChangeDescription={canChangeDescription}
        onDescriptionChanged={onDescriptionChanged}
      />
    );
  }
}

const mapStateToProps = (state, props) => ( // eslint-disable-line
  {
    layoutSt: state.layout,
  }
);

const mapDispatchToProps = (dispatch) => (
  bindActionCreators({
    resetInitCommonAct: resetInitCommon,
    resetInitNmrAct: resetInitNmr,
    resetInitMsAct: resetInitMs,
    resetInitCommonWithIntergationAct: resetInitCommonWithIntergation,
    resetDetectorAct: resetDetector,
    resetMultiplicityAct: resetMultiplicity,
    updateOperationAct: updateOperation,
    updateLayoutAct: updateLayout,
    seedInvertYAct: seedInvertY,
    updateMetaPeaksAct: updateMetaPeaks,
    addOthersAct: addOthers,
    setAllCurvesAct: setAllCurves,
    updateDSCMetaDataAct: updateDSCMetaData,
    clearHplcMsStateAct: clearHplcMsState,
    restoreSweepExtentAct: restoreSweepExtent,
  }, dispatch)
);

LayerInit.defaultProps = {
  multiEntities: undefined,
  curveIdx: undefined,
  sweepExtent: undefined,
};

LayerInit.propTypes = {
  entity: PropTypes.object.isRequired,
  layoutSt: PropTypes.string.isRequired,
  multiEntities: PropTypes.array, // eslint-disable-line
  curveIdx: PropTypes.number,
  sweepExtent: PropTypes.object,
  entityFileNames: PropTypes.array, // eslint-disable-line
  restoreSweepExtentAct: PropTypes.func.isRequired,
  others: PropTypes.object.isRequired,
  cLabel: PropTypes.string.isRequired,
  xLabel: PropTypes.string.isRequired,
  yLabel: PropTypes.string.isRequired,
  molSvg: PropTypes.string.isRequired,
  editorOnly: PropTypes.bool.isRequired,
  exactMass: PropTypes.string.isRequired,
  forecast: PropTypes.object.isRequired,
  operations: PropTypes.array.isRequired,
  descriptions: PropTypes.array.isRequired,
  resetInitCommonAct: PropTypes.func.isRequired,
  resetInitNmrAct: PropTypes.func.isRequired,
  resetInitMsAct: PropTypes.func.isRequired,
  resetInitCommonWithIntergationAct: PropTypes.func.isRequired,
  updateOperationAct: PropTypes.func.isRequired,
  updateLayoutAct: PropTypes.func.isRequired,
  seedInvertYAct: PropTypes.func.isRequired,
  updateMetaPeaksAct: PropTypes.func.isRequired,
  addOthersAct: PropTypes.func.isRequired,
  canChangeDescription: PropTypes.bool.isRequired,
  onDescriptionChanged: PropTypes.func, // eslint-disable-line
  onLcmsPageRequest: PropTypes.func,
  setAllCurvesAct: PropTypes.func.isRequired,
  userManualLink: PropTypes.object, // eslint-disable-line
  resetDetectorAct: PropTypes.func.isRequired,
  resetMultiplicityAct: PropTypes.func.isRequired,
  updateDSCMetaDataAct: PropTypes.func.isRequired,
  clearHplcMsStateAct: PropTypes.func.isRequired,
};

LayerInit.defaultProps = {
  onLcmsPageRequest: null,
};

export default connect( // eslint-disable-line
  mapStateToProps, mapDispatchToProps,
)(withStyles(styles)(LayerInit)); // eslint-disable-line
