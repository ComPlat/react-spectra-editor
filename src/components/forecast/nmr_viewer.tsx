/* eslint-disable react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import type { Dispatch } from 'redux';

import {
  Table, TableBody, Paper, Grid,
} from '@mui/material';

import {
  sectionInput, sectionSvg,
  notToRenderAnalysis,
} from './comps';
import type { InputFuncCb } from './comps';
import {
  NmrTableHeader, NmrTableBodyRow, SectionReference,
} from './nmr_comps';
import type { NmrShiftRow } from './nmr_comps';
import { curvePredictions } from '../../helpers/forecast';
import type { ForecastStateLike, PredictionsShape } from '../../helpers/forecast';
import withStyles from '../../helpers/with_styles';
import type { AnyRecord, RootState, WithStylesProps } from '../../types/index';

const Styles = () => ({
  root: {
    overflowX: 'hidden',
    overflowY: 'auto',
  },
  container: {
    minHeight: '400px',
  },
  svgRoot: {
    margin: '10px 40px 0px 40px',
    height: 'calc(70vh)',
    overflowY: 'hidden',
  },
  tableRoot: {
    margin: '10px 40px 0px 40px',
    maxHeight: 'calc(70vh)',
    overflowY: 'scroll',
  },
  title: {
    textAlign: 'left',
  },
  btn: {
    marginLeft: 40,
  },
  reference: {
    borderTop: '1px solid #cfd8dc',
    margin: '10px 40px 0px 40px',
    padding: 5,
  },
  inputRoot: {
    margin: '10px 40px 0px 40px',
  },
  txtLabel: {
    fontSize: '12px',
  },
  submit: {
    margin: '0 0 0 30px',
    width: 300,
  },
});

const sectionTable = (
  classes: Record<string, string>,
  pds?: PredictionsShape | null,
): React.ReactElement | null => {
  const renderMsg = notToRenderAnalysis(pds);
  if (renderMsg) return renderMsg;

  const dict = pds?.output && pds.output.result && (pds.output.result[0] as AnyRecord | undefined);
  if (!dict) return <div />;
  return (
    <Paper className={classes.tableRoot}>
      <Table className={classes.table} size="small">
        { NmrTableHeader(classes) }
        <TableBody>
          {
            (dict.shifts as NmrShiftRow[])
              .sort((a, b) => a.atom - b.atom)
              .map((row, idx) => NmrTableBodyRow(classes, row, idx))
          }
        </TableBody>
      </Table>
    </Paper>
  );
};

interface NmrViewerOwnProps extends WithStylesProps {
  molecule: string;
  inputCb?: InputFuncCb;
}

interface NmrViewerProps extends NmrViewerOwnProps {
  classes: Record<string, string>;
  forecastSt: ForecastStateLike;
  curveIdx: number;
}

const NmrViewer = ({
  classes, molecule, inputCb = false, forecastSt, curveIdx,
}: NmrViewerProps) => (
  <div className={classNames(classes.root, 'card-forecast-viewer')}>
    <Grid className={classNames(classes.container)} container>
      <Grid item xs={4}>
        <Paper className={classes.svgRoot}>
          { sectionSvg(classes, curvePredictions(forecastSt, curveIdx)) }
        </Paper>
      </Grid>
      <Grid item xs={8}>
        { sectionTable(classes, curvePredictions(forecastSt, curveIdx)) }
      </Grid>
    </Grid>
    { sectionInput(classes, molecule, inputCb) }
    { SectionReference(classes) }
  </div>
);

const mapStateToProps = (state: RootState) => (
  {
    forecastSt: state.forecast as ForecastStateLike,
    curveIdx: state.curve.curveIdx as number,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
  }, dispatch)
);

export default compose<React.ComponentType<NmrViewerOwnProps>>(
  connect(mapStateToProps, mapDispatchToProps),
  withStyles(Styles),
)(NmrViewer);
