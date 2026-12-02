/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  TextField, InputAdornment, Tooltip, FormControl, InputLabel,
} from '@mui/material';
import CloudDoneOutlinedIcon from '@mui/icons-material/CloudDoneOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';

import Cfg from '../../helpers/cfg';
import Format from '../../helpers/format';
import withStyles from '../../helpers/with_styles';
import {
  updateThresholdValue, resetThresholdValue, toggleThresholdIsEdit,
} from '../../actions/threshold';
import { MuButton, commonStyle } from './common';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      field: {
        width: 110,
      },
      txtIcon: {
      },
    },
    commonStyle,
  )
);

const txtPercent = () => (
  <InputAdornment position="end">
    <span className="txt-percent">
      %
    </span>
  </InputAdornment>
);

const setThreshold = (
  classes: Record<string, string>,
  thresVal: unknown,
  updateThresholdValueAct: typeof updateThresholdValue,
  curveSt: AnyRecord,
) => {
  const { curveIdx } = curveSt;
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (
    updateThresholdValueAct({ value: e.target.value, curveIdx })
  );
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => (
    updateThresholdValueAct({ value: e.target.value, curveIdx })
  );
  const onEnterPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      updateThresholdValueAct({ value: (e.target as HTMLInputElement).value, curveIdx });
    }
  };

  return (
    <FormControl variant="outlined">
      <InputLabel className={classNames(classes.txtLabelTopInput)}>Threshold</InputLabel>
      <TextField
        className={classes.field}
        id="outlined-name"
        placeholder="N.A."
        type="number"
        value={thresVal || 0.01}
        margin="none"
        InputProps={{
          endAdornment: txtPercent(),
          className: classNames(classes.txtInput, 'txtfield-sv-bar-input'),
          inputProps: { min: 0.01 },
        }}
        onChange={onChange}
        onBlur={onBlur}
        onKeyPress={onEnterPress}
        variant="outlined"
      />
    </FormControl>
  );
};

const restoreIcon = (classes: Record<string, string>, hasEdit: boolean, isEdit: boolean) => (
  hasEdit && isEdit
    ? <HowToRegOutlinedIcon className={classes.icon} />
    : <CloudDoneOutlinedIcon className={classes.icon} />
);

const restoreTp = (hasEdit: boolean, isEdit: boolean): string => (
  hasEdit && isEdit ? 'User Defined Threshold' : 'Auto Picked Threshold'
);

interface ThresholdOwnProps {
  feature: AnyRecord;
  hasEdit: boolean;
}

interface ThresholdProps extends ThresholdOwnProps {
  classes: Record<string, string>;
  hideThresSt: boolean;
  isEditSt: boolean;
  thresValSt: number;
  curveSt: AnyRecord;
  updateThresholdValueAct: typeof updateThresholdValue;
  resetThresholdValueAct: typeof resetThresholdValue;
  toggleThresholdIsEditAct: typeof toggleThresholdIsEdit;
  hplcMsSt: AnyRecord;
  layoutSt?: string;
}

const Threshold = ({
  classes, feature, hasEdit,
  hideThresSt, thresValSt, isEditSt, curveSt, hplcMsSt, layoutSt = undefined,
  updateThresholdValueAct, resetThresholdValueAct, toggleThresholdIsEditAct,
}: ThresholdProps) => {
  const isLcMs = Format.isLCMsLayout(layoutSt);
  let thresVal: unknown;
  if (isLcMs) {
    thresVal = hplcMsSt?.threshold?.value != null
      ? hplcMsSt.threshold.value
      : (feature?.thresRef ?? thresValSt ?? 5);
  } else {
    thresVal = thresValSt || (feature ? feature.thresRef : hplcMsSt?.threshold?.value);
  }
  // Both buttons act on the curve the toolbar shows.
  const { curveIdx } = curveSt;
  const onResetThreshold = () => resetThresholdValueAct({ value: false, curveIdx });
  const onToggleThresholdIsEdit = () => toggleThresholdIsEditAct({ curveIdx });

  return (
    <span className={classes.groupRight}>
      { setThreshold(classes, thresVal, updateThresholdValueAct, curveSt) }
      <Tooltip title={<span className="txt-sv-tp">Restore Threshold</span>}>
        <span>
          <MuButton
            className={
              classNames(
                'btn-sv-bar-thresref',
              )
            }
            disabled={Cfg.btnCmdThres(thresVal)}
            onClick={onResetThreshold}
          >
            <RefreshOutlinedIcon className={classes.icon} />
          </MuButton>
        </span>
      </Tooltip>
      {
        hideThresSt
          ? null
          : (
            <Tooltip title={<span className="txt-sv-tp">{restoreTp(hasEdit, isEditSt)}</span>}>
              <span>
                <MuButton
                  className={
                    classNames(
                      'btn-sv-bar-thresrst',
                    )
                  }
                  disabled={Cfg.btnCmdThres(thresVal)}
                  onClick={onToggleThresholdIsEdit}
                >
                  { restoreIcon(classes, hasEdit, isEditSt) }
                </MuButton>
              </span>
            </Tooltip>
          )
      }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  hideThresSt: Cfg.hideCmdThres(state.layout),
  isEditSt: state.threshold.list[state.curve.curveIdx].isEdit as boolean,
  thresValSt: parseFloat(state.threshold.list[state.curve.curveIdx].value) || 0,
  curveSt: state.curve as AnyRecord,
  hplcMsSt: state.hplcMs as AnyRecord,
  layoutSt: state.layout as string | undefined,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    updateThresholdValueAct: updateThresholdValue,
    resetThresholdValueAct: resetThresholdValue,
    toggleThresholdIsEditAct: toggleThresholdIsEdit,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Threshold));
