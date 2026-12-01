/* eslint-disable function-paren-newline,
function-call-argument-newline, react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Accordion, AccordionSummary, Divider, Typography,
  Table, TableBody, TableCell, TableRow, Checkbox,
  Button, Tooltip,
} from '@mui/material';
import type { CheckboxProps } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';

import {
  rmMpyPeakByPanel, clickMpyOne, resetMpyOne,
} from '../../actions/multiplicity';
import MpySelect from './multiplicity_select';
import MpyCoupling from './multiplicity_coupling';
import { calcMpyCenter, calcMpyJStr } from '../../helpers/multiplicity_calc';
import type { MultiplicityPeak } from '../../helpers/multiplicity_calc';
import withStyles from '../../helpers/with_styles';
import type {
  AnyRecord, RootState, StylesOrCreator, WithStylesProps,
} from '../../types/index';

const styles: StylesOrCreator = (theme) => ({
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
    backgroundColor: '#2196f3',
    height: 32,
  },
  tRowHeadNeg: {
    backgroundColor: '#fa004f',
    height: 32,
  },
  tTxtHead: {
    color: 'white',
    padding: '4px 0 4px 5px',
  },
  tTxtHeadXY: {
    color: 'white',
    padding: '4px 0 4px 90px',
  },
  tTxt: {
    padding: 0,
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
  moCard: {
    textAlign: 'left',
  },
  moCardHead: {
    backgroundColor: '#999',
    color: 'white',
  },
  moExtId: {
    border: '2px solid white',
    borderRadius: 12,
    color: 'white',
    margin: '0 5px 0 5px',
    padding: '0 5px 0 5px',
  },
  moExtTxt: {
    margin: '0 5px 0 5x',
    fontSize: '0.8rem',
    fontFamily: 'Helvetica',
  },
  moSelect: {
    margin: '0 5x 0 5px',
    fontSize: '0.8rem',
    fontFamily: 'Helvetica',
  },
  moCBox: {
    marginLeft: 24,
    padding: '4px 0 4px 4px',
  },
  btnRf: {
    color: '#fff',
    float: 'right',
    minWidth: 40,
    right: 15,
  },
});

const cBoxStyle = () => ({
  root: {
    color: 'white',
    '&.Mui-checked': {
      color: 'white',
    },
  },
  checked: {},
});
const MUCheckbox = withStyles(cBoxStyle)(
  Checkbox as React.ComponentType<CheckboxProps & WithStylesProps>,
);

interface MpyRowData {
  idx: number;
  xExtent: AnyRecord;
  onClick: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRefresh: () => void;
  peaks: MultiplicityPeak[];
  center: number;
  jStr: string;
  mpyType: string;
  isCheck: boolean;
}

const createData = (
  idx: number,
  xExtent: AnyRecord,
  peaks: MultiplicityPeak[],
  shift: number,
  smExtext: AnyRecord | false,
  mpyType: string,
  js: number[] | unknown,
  onClick: (e: React.ChangeEvent<HTMLInputElement>) => void,
  onRefresh: () => void,
): MpyRowData => (
  {
    idx: idx + 1,
    xExtent,
    onClick,
    onRefresh,
    peaks,
    center: calcMpyCenter(peaks, shift, mpyType),
    jStr: calcMpyJStr(js),
    mpyType,
    isCheck: Boolean(smExtext && smExtext.xL === xExtent.xL && smExtext.xU === xExtent.xU),
  }
);

const pkList = (
  classes: Record<string, string>,
  row: MpyRowData,
  shift: number,
  digits: number,
  rmMpyPeakByPanelAct: typeof rmMpyPeakByPanel,
) => (
  row.peaks.map((pk) => {
    const { xExtent } = row;
    const cb = () => rmMpyPeakByPanelAct({ peak: pk, xExtent });
    const rmBtn = <HighlightOffIcon onClick={cb} className={classes.rmBtn} />;

    return (
      <TableRow key={pk.x} className={classes.tRow} hover>
        <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>
          {`(${(pk.x - shift).toFixed(digits)}, ${pk.y.toExponential(2)})`}
        </TableCell>
        <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>{rmBtn}</TableCell>
      </TableRow>
    );
  })
);

const refreshBtn = (classes: Record<string, string>, onRefresh: () => void) => (
  <Tooltip
    placement="left"
    title={<span className="txt-sv-tp">Calculate Multiplicity</span>}
  >
    <Button
      className={classes.btnRf}
      onClick={onRefresh}
    >
      <RefreshOutlinedIcon />
    </Button>
  </Tooltip>
);

const mpyList = (
  classes: Record<string, string>,
  digits: number,
  multiplicitySt: AnyRecord,
  curveSt: AnyRecord,
  clickMpyOneAct: typeof clickMpyOne,
  rmMpyPeakByPanelAct: typeof rmMpyPeakByPanel,
  resetMpyOneAct: typeof resetMpyOne,
) => {
  const { curveIdx } = curveSt;
  const { multiplicities } = multiplicitySt;
  let selectedMulti = multiplicities[curveIdx];
  if (selectedMulti === undefined) {
    selectedMulti = {
      stack: [],
      shift: 0,
      smExtext: false,
      edited: false,
    };
  }

  const { stack, shift, smExtext } = selectedMulti;
  const rows: MpyRowData[] = (stack as AnyRecord[]).map((k: AnyRecord, idx: number) => {
    const {
      peaks, xExtent, mpyType, js,
    } = k;
    const onRefresh = () => resetMpyOneAct(xExtent);
    const onClick = (e: React.ChangeEvent<HTMLInputElement>) => {
      e.stopPropagation();
      e.preventDefault();
      const payload = { curveIdx, payloadData: xExtent };
      clickMpyOneAct(payload);
    };
    return createData(
      idx, xExtent, peaks, shift, smExtext, mpyType, js,
      onClick, onRefresh,
    );
  });

  return (
    <div>
      {rows.map((row) => (
        <div className={classes.moCard} key={row.idx}>
          <div className={classes.moCardHead}>
            <div>
              <MUCheckbox
                className={classes.moCBox}
                checked={row.isCheck}
                onChange={row.onClick}
              />
              <span className={classNames(classes.moExtTxt, classes.moExtId, 'txt-sv-panel-head')}>{row.idx}</span>
              <span className={classNames(classes.moExtTxt, 'txt-sv-panel-head')}>{`${(row.center).toFixed(3)} (ppm)`}</span>
              <span className={classNames(classes.moSelect, 'txt-sv-panel-head')}><MpySelect target={row} /></span>
              { refreshBtn(classes, row.onRefresh) }
            </div>
            <MpyCoupling
              row={row}
            />
          </div>
          <Table className={classes.table}>
            <TableBody>
              { pkList(classes, row, shift, digits, rmMpyPeakByPanelAct) }
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  );
};

interface MultiplicityPanelOwnProps extends WithStylesProps {
  expand: boolean;
  onExapnd: (event: React.SyntheticEvent, expanded: boolean) => void;
}

interface MultiplicityPanelProps extends MultiplicityPanelOwnProps {
  classes: Record<string, string>;
  // eslint-disable-next-line react/no-unused-prop-types
  integrationSt?: AnyRecord;
  multiplicitySt: AnyRecord;
  curveSt: AnyRecord;
  clickMpyOneAct: typeof clickMpyOne;
  rmMpyPeakByPanelAct: typeof rmMpyPeakByPanel;
  resetMpyOneAct: typeof resetMpyOne;
}

const MultiplicityPanel = ({
  classes, expand, onExapnd,
  multiplicitySt, curveSt,
  clickMpyOneAct, rmMpyPeakByPanelAct, resetMpyOneAct,
}: MultiplicityPanelProps) => {
  const digits = 4;

  return (
    <Accordion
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
            Multiplicity
          </span>
        </Typography>
      </AccordionSummary>
      <Divider />
      <div className={classNames(classes.panelDetail)}>
        {
          mpyList(
            classes, digits, multiplicitySt, curveSt,
            clickMpyOneAct, rmMpyPeakByPanelAct, resetMpyOneAct,
          )
        }
      </div>
    </Accordion>
  );
};

const mapStateToProps = (state: RootState) => (
  {
    integrationSt: state.integration.present as AnyRecord,
    multiplicitySt: state.multiplicity.present as AnyRecord,
    curveSt: state.curve as AnyRecord,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    clickMpyOneAct: clickMpyOne,
    rmMpyPeakByPanelAct: rmMpyPeakByPanel,
    resetMpyOneAct: resetMpyOne,
  }, dispatch)
);

export default connect(
  mapStateToProps, mapDispatchToProps,
)(withStyles(styles)(MultiplicityPanel));
