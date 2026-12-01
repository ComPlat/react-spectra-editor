/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition, max-len */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';
import { TextField } from '@mui/material';
import AddLocationOutlinedIcon from '@mui/icons-material/AddLocationOutlined';

import { setUiSweepType } from '../../actions/ui';

import { MuButton, commonStyle, focusStyle } from './common';
import { LIST_UI_SWEEP_TYPE } from '../../constants/list_ui';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { setCylicVoltaRef, setCylicVoltaRefFactor } from '../../actions/cyclic_voltammetry';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      field: {
        width: 80,
      },
      txtIcon: {
      },
    },
    commonStyle,
  )
);

const setRef = (
  classes: Record<string, string>,
  cyclicVotaSt: AnyRecord,
  curveIdx: number,
  setCylicVoltaRefFactorAct: typeof setCylicVoltaRefFactor,
) => {
  const { spectraList } = cyclicVotaSt;
  const spectra = spectraList[curveIdx];
  let refFactor = 0.0;
  let hasRefPeaks = false;
  if (spectra) {
    const { shift, hasRefPeak } = spectra;
    const { val } = shift;
    refFactor = val;
    hasRefPeaks = hasRefPeak;
  }
  const onFactorChanged = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    | React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setCylicVoltaRefFactorAct({
    factor: e.target.value,
    curveIdx,
  });
  const onEnterPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      setCylicVoltaRefFactorAct({
        factor: (e.target as HTMLInputElement).value,
        curveIdx,
      });
    }
  };

  return (
    <TextField
      className={classes.field}
      id="intg-factor-name"
      type="number"
      value={refFactor}
      margin="none"
      InputProps={{
        className: classNames(classes.txtInput, 'txtfield-sv-bar-input'),
      }}
      label={<span className={classNames(classes.txtLabel, 'txtfield-sv-bar-label')}>{hasRefPeaks ? 'Ref Value (V)' : 'Shift'}</span>}
      variant="outlined"
      onChange={onFactorChanged}
      onBlur={onFactorChanged}
      onKeyUp={onEnterPress}
    />
  );
};

interface PeckerOwnProps {
  // eslint-disable-next-line react/no-unused-prop-types
  jcampIdx?: unknown;
}

interface PeckerProps extends PeckerOwnProps {
  classes: Record<string, string>;
  layoutSt: string;
  isFocusAddPeckerSt: boolean;
  isFocusRmPeckerSt: boolean;
  setUiSweepTypeAct: typeof setUiSweepType;
  isFocusSetRefSt: boolean;
  cyclicVotaSt: AnyRecord;
  curveSt: AnyRecord;
  setCylicVoltaRefFactorAct: typeof setCylicVoltaRefFactor;
  setCylicVoltaRefAct: typeof setCylicVoltaRef;
}

const Pecker = ({
  classes, layoutSt,
  isFocusAddPeckerSt, isFocusRmPeckerSt,
  setUiSweepTypeAct, curveSt,
  cyclicVotaSt, setCylicVoltaRefFactorAct,
  isFocusSetRefSt, setCylicVoltaRefAct,
}: PeckerProps) => {
  const { curveIdx } = curveSt;
  const onSweepPeckerAdd = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER, curveIdx);
  const onSweepPeckerDELETE = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER, curveIdx);
  const onConfirmSetRef = () => setCylicVoltaRefAct({ jcampIdx: curveIdx });

  const { spectraList } = cyclicVotaSt;
  const spectra = spectraList[curveIdx];
  let hasRefPeaks = false;
  if (spectra) {
    const { hasRefPeak } = spectra;
    hasRefPeaks = hasRefPeak;
  }

  if (Cfg.hidePanelCyclicVolta(layoutSt)) {
    return null;
  }

  return (
    <span className={classes.group} data-testid="Pecker">
      <Tooltip title={<span className="txt-sv-tp">Add Pecker</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusAddPeckerSt, classes),
                'btn-sv-bar-addpecker',
              )
            }
            onClick={onSweepPeckerAdd}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-addpeak')}>
              I
              <sub>λ0</sub>
              +
            </span>
          </MuButton>
        </span>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Remove Pecker</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusRmPeckerSt, classes),
                'btn-sv-bar-rmpecker',
              )
            }
            onClick={onSweepPeckerDELETE}
          >
            <span className={classNames(classes.txt, 'txt-sv-bar-rmpeak')}>
              I
              <sub>λ0</sub>
              -
            </span>
          </MuButton>
        </span>
      </Tooltip>
      {
        setRef(classes, cyclicVotaSt, curveIdx, setCylicVoltaRefFactorAct)
      }
      <Tooltip title={<span className="txt-sv-tp">{hasRefPeaks ? 'Set Reference' : 'Set Shift'}</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isFocusSetRefSt, classes),
                'btn-sv-bar-setref',
              )
            }
            onClick={onConfirmSetRef}
          >
            <AddLocationOutlinedIcon className={classes.icon} />
          </MuButton>
        </span>
      </Tooltip>
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  isFocusAddPeckerSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_ADD_PECKER,
  isFocusRmPeckerSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_RM_PECKER,
  isFocusSetRefSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ANCHOR_SHIFT || state.ui.sweepType === LIST_UI_SWEEP_TYPE.CYCLIC_VOLTA_SET_REF,
  cyclicVotaSt: state.cyclicvolta as AnyRecord,
  curveSt: state.curve as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
    setCylicVoltaRefFactorAct: setCylicVoltaRefFactor,
    setCylicVoltaRefAct: setCylicVoltaRef,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Pecker));
