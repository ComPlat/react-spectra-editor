/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Select, MenuItem, FormControl, InputLabel, Tooltip,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import CloudDoneOutlinedIcon from '@mui/icons-material/CloudDoneOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';

import {
  setScanTarget, resetScanTarget, toggleScanIsAuto,
} from '../../actions/scan';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle } from './common';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      fieldScan: {
        width: 90,
      },
    },
    commonStyle,
  )
);

const restoreIcon = (classes: Record<string, string>, hasEdit: boolean, isEdit: boolean) => (
  hasEdit && isEdit
    ? <HowToRegOutlinedIcon className={classes.icon} />
    : <CloudDoneOutlinedIcon className={classes.icon} />
);

const restoreTp = (hasEdit: boolean, isEdit: boolean): string => (
  hasEdit && isEdit ? 'User Defined Scan' : 'Auto Picked Scan'
);

const btnRestore = (
  classes: Record<string, string>,
  hasEdit: boolean,
  isEdit: boolean,
  toggleEditAct: typeof toggleScanIsAuto,
) => (
  <Tooltip title={<span className="txt-sv-tp">{restoreTp(hasEdit, isEdit)}</span>}>
    <span>
      <MuButton
        className={
          classNames(
            'btn-sv-bar-scanrst',
          )
        }
        disabled={!hasEdit}
        onClick={toggleEditAct}
      >
        { restoreIcon(classes, hasEdit, isEdit) }
      </MuButton>
    </span>
  </Tooltip>
);

const btnRrfresh = (
  classes: Record<string, string>,
  disabled: boolean,
  refreshAct: typeof resetScanTarget,
) => (
  <Tooltip title={<span className="txt-sv-tp">Refresh Scan</span>}>
    <span>
      <MuButton
        className={
          classNames(
            'btn-sv-bar-scanrfs',
          )
        }
        disabled={disabled}
        onClick={refreshAct}
      >
        <RefreshOutlinedIcon className={classes.icon} />
      </MuButton>
    </span>
  </Tooltip>
);

const scanSelect = (
  classes: Record<string, string>,
  feature: AnyRecord,
  scanSt: AnyRecord,
  onChange: (e: SelectChangeEvent<number>) => void,
) => {
  const { target, count } = scanSt;
  if (!count) return null;
  const range = [...Array(count + 1).keys()].slice(1);
  const content = range.map((num) => (
    <MenuItem value={num} key={num}>
      <span className={classNames(classes.txtOpt, 'option-sv-bar-scan')}>
        { `scan ${num}` }
      </span>
    </MenuItem>
  ));

  const defaultValue = scanSt.isAuto || !feature.scanEditTarget
    ? feature.scanAutoTarget
    : feature.scanEditTarget;
  const selValue = target || defaultValue || 1;

  return (
    <FormControl
      className={classNames(classes.fieldScan)}
      variant="outlined"
    >
      <InputLabel id="select-scan-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Current Scan
      </InputLabel>
      <Select
        labelId="select-scan-label"
        label="Current Scan"
        value={selValue}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-scan')}
      >
        { content }
      </Select>
    </FormControl>
  );
};

interface ScanOwnProps {
  feature: AnyRecord;
  hasEdit: boolean;
}

interface ScanProps extends ScanOwnProps {
  classes: Record<string, string>;
  layoutSt: string;
  scanSt: AnyRecord;
  setScanTargetAct: typeof setScanTarget;
  resetScanTargetAct: typeof resetScanTarget;
  toggleScanIsAutoAct: typeof toggleScanIsAuto;
}

const Scan = ({
  classes, feature, hasEdit, layoutSt, scanSt,
  setScanTargetAct, resetScanTargetAct, toggleScanIsAutoAct,
}: ScanProps) => {
  const isMs = ['MS'].indexOf(layoutSt) >= 0;
  if (!isMs) return null;

  const onChange = (e: SelectChangeEvent<number>) => setScanTargetAct(e.target.value);

  return (
    <span>
      {
        scanSelect(
          classes, feature, scanSt, onChange,
        )
      }
      {
        btnRrfresh(
          classes, false, resetScanTargetAct,
        )
      }
      {
        btnRestore(
          classes, hasEdit, !scanSt.isAuto, toggleScanIsAutoAct,
        )
      }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  scanSt: state.scan as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setScanTargetAct: setScanTarget,
    resetScanTargetAct: resetScanTarget,
    toggleScanIsAutoAct: toggleScanIsAuto,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Scan));
