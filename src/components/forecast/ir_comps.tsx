/* eslint-disable react/function-component-definition, function-paren-newline */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import {
  Select, FormControl, MenuItem,
  TableCell, TableHead, TableRow,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import HighlightOff from '@mui/icons-material/HighlightOff';

import {
  TxtLabel, StatusIcon, ConfidenceLabel,
} from './comps';
import { setIrStatus } from '../../actions/forecast';
import type { RootState } from '../../types/index';
// import SmaToSvg from '../common/chem';

export interface IrFgRow {
  name?: string;
  sma: string;
  confidence?: number;
  status?: string;
  statusOwner?: string;
}

interface SelectIrStatusOwnProps {
  sma: string;
  status?: string;
  identity: string;
}

interface SelectIrStatusProps extends SelectIrStatusOwnProps {
  curveIdx: number;
  setIrStatusAct: typeof setIrStatus;
}

const baseSelectIrStatus = ({
  sma, status = '', identity, curveIdx,
  setIrStatusAct,
}: SelectIrStatusProps) => {
  const theStatus = ['accept', 'reject'].includes(status) ? status : '';

  return (
    <FormControl>
      <Select
        value={theStatus}
        onChange={(e: SelectChangeEvent<string>) => {
          setIrStatusAct({
            predictions: {
              sma, identity, value: e.target.value,
            },
            svgs: [],
            curveIdx,
          });
        }}
      >
        <MenuItem value="accept">
          <CheckCircleOutline style={{ color: '#4caf50' }} />
        </MenuItem>
        <MenuItem value="reject">
          <HighlightOff style={{ color: '#e91e63' }} />
        </MenuItem>
        <MenuItem value="">
          <span />
        </MenuItem>
      </Select>
    </FormControl>
  );
};

const bssMapStateToProps = (state: RootState) => (
  {
    curveIdx: state.curve.curveIdx as number,
  }
);

const bssMapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setIrStatusAct: setIrStatus,
  }, dispatch)
);

const SelectIrStatus = connect(
  bssMapStateToProps, bssMapDispatchToProps,
)(baseSelectIrStatus);

const IrTableHeader = (classes: Record<string, string>): React.ReactElement => (
  <TableHead>
    <TableRow>
      <TableCell />
      <TableCell align="left">
        {TxtLabel(classes, 'FG SMARTS', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Machine Confidence', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Machine', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Owner', 'txt-prd-table-title')}
      </TableCell>
    </TableRow>
  </TableHead>
);

const colorStyles: React.CSSProperties[] = [
  { backgroundColor: '#FFFF00' },
  { backgroundColor: '#87CEFA' },
  { backgroundColor: '#FFB6C1' },
  { backgroundColor: '#00FF00' },
  { backgroundColor: '#E6E6FA' },
  { backgroundColor: '#FFD700' },
  { backgroundColor: '#F0FFFF' },
  { backgroundColor: '#F5F5DC' },
];

const colorLabel = (
  classes: Record<string, string>,
  idx: number,
  extClsName = 'txt-label',
): React.ReactElement => {
  const style: React.CSSProperties = {
    ...colorStyles[idx % 8],
    width: 20,
    borderRadius: 20,
    textAlign: 'center',
  };

  return (
    <div
      style={style}
    >
      <span
        className={classNames(classes.txtLabel, extClsName)}
      >
        { idx + 1 }
      </span>
    </div>
  );
};

const IrTableBodyRow = (
  classes: Record<string, string>,
  idx: number,
  fg: IrFgRow,
): React.ReactElement => (
  <TableRow key={`${idx}-${fg.name}`}>
    <TableCell component="th" scope="row">
      {colorLabel(classes, idx)}
    </TableCell>
    <TableCell align="left">
      {TxtLabel(classes, fg.sma, 'txt-prd-table-content')}
    </TableCell>
    <TableCell align="right">
      {
        ConfidenceLabel(
          classes, fg.confidence, 'txt-prd-table-content',
        )
      }
    </TableCell>
    <TableCell align="right">
      {StatusIcon(fg.status)}
    </TableCell>
    <TableCell align="right">
      <SelectIrStatus
        sma={fg.sma}
        status={fg.statusOwner}
        identity="Owner"
      />
    </TableCell>
  </TableRow>
);

export {
  IrTableHeader, IrTableBodyRow,
};
