/* eslint-disable react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Accordion, AccordionSummary, Divider, Typography,
  Table, TableBody, TableCell, TableHead, TableRow,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { Convert2Peak } from '../../helpers/chem';

import { rmFromPosList, rmFromNegList } from '../../actions/edit_peak';
import Format from '../../helpers/format';
import withStyles from '../../helpers/with_styles';
import type {
  AnyRecord, RootState, StylesOrCreator, WithStylesProps,
} from '../../types/index';

const styles: StylesOrCreator = (theme) => ({
  chip: {
    margin: '1px 0 1px 0',
  },
  panel: {
    backgroundColor: '#eee',
    display: 'table-row',
  },
  panelSummary: {
    backgroundColor: '#eee',
    height: 32,
  },
  txtBadge: {
  },
  // As in info.js: `panels` scrolls vertically, the detail only sideways.
  panelDetail: {
    backgroundColor: '#fff',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
  },
  tRowHeadPos: {
    backgroundColor: '#999',
    height: 32,
  },
  tRowHeadNeg: {
    backgroundColor: '#999',
    height: 32,
  },
  tTxtHead: {
    color: 'white',
    padding: '5px 5px 5px 5px',
  },
  tTxtHeadXY: {
    color: 'white',
    padding: '4px 0 4px 90px',
  },
  tTxt: {
    padding: '4px 0 4px 0',
  },
  tRow: {
    height: 28,
    '&:nth-of-type(even)': {
      backgroundColor: theme.palette ? theme.palette.background.default : '#d3d3d3',
    },
  },
  rmBtn: {
    color: 'red',
    '&:hover': {
      borderRadius: 12,
      backgroundColor: 'red',
      color: 'white',
    },
  },
});

interface PeakPoint {
  x: number;
  y: number;
}

const createData = (
  classes: Record<string, string>,
  idx: number,
  x: number,
  y: number,
  cb: () => void,
  digits: number,
) => (
  {
    idx: idx + 1,
    x: x.toFixed(digits),
    y,
    rmBtn: <HighlightOffIcon onClick={cb} className={classes.rmBtn} />,
  }
);

const peakList = (
  peaks: PeakPoint[],
  digits: number,
  cbAct: typeof rmFromPosList,
  classes: Record<string, string>,
  isPos: boolean,
) => {
  const rows = peaks.map((pp, idx) => {
    const onDelete = () => cbAct(pp);
    return createData(classes, idx, pp.x, pp.y, onDelete, digits);
  });

  const rowKlass = isPos ? classes.tRowHeadPos : classes.tRowHeadNeg;
  const headTxt = isPos ? 'P+' : 'P-';

  return (
    <Table className={classes.table}>
      <TableHead>
        <TableRow className={rowKlass}>
          <TableCell align="right" className={classNames(classes.tTxtHead, 'txt-sv-panel-head')}><i>{ headTxt }</i></TableCell>
          <TableCell align="right" className={classNames(classes.tTxtHeadXY, 'txt-sv-panel-head')}>X</TableCell>
          <TableCell align="right" className={classNames(classes.tTxtHeadXY, 'txt-sv-panel-head')}>Y</TableCell>
          <TableCell align="right" className={classNames(classes.tTxtHead, 'txt-sv-panel-head')}>-</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.idx} className={classes.tRow} hover>
            <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>{row.idx}</TableCell>
            <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>{row.x}</TableCell>
            <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>{row.y.toExponential(2)}</TableCell>
            <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>{row.rmBtn}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

interface PeakPanelOwnProps extends WithStylesProps {
  expand: boolean;
  onExapnd: (event: React.SyntheticEvent, expanded: boolean) => void;
}

interface PeakPanelProps extends PeakPanelOwnProps {
  classes: Record<string, string>;
  editPeakSt: AnyRecord;
  layoutSt: string;
  rmFromPosListAct: typeof rmFromPosList;
  // eslint-disable-next-line react/no-unused-prop-types
  rmFromNegListAct?: typeof rmFromNegList;
  curveSt: AnyRecord;
}

const convert2PeakSingle = Convert2Peak as (
  feature: AnyRecord | undefined | null,
) => PeakPoint[];

const PeakPanel = ({
  editPeakSt, layoutSt, classes, expand, onExapnd,
  rmFromPosListAct, curveSt,
}: PeakPanelProps) => {
  const { curveIdx, listCurves } = curveSt;
  const { peaks } = editPeakSt;
  if (curveIdx >= peaks.length) {
    return null;
  }
  const selectedEditPeaks = peaks[curveIdx];
  if (!selectedEditPeaks) {
    return null;
  }
  const { pos, neg } = selectedEditPeaks;

  const selectedCurve = listCurves[curveIdx];
  if (!selectedCurve) {
    return null;
  }
  const { feature } = selectedCurve;
  const currentPeakOfCurve = convert2PeakSingle(feature);
  const filteredArray = currentPeakOfCurve.filter((element) => neg.includes(element));

  const peaksData: PeakPoint[] = ([] as PeakPoint[]).concat(filteredArray).concat(pos);

  const digits = Format.isEmWaveLayout(layoutSt) ? 0 : 4;

  return (
    <Accordion
      data-testid="PeaksPanelInfo"
      expanded={expand}
      onChange={onExapnd}
      disableGutters
      sx={{
        '&.MuiAccordion-root.Mui-expanded': { margin: 0 },
        '&:before': { display: 'none' },
      }}
      TransitionProps={{ unmountOnExit: true }} // increase Accordion performance
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        className={classNames(classes.panelSummary)}
      >
        <Typography className="txt-panel-header">
          <span className={classNames(classes.txtBadge, 'txt-sv-panel-title')}>
            Peaks
          </span>
        </Typography>
      </AccordionSummary>
      <Divider />
      <div className={classNames(classes.panelDetail)}>
        { peakList(peaksData, digits, rmFromPosListAct, classes, true) }
        {/* { peakList(neg, digits, rmFromNegListAct, classes, false) } */}
      </div>
    </Accordion>
  );
};

const mapStateToProps = (state: RootState) => (
  {
    editPeakSt: state.editPeak.present as AnyRecord,
    layoutSt: state.layout as string,
    curveSt: state.curve as AnyRecord,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    rmFromPosListAct: rmFromPosList,
    rmFromNegListAct: rmFromNegList,
  }, dispatch)
);

export default connect( // eslint-disable-line
  mapStateToProps, mapDispatchToProps,
)(withStyles(styles)(PeakPanel)); // eslint-disable-line
