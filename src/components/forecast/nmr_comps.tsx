/* eslint-disable react/function-component-definition, react/destructuring-assignment */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Select, FormControl, MenuItem,
  TableCell, TableHead, TableRow,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import HighlightOff from '@mui/icons-material/HighlightOff';

import {
  TxtLabel, StatusIcon,
} from './comps';
import { setNmrStatus } from '../../actions/forecast';
import type { RootState } from '../../types/index';

export interface NmrShiftRow {
  atom: number;
  prediction: number | string;
  real: number | string;
  diff: number | string;
  status?: string;
  statusOwner?: string;
}

interface SelectNmrStatusOwnProps {
  idx: number;
  atom: number;
  status?: string;
  identity: string;
}

interface SelectNmrStatusProps extends SelectNmrStatusOwnProps {
  curveIdx: number;
  setNmrStatusAct: typeof setNmrStatus;
}

const baseSelectNmrStatus = ({
  idx, atom, status = '', identity, curveIdx,
  setNmrStatusAct,
}: SelectNmrStatusProps) => {
  const theStatus = ['accept', 'reject'].includes(status) ? status : '';

  return (
    <FormControl>
      <Select
        value={theStatus}
        onChange={(e: SelectChangeEvent<string>) => {
          setNmrStatusAct({
            predictions: {
              idx, atom, identity, value: e.target.value,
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
    setNmrStatusAct: setNmrStatus,
  }, dispatch)
);

const SelectNmrStatus = connect(bssMapStateToProps, bssMapDispatchToProps)(baseSelectNmrStatus);

const numFormat = (input: number | string): string => parseFloat(String(input)).toFixed(2);

const realFormat = (val: number | string, status?: string): string => {
  if (status === 'missing') {
    return '- - -';
  }
  return numFormat(val);
};

const NmrTableHeader = (classes: Record<string, string>): React.ReactElement => (
  <TableHead>
    <TableRow>
      <TableCell>
        {TxtLabel(classes, 'Atom', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Prediction (ppm)', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Real (ppm)', 'txt-prd-table-title')}
      </TableCell>
      <TableCell align="right">
        {TxtLabel(classes, 'Diff (ppm)', 'txt-prd-table-title')}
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

const NmrTableBodyRow = (
  classes: Record<string, string>,
  row: NmrShiftRow,
  idx: number,
): React.ReactElement => (
  <TableRow key={`${idx}-${row.atom}`}>
    <TableCell component="th" scope="row">
      {TxtLabel(classes, row.atom, 'txt-prd-table-content')}
    </TableCell>
    <TableCell align="right">
      {TxtLabel(classes, numFormat(row.prediction), 'txt-prd-table-content')}
    </TableCell>
    <TableCell align="right">
      {
        TxtLabel(
          classes,
          realFormat(row.real, row.status),
          'txt-prd-table-content',
        )
      }
    </TableCell>
    <TableCell align="right">
      {
        TxtLabel(
          classes,
          realFormat(row.diff, row.status),
          'txt-prd-table-content',
        )
      }
    </TableCell>
    <TableCell align="right">
      {StatusIcon(row.status)}
    </TableCell>
    <TableCell align="right">
      <SelectNmrStatus
        idx={idx}
        atom={row.atom}
        status={row.statusOwner}
        identity="Owner"
      />
    </TableCell>
  </TableRow>
);

const SectionReference = (classes: Record<string, string>): React.ReactElement => (
  <div className={classNames(classes.reference)}>
    <p>
      <span>NMR prediction source: </span>
      <a
        href="https://www.ncbi.nlm.nih.gov/pubmed/15464159"
        target="_blank"
        rel="noopener noreferrer"
      >
        nmrshiftdb
      </a>
    </p>
  </div>
);

export {
  NmrTableHeader, NmrTableBodyRow, SectionReference,
};
