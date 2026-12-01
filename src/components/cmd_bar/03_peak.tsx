/* eslint-disable prefer-object-spread, function-paren-newline, no-unused-vars,
react/function-component-definition, react/require-default-props, max-len,
react/no-unused-prop-types */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import classNames from 'classnames';
import PropTypes from 'prop-types';

import Tooltip from '@mui/material/Tooltip';
import AddLocationOutlinedIcon from '@mui/icons-material/AddLocationOutlined';

import { setUiSweepType } from '../../actions/ui';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle, focusStyle } from './common';
import { LIST_UI_SWEEP_TYPE } from '../../constants/list_ui';
import TriBtn from './tri_btn';
import { clearAllPeaks } from '../../actions/edit_peak';
import { extractAutoPeaks } from '../../helpers/extractPeaksEdit';
import { clearAllPeaksHplcMs } from '../../actions/hplc_ms';
import { LIST_LAYOUT } from '../../constants/list_layout';

const styles = () => (
  Object.assign(
    {},
    commonStyle,
  )
);

const Peak = ({
  classes, setUiSweepTypeAct,
  isFocusAddPeakSt, disableAddPeakSt,
  isFocusRmPeakSt, disableRmPeakSt,
  isFocusSetRefSt, disableSetRefSt,
  isHandleMaxAndMinPeaksSt,
  cyclicVoltaState, curveSt,
  clearAllPeaksAct, feature,
  editPeakSt, thresSt, shiftSt, layoutSt, clearAllPeaksHplcMsAct,
}) => {
  let onSweepPeakAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_ADD);
  let onSweepPeakDelete = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_DELETE);
  let onSweepAnchorShift = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT);
  const { curveIdx } = curveSt;
  const onClearAll = () => {
    if (layoutSt === LIST_LAYOUT.LC_MS) {
      clearAllPeaksHplcMsAct();
    } else {
      const dataPeaks = extractAutoPeaks(feature, thresSt, shiftSt, layoutSt, curveIdx);
      clearAllPeaksAct({ curveIdx, dataPeaks });
    }
  };
  const showAddPeak = !disableAddPeakSt;
  const showRmPeak = !disableRmPeakSt;
  const showSetRef = !disableSetRefSt;
  const showClearAll = !disableRmPeakSt;

  if (!showAddPeak && !showRmPeak && !showSetRef && !showClearAll) {
    return null;
  }

  if (isHandleMaxAndMinPeaksSt) {
    const { spectraList } = cyclicVoltaState;
    const spectra = spectraList[curveIdx];
    if (spectra) {
      const { isWorkMaxPeak } = spectra;
      if (isWorkMaxPeak) {
        onSweepPeakAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK, curveIdx);
        onSweepPeakDelete = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK, curveIdx);
      } else {
        onSweepPeakAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK, curveIdx);
        onSweepPeakDelete = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK, curveIdx);
      }
      onSweepAnchorShift = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF, curveIdx);
    }
  }

  return (
    <span className={classes.group} data-testid="Peak">
      {
        showAddPeak ? (
          <Tooltip title={<span className="txt-sv-tp">Add Peak</span>}>
            <span>
              <MuButton
                className={
                  classNames(
                    focusStyle(isFocusAddPeakSt, classes),
                    'btn-sv-bar-addpeak',
                  )
                }
                onClick={onSweepPeakAdd}
              >
                <span className={classNames(classes.txt, 'txt-sv-bar-addpeak')}>P+</span>
              </MuButton>
            </span>
          </Tooltip>
        ) : null
      }
      {
        showRmPeak ? (
          <Tooltip title={<span className="txt-sv-tp">Remove Peak</span>}>
            <span>
              <MuButton
                className={
                  classNames(
                    focusStyle(isFocusRmPeakSt, classes),
                    'btn-sv-bar-rmpeak',
                  )
                }
                onClick={onSweepPeakDelete}
              >
                <span className={classNames(classes.txt, 'txt-sv-bar-rmpeak')}>P-</span>
              </MuButton>
            </span>
          </Tooltip>
        ) : null
      }
      {
        showClearAll ? (
          <TriBtn
            content={{ tp: 'Clear All Peaks' }}
            cb={onClearAll}
            isClearAllDisabled={false}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-rmallpeaks')}>P</span>
            <span className={classNames(classes.txt, classes.txtIcon, 'txt-sv-bar-rmallpeaks')}>x</span>
          </TriBtn>
        ) : null
      }
      {
        showSetRef ? (
          <Tooltip title={<span className="txt-sv-tp">Set Reference</span>}>
            <span>
              <MuButton
                className={
                  classNames(
                    focusStyle(isFocusSetRefSt, classes),
                    'btn-sv-bar-setref',
                  )
                }
                onClick={onSweepAnchorShift}
              >
                <AddLocationOutlinedIcon className={classes.icon} />
              </MuButton>
            </span>
          </Tooltip>
        ) : null
      }
    </span>
  );
};

const mapStateToProps = (state, props) => ( // eslint-disable-line
  {
    isFocusAddPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_ADD || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK,
    disableAddPeakSt: Cfg.btnCmdAddPeak(state.layout),
    isFocusRmPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_DELETE || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK,
    disableRmPeakSt: Cfg.btnCmdRmPeak(state.layout),
    isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
    disableSetRefSt: Cfg.btnCmdSetRef(state.layout),
    isHandleMaxAndMinPeaksSt: !Cfg.hidePanelCyclicVolta(state.layout),
    cyclicVoltaState: state.cyclicvolta,
    curveSt: state.curve,
    editPeakSt: state.editPeak.present,
    thresSt: state.threshold.list[state.curve.curveIdx],
    layoutSt: state.layout,
    shiftSt: state.shift,
  }
);

const mapDispatchToProps = (dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
    clearAllPeaksAct: clearAllPeaks,
    clearAllPeaksHplcMsAct: clearAllPeaksHplcMs,
  }, dispatch)
);

Peak.propTypes = {
  classes: PropTypes.object.isRequired,
  isFocusAddPeakSt: PropTypes.bool.isRequired,
  disableAddPeakSt: PropTypes.bool.isRequired,
  isFocusRmPeakSt: PropTypes.bool.isRequired,
  disableRmPeakSt: PropTypes.bool.isRequired,
  isFocusSetRefSt: PropTypes.bool.isRequired,
  disableSetRefSt: PropTypes.bool.isRequired,
  setUiSweepTypeAct: PropTypes.func.isRequired,
  isHandleMaxAndMinPeaksSt: PropTypes.bool.isRequired,
  cyclicVoltaState: PropTypes.object.isRequired,
  curveSt: PropTypes.object.isRequired,
  clearAllPeaksAct: PropTypes.func.isRequired,
  feature: PropTypes.object.isRequired,
  editPeakSt: PropTypes.object.isRequired,
  thresSt: PropTypes.object.isRequired,
  layoutSt: PropTypes.string.isRequired,
  shiftSt: PropTypes.object.isRequired,
  clearAllPeaksHplcMsAct: PropTypes.func.isRequired,
};

export default compose(
  connect(mapStateToProps, mapDispatchToProps),
  withStyles(styles),
)(Peak);
