/* eslint-disable function-paren-newline, react/jsx-props-no-spreading,
react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Accordion, AccordionSummary, Table, TableBody, TableCell, TableRow,
  Divider, Typography, Tooltip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';

import Format from '../../helpers/format';
import { rmOthersOne, toggleShow } from '../../actions/jcamp';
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
  tTxt: {
    padding: 0,
  },
  tTxtHide: {
    color: '#D5D8DC',
  },
  tRow: {
    height: 28,
    '&:nth-of-type(even)': {
      backgroundColor: theme.palette ? theme.palette.background.default : '#d3d3d3',
    },
  },
  rmBtn: {
    color: 'red',
    padding: '0 5px 0 5px',
    '&:hover': {
      borderRadius: 12,
      backgroundColor: 'red',
      color: 'white',
    },
  },
  showBtn: {
    color: 'steelblue',
    padding: '0 5px 0 5px',
    '&:hover': {
      borderRadius: 12,
      backgroundColor: 'steelblue',
      color: 'white',
    },
  },
  hideBtn: {
    color: 'gray',
    padding: '0 5px 0 5px',
    '&:hover': {
      borderRadius: 12,
      backgroundColor: 'gray',
      color: 'white',
    },
  },
  square: {
    textAlign: 'center !important',
  },
  baseDD: {
    backgroundColor: 'white',
    border: '1px dashed black',
    borderRadius: 5,
    height: 26,
    lineHeight: '26px',
    margin: '7px 0 7px 0',
    textAlign: 'center',
    verticalAlign: 'middle',
    width: '90%',
  },
  enableDD: {
    border: '2px dashed #000',
    color: '#000',
  },
  disableDD: {
    border: '2px dashed #aaa',
    color: '#aaa',
  },
  tpCard: {
  },
  tpMoreTxt: {
    padding: '0 0 0 60px',
  },
  tpLabel: {
    fontSize: 16,
  },
});

const msgDefault = 'Add spectra to compare.';

const tpHint = (classes: Record<string, string>) => (
  <span className={classNames(classes.tpCard)}>
    <p className={classNames(classes.tpLabel, 'txt-sv-tp')}>
      - Accept *.dx, *.jdx, *.JCAMP,
    </p>
    <p className={classNames(classes.tpLabel, 'txt-sv-tp')}>
      - Max 5 spectra.
    </p>
  </span>
);

const content = (classes: Record<string, string>, desc: string) => (
  <Tooltip
    title={tpHint(classes)}
    placement="bottom"
  >
    <span className={classNames(classes.tpLabel, 'txt-sv-tp')}>
      { desc }
    </span>
  </Tooltip>
);

const inputOthers = (
  classes: Record<string, string>,
  desc: string,
  onDropFiles: (filesLike: FileList | null | undefined) => void,
  onFileChange: React.ChangeEventHandler<HTMLInputElement>,
  inputRef: React.RefObject<HTMLInputElement>,
) => (
  <div
    className={classNames(classes.baseDD)}
    role="button"
    tabIndex={0}
    onClick={() => inputRef.current?.click()}
    onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        inputRef.current?.click();
      }
    }}
    onDragOver={(event) => {
      event.preventDefault();
    }}
    onDrop={(event) => {
      event.preventDefault();
      onDropFiles(event.dataTransfer?.files);
    }}
  >
    <input
      ref={inputRef}
      type="file"
      multiple
      accept=".dx,.jdx,.jcamp,.JCAMP"
      style={{ display: 'none' }}
      onChange={onFileChange}
    />
    { content(classes, desc) }
  </div>
);

const compareList = (
  classes: Record<string, string>,
  jcampSt: AnyRecord,
  rmOthersOneAct: typeof rmOthersOne,
  toggleShowAct: typeof toggleShow,
) => {
  const { selectedIdx, jcamps } = jcampSt;
  const selectedJcamp = jcamps[selectedIdx];
  const { others } = selectedJcamp;

  const rows = others.map((o: AnyRecord, idx: number) => (
    {
      idx,
      title: o.spectra[0].title as string,
      color: Format.compareColors(idx),
      rmCb: () => rmOthersOneAct(idx),
      isShow: Boolean(o.show),
      toggleShowCb: () => toggleShowAct(idx),
    }
  ));

  return (
    <Table className={classes.table}>
      <TableBody>
        {
          rows.map((row: {
            idx: number;
            title: string;
            color: string;
            rmCb: () => void;
            isShow: boolean;
            toggleShowCb: () => void;
          }) => (
            <TableRow key={row.idx} className={classes.tRow} hover>
              <TableCell
                align="right"
                className={classNames(classes.tTxt, classes.square, 'txt-sv-panel-txt')}
                style={{ backgroundColor: row.color }}
              >
                { row.idx + 1 }
              </TableCell>
              <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt', row.isShow ? null : classes.tTxtHide)}>
                { row.title }
              </TableCell>
              <TableCell align="right" className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>
                {
                  row.isShow
                    ? (
                      <VisibilityOutlinedIcon
                        onClick={row.toggleShowCb}
                        className={classes.showBtn}
                      />
                    )
                    : (
                      <VisibilityOffOutlinedIcon
                        onClick={row.toggleShowCb}
                        className={classes.hideBtn}
                      />
                    )
                }
                <HighlightOffIcon onClick={row.rmCb} className={classes.rmBtn} />
              </TableCell>
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  );
};

interface ComparePanelOwnProps extends WithStylesProps {
  expand: boolean;
  onExapnd: (event: React.SyntheticEvent, expanded: boolean) => void;
}

interface ComparePanelProps extends ComparePanelOwnProps {
  classes: Record<string, string>;
  jcampSt: AnyRecord;
  rmOthersOneAct: typeof rmOthersOne;
  toggleShowAct: typeof toggleShow;
}

const ComparePanel = ({
  classes, expand, onExapnd, jcampSt,
  rmOthersOneAct, toggleShowAct,
}: ComparePanelProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { selectedIdx, jcamps } = jcampSt;
  const selectedJcamp = jcamps[selectedIdx];
  const { addOthersCb } = selectedJcamp;
  const desc = msgDefault;
  const onDropFiles = (filesLike: FileList | null | undefined) => {
    if (!addOthersCb) return;
    const droppedFiles = Array.from(filesLike || []);
    if (droppedFiles.length === 0) return;
    addOthersCb({ jcamps: droppedFiles });
  };
  const onFileChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    onDropFiles(event.target.files);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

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
            Spectra Comparisons
          </span>
        </Typography>
      </AccordionSummary>
      <Divider />
      { inputOthers(classes, desc, onDropFiles, onFileChange, inputRef) }
      <div className={classNames(classes.panelDetail)}>
        {
          compareList(classes, jcampSt, rmOthersOneAct, toggleShowAct)
        }
      </div>
    </Accordion>
  );
};

const mapStateToProps = (state: RootState) => (
  {
    jcampSt: state.jcamp as AnyRecord,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    rmOthersOneAct: rmOthersOne,
    toggleShowAct: toggleShow,
  }, dispatch)
);

export default connect(
  mapStateToProps, mapDispatchToProps,
)(withStyles(styles)(ComparePanel));
