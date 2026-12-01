/* eslint-disable react/function-component-definition, function-paren-newline,
react/no-unused-prop-types */
import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion, AccordionSummary, ListItem, List, Tabs, Tab, Switch, FormControlLabel,
  Divider, Typography,
} from '@mui/material';
import { selectCurve, toggleShowAllCurves } from '../../actions/curve';
import { LIST_LAYOUT } from '../../constants/list_layout';
import curveDisplayName from '../../helpers/curve_name';
import withStyles from '../../helpers/with_styles';
import type { AnyRecord, RootState, WithStylesProps } from '../../types/index';

const styles = () => ({
  panelSummary: {
    backgroundColor: '#eee',
    height: 22,
  },
  curveItem: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    fontSize: '0.8em',
    padding: '6px 8px',
    margin: 0,
    cursor: 'pointer',
  },
  curveDefault: {
    backgroundColor: '#fff',
  },
  curveSelected: {
    backgroundColor: '#e0e0e0',
  },
  curveIndex: {
    flexShrink: 0,
    marginRight: '4px',
    fontStyle: 'italic',
  },
  curveLabel: {
    flexShrink: 0,
    marginRight: '8px',
    overflowWrap: 'anywhere',
  },
  colorBar: {
    flex: 1,
    height: '6px',
    borderRadius: '1px',
    minWidth: '24px',
    alignSelf: 'center',
  },
});

interface CurveItem {
  name: string;
  idx: number;
  color: string;
  label: string;
}

const renderCurveItem = (
  classes: Record<string, string>,
  item: CurveItem,
  curveIdx: number,
  onChange: (idx: number) => void,
) => (
  <ListItem
    key={item.idx}
    disablePadding
    onClick={() => onChange(item.idx)}
    className={classNames(
      classes.curveItem,
      item.idx === curveIdx ? classes.curveSelected : classes.curveDefault,
    )}
  >
    <span className={classes.curveIndex}>{item.name}</span>
    {item.label !== '' ? <span className={classes.curveLabel}>{item.label}</span> : null}
    <span
      className={classes.colorBar}
      style={{ backgroundColor: item.color }}
    />
  </ListItem>
);

export interface GraphSelectionPanelOwnProps extends WithStylesProps {
  expand?: boolean;
  onExapnd?: (event: React.SyntheticEvent, expanded: boolean) => void;
  onExpand?: (event: React.SyntheticEvent, expanded: boolean) => void;
  entityFileNames?: string[];
  subLayoutsInfo?: Record<string, AnyRecord[]> | null;
  jcampIdx?: number;
}

interface GraphSelectionPanelProps extends GraphSelectionPanelOwnProps {
  classes: Record<string, string>;
  layoutSt: string;
  curveSt: AnyRecord;
  selectCurveAct: typeof selectCurve;
  toggleShowAllCurveAct: typeof toggleShowAllCurves;
}

const GraphSelectionPanel = ({
  classes, curveSt,
  entityFileNames = [], subLayoutsInfo, layoutSt,
  selectCurveAct, toggleShowAllCurveAct, expand, onExapnd,
}: GraphSelectionPanelProps) => {
  const subLayoutValues = subLayoutsInfo ? Object.keys(subLayoutsInfo) : [];
  const firstSubLayout = subLayoutValues[0];
  const subLayoutKey = subLayoutValues.join('|');

  const [selectedSubLayout, setSelectedSublayout] = useState<string | undefined | false>(
    firstSubLayout,
  );
  const resolvedSelectedSubLayout: string | false = (
    selectedSubLayout && subLayoutValues.includes(selectedSubLayout)
  )
    ? selectedSubLayout
    : (firstSubLayout || false);

  useEffect(() => {
    setSelectedSublayout(firstSubLayout);
  }, [subLayoutKey, firstSubLayout]);

  if (!curveSt) {
    return (<span />);
  }
  const { curveIdx, listCurves, isShowAllCurve } = curveSt;
  if (!listCurves) {
    return (<span />);
  }

  const onChange = (idx: number) => {
    selectCurveAct(idx);
  };

  const onChangeTabSubLayout = (_event: React.SyntheticEvent, newValue: string | false) => {
    setSelectedSublayout(newValue);
  };

  const onChangeSwitch = (event: React.ChangeEvent<HTMLInputElement>) => {
    toggleShowAllCurveAct(event.target.checked);
  };

  let itemsSubLayout: CurveItem[] = [];
  if (selectedSubLayout && subLayoutValues.length > 1) {
    const subLayout = resolvedSelectedSubLayout
      ? subLayoutsInfo?.[resolvedSelectedSubLayout]
      : undefined;
    try {
      itemsSubLayout = Array.isArray(subLayout)
        ? subLayout.map((spectra: AnyRecord, idx: number) => {
          const spectraIdx = spectra.curveIdx as number;
          const { color } = spectra;
          return {
            name: `${idx + 1}.`,
            idx: spectraIdx,
            color: color as string,
            label: curveDisplayName(spectra, spectraIdx, entityFileNames),
          };
        }) : [];
    } catch (e) {
      console.log(e); //eslint-disable-line
    }
  }

  const items: CurveItem[] = (listCurves as AnyRecord[]).map((spectra: AnyRecord, idx: number) => {
    const { color } = spectra;
    return {
      name: `${idx + 1}.`,
      idx,
      color: color as string,
      label: curveDisplayName(spectra, idx, entityFileNames),
    };
  });

  return (
    <Accordion
      data-testid="GraphSelectionPanel"
      expanded={expand}
      onChange={onExapnd}
      disableGutters
      sx={{
        '&.MuiAccordion-root.Mui-expanded': { margin: 0 },
        '&:before': { display: 'none' },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        className={classNames(classes.panelSummary)}
      >
        <Typography className="txt-panel-header">
          <span className={classNames(classes.txtBadge, 'txt-sv-panel-title')}>
            Graph selections
          </span>
        </Typography>
      </AccordionSummary>
      <Divider />
      {
        layoutSt === LIST_LAYOUT.AIF ? (
          <FormControlLabel
            control={
              <Switch checked={Boolean(isShowAllCurve)} onChange={onChangeSwitch} />
            }
            label="Show all curves"
          />
        ) : null
      }
      {
        (subLayoutValues && subLayoutValues.length > 1) ? (
          <div>
            <Tabs value={resolvedSelectedSubLayout} onChange={onChangeTabSubLayout}>
              {
                subLayoutValues.map((subLayout) => {
                  let subLayoutName = '';
                  switch (subLayout.toUpperCase()) {
                    case 'G/MOL':
                      subLayoutName = 'MWD';
                      break;
                    case 'MILLILITERS':
                      subLayoutName = 'ELU';
                      break;
                    case 'INTENSITY':
                      subLayoutName = 'Chromatogram';
                      break;
                    case 'DEGREES CELSIUS':
                      subLayoutName = 'Temperature';
                      break;
                    default:
                      break;
                  }
                  return (<Tab key={subLayout} value={subLayout} label={subLayoutName} />);
                })
              }
            </Tabs>
            <List>
              {
                itemsSubLayout.map((item) => renderCurveItem(classes, item, curveIdx, onChange))
              }
            </List>
          </div>
        ) : (
          <List>
            {
              items.map((item) => renderCurveItem(classes, item, curveIdx, onChange))
            }
          </List>
        )
      }
    </Accordion>
  );
};

const mapStateToProps = (state: RootState) => (
  {
    layoutSt: state.layout as string,
    curveSt: state.curve as AnyRecord,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    selectCurveAct: selectCurve,
    toggleShowAllCurveAct: toggleShowAllCurves,
  }, dispatch)
);

export default connect(
  mapStateToProps, mapDispatchToProps,
)(withStyles(styles)(GraphSelectionPanel));
