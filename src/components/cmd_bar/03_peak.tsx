/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition, max-len */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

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
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface PeakOwnProps {
  feature: AnyRecord;
  // eslint-disable-next-line react/no-unused-prop-types
  jcampIdx?: unknown;
}

interface PeakProps extends PeakOwnProps {
  classes: Record<string, string>;
  isFocusAddPeakSt: boolean;
  disableAddPeakSt: boolean;
  isFocusRmPeakSt: boolean;
  disableRmPeakSt: boolean;
  isFocusSetRefSt: boolean;
  disableSetRefSt: boolean;
  setUiSweepTypeAct: typeof setUiSweepType;
  isHandleMaxAndMinPeaksSt: boolean;
  cyclicVoltaState: AnyRecord;
  curveSt: AnyRecord;
  clearAllPeaksAct: typeof clearAllPeaks;
  // eslint-disable-next-line react/no-unused-prop-types
  editPeakSt: AnyRecord;
  thresSt: { value: number | boolean; [key: string]: any };
  layoutSt: string;
  shiftSt: AnyRecord;
  clearAllPeaksHplcMsAct: typeof clearAllPeaksHplcMs;
}

const Peak = ({
  classes, setUiSweepTypeAct,
  isFocusAddPeakSt, disableAddPeakSt,
  isFocusRmPeakSt, disableRmPeakSt,
  isFocusSetRefSt, disableSetRefSt,
  isHandleMaxAndMinPeaksSt,
  cyclicVoltaState, curveSt,
  clearAllPeaksAct, feature,
  thresSt, shiftSt, layoutSt, clearAllPeaksHplcMsAct,
}: PeakProps) => {
  let onSweepPeakAdd: () => void = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_ADD);
  };
  let onSweepPeakDelete: () => void = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.PEAK_DELETE);
  };
  let onSweepAnchorShift: () => void = () => {
    setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT);
  };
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
        onSweepPeakAdd = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK, curveIdx);
        };
        onSweepPeakDelete = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK, curveIdx);
        };
      } else {
        onSweepPeakAdd = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK, curveIdx);
        };
        onSweepPeakDelete = () => {
          setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK, curveIdx);
        };
      }
      onSweepAnchorShift = () => {
        setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF, curveIdx);
      };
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

const mapStateToProps = (state: RootState) => ({
  isFocusAddPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_ADD || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_MIN_PEAK,
  disableAddPeakSt: Cfg.btnCmdAddPeak(state.layout),
  isFocusRmPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_DELETE || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MAX_PEAK || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_MIN_PEAK,
  disableRmPeakSt: Cfg.btnCmdRmPeak(state.layout),
  isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
  disableSetRefSt: Cfg.btnCmdSetRef(state.layout),
  isHandleMaxAndMinPeaksSt: !Cfg.hidePanelCyclicVolta(state.layout),
  cyclicVoltaState: state.cyclicvolta as AnyRecord,
  curveSt: state.curve as AnyRecord,
  editPeakSt: state.editPeak.present as AnyRecord,
  thresSt: state.threshold.list[state.curve.curveIdx] as {
    value: number | boolean;
    [key: string]: any;
  },
  layoutSt: state.layout as string,
  shiftSt: state.shift as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
    clearAllPeaksAct: clearAllPeaks,
    clearAllPeaksHplcMsAct: clearAllPeaksHplcMs,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Peak));
