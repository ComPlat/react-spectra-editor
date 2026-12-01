/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition, react/require-default-props, max-len,
react/no-unused-prop-types */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import classNames from 'classnames';
import PropTypes from 'prop-types';

import Tooltip from '@mui/material/Tooltip';

import { setUiSweepType } from '../../actions/ui';
import { clearMpyAll } from '../../actions/multiplicity';
import {
  LIST_UI_SWEEP_TYPE,
} from '../../constants/list_ui';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import TriBtn from './tri_btn';
import { MuButton, commonStyle, focusStyle } from './common';

const styles = () => (
  Object.assign(
    {},
    commonStyle,
  )
);

const Multiplicity = ({
  classes, isFocusAddMpySt, disableAddMpySt, isFocusRmMpySt,
  isFocusAddPeakSt, isFocusRmPeakSt, disableMpyPeakSt,
  setUiSweepTypeAct, clearMpyAllAct, curveSt, multiplicitySt,
}) => {
  const onSweepMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD);
  const onOneMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM);
  const onPeakMutAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD);
  const onPeakMutRm = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM);
  const { curveIdx } = curveSt;
  // Send the cleared multiplets' ranges so their integrations (added together
  // with them by J+) are removed too, like J- does for a single multiplet.
  const onClearAll = () => {
    const stack = multiplicitySt?.multiplicities?.[curveIdx]?.stack || [];
    const xExtents = stack.map((m) => m.xExtent).filter(Boolean);
    clearMpyAllAct({ curveIdx, xExtents });
  };

  if (disableAddMpySt) {
    return null;
  }

  return (
    <span className={classes.group}>
      <Tooltip title={<span className="txt-sv-tp">Add Multiplicity</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusAddMpySt, classes),
                'btn-sv-bar-addmpy',
              )
            }
            onClick={onSweepMutAdd}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-addmpy')}>J+</span>
          </MuButton>
        </span>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Remove Multiplicity</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusRmMpySt, classes),
                'btn-sv-bar-rmmpy',
              )
            }
            onClick={onOneMutAdd}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-rmmpy')}>J-</span>
          </MuButton>
        </span>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Add Peak for Multiplicity</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusAddPeakSt, classes),
                'btn-sv-bar-addpeakmpy',
              )
            }
            disabled={disableMpyPeakSt}
            onClick={onPeakMutAdd}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-addpeakmpy')}>JP+</span>
          </MuButton>
        </span>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Remove Peak for Multiplicity</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusRmPeakSt, classes),
                'btn-sv-bar-rmpeakmpy',
              )
            }
            disabled={disableMpyPeakSt}
            onClick={onPeakMutRm}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-rmpeakmpy')}>JP-</span>
          </MuButton>
        </span>
      </Tooltip>
      <TriBtn
        content={{ tp: 'Clear All Multiplicity' }}
        cb={onClearAll}
        isClearAllDisabled={false}
      >
        <span className={classNames(classes.txt, 'txt-sv-bar-rmallmpy')}>Jx</span>
      </TriBtn>
    </span>
  );
};

const mapStateToProps = (state, props) => ( // eslint-disable-line
  {
    isFocusAddMpySt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_SWEEP_ADD,
    disableAddMpySt: Cfg.btnCmdMpy(state.layout),
    isFocusRmMpySt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_ONE_RM,
    disableRmMpySt: Cfg.btnCmdMpy(state.layout),
    isFocusAddPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_ADD,
    isFocusRmPeakSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.MULTIPLICITY_PEAK_RM,
    disableMpyPeakSt: Cfg.btnCmdMpyPeak(state.layout, state.multiplicity.present, state.curve.curveIdx),
    curveSt: state.curve,
    multiplicitySt: state.multiplicity.present,
  }
);

const mapDispatchToProps = (dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
    clearMpyAllAct: clearMpyAll,
  }, dispatch)
);

Multiplicity.propTypes = {
  classes: PropTypes.object.isRequired,
  isFocusAddMpySt: PropTypes.bool.isRequired,
  disableAddMpySt: PropTypes.bool.isRequired,
  isFocusRmMpySt: PropTypes.bool.isRequired,
  disableRmMpySt: PropTypes.bool.isRequired,
  isFocusAddPeakSt: PropTypes.bool.isRequired,
  isFocusRmPeakSt: PropTypes.bool.isRequired,
  disableMpyPeakSt: PropTypes.bool.isRequired,
  setUiSweepTypeAct: PropTypes.func.isRequired,
  clearMpyAllAct: PropTypes.func.isRequired,
  curveSt: PropTypes.object.isRequired,
  multiplicitySt: PropTypes.object.isRequired,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Multiplicity));
