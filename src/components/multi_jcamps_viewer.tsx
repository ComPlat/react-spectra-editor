/* eslint-disable prefer-object-spread, react/default-props-match-prop-types,
react/no-unused-prop-types, react/static-property-placement, react/jsx-props-no-spreading */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators, compose } from 'redux';
import type { Dispatch } from 'redux';

import Grid from '@mui/material/Grid';

import PanelViewer from './panel/index';
import type { PanelViewerOwnProps } from './panel/index';
import CyclicVoltammetryPanel from './panel/cyclic_voltamery_data';
import CmdBar from './cmd_bar/index';
import ViewerMulti from './d3_multi/index';
import ForecastViewer from './forecast_viewer';

import { setAllCurves } from '../actions/curve';
import {
  addNewCylicVoltaPairPeak, addCylicVoltaMaxPeak, addCylicVoltaMinPeak, addCylicVoltaPecker,
} from '../actions/cyclic_voltammetry';
import Format from '../helpers/format';
import { LIST_HOST_HOOK_CLASS } from '../constants/list_graph';
import withStyles from '../helpers/with_styles';
import type { AnyRecord, RootState, WithStylesProps } from '../types/index';

const styles = () => ({
  root: {
    flexGrow: 1,
  },
  appBar: {
    backgroundColor: '#fff',
    boxShadow: 'none',
  },
  tabLabel: {
    fontSize: '14px',
  },
  cvEditor: {
    // 230, not 220: `commonStyle.card` reserves 10px above the toolbar for the
    // outlined selects' floating labels, and this constant is the budget left
    // over after it. Keep the two in step.
    height: 'calc(90vh - 230px)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    overflow: 'hidden',
  },
  cvTopRow: {
    flex: '1 1 auto',
    minHeight: 0,
    overflow: 'hidden',
  },
  cvViewerCol: {
    height: '100%',
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  cvViewerWrap: {
    flex: '1 1 auto',
    minHeight: 0,
  },
  // Natural height only: the chart above sizes itself to cvViewerWrap, so any share of the
  // column this panel grows into is height the chart never gets back - see ContainerSize.
  cvPanelBelow: {
    flex: '0 0 auto',
    marginTop: 16,
    width: '100%',
  },
});

export const seperatingSubLayout = (
  entities: AnyRecord[],
  featureCondition: string,
  layoutSt: string,
): Record<string, AnyRecord[]> | null => {
  // Only SEC and GC have sub-layouts (the plot filters their curves by unit);
  // other layouts must not be split into tabs just because units differ.
  if (!Format.isSECLayout(layoutSt) && !Format.isGCLayout(layoutSt)) {
    return null;
  }
  const storedDict: Record<string, AnyRecord[]> = {};
  entities.forEach((entity) => {
    const { feature } = entity;
    const keyValue = feature[featureCondition];
    if (keyValue in storedDict) {
      storedDict[keyValue].push(entity);
    } else {
      storedDict[keyValue] = [entity];
    }
  });
  return Object.assign({}, storedDict);
};

export interface MultiJcampsViewerOwnProps extends WithStylesProps {
  multiEntities?: AnyRecord[];
  entityFileNames?: string[];
  molSvg?: string;
  operations: AnyRecord[];
  forecast?: AnyRecord;
  editorOnly?: boolean;
  userManualLink?: AnyRecord;
  entities?: AnyRecord[];
  exactMass?: string | null;
  descriptions?: string | unknown[];
  canChangeDescription?: boolean;
  onDescriptionChanged?: (...args: any[]) => void;
  cLabel?: string;
  xLabel?: string;
  yLabel?: string;
}

interface MultiJcampsViewerStateProps {
  curveSt: AnyRecord;
  cyclicVoltaSt: AnyRecord;
  entities: AnyRecord[];
  layoutSt: string;
  integrationSt: AnyRecord;
}

interface MultiJcampsViewerDispatchProps {
  setAllCurvesAct: typeof setAllCurves;
  addNewCylicVoltaPairPeakAct: typeof addNewCylicVoltaPairPeak;
  addCylicVoltaMaxPeakAct: typeof addCylicVoltaMaxPeak;
  addCylicVoltaMinPeakAct: typeof addCylicVoltaMinPeak;
  addCylicVoltaPeckerAct: typeof addCylicVoltaPecker;
}

type MultiJcampsViewerProps = MultiJcampsViewerOwnProps
  & MultiJcampsViewerStateProps
  & MultiJcampsViewerDispatchProps;

const TypedPanelViewer = PanelViewer as unknown as React.ComponentType<PanelViewerOwnProps>;

class MultiJcampsViewer extends React.Component<MultiJcampsViewerProps> { // eslint-disable-line
  static defaultProps: Partial<MultiJcampsViewerProps>;

  render(): React.ReactElement {
    const {
      classes = {}, curveSt, operations, entityFileNames,
      entities, userManualLink, molSvg = '', exactMass, layoutSt,
      integrationSt, descriptions = [], canChangeDescription = false, onDescriptionChanged,
      forecast, editorOnly = false,
    } = this.props;
    if (!entities || entities.length === 0) return (<div />);

    const separateCondition = Format.isGCLayout(layoutSt) ? 'yUnit' : 'xUnit';
    const seperatedSubLayouts = seperatingSubLayout(entities, separateCondition, layoutSt);
    const { curveIdx } = curveSt;
    const entity = entities[curveIdx];
    const { feature, topic } = entity;
    const { integrations } = integrationSt;
    const currentIntegration = integrations[curveIdx];
    const hasEdit = !!feature?.data?.[0]?.x?.length;
    const xLabel = feature?.xUnit || '';
    const yLabel = feature?.yUnit || '';

    const isCyclicVolta = Format.isCyclicVoltaLayout(layoutSt);
    const isNmr = Format.isNmrLayout(layoutSt);
    const isIr = Format.isIrLayout(layoutSt);
    // As for a single spectrum: a host that gives a forecast gets the analysis view.
    const showForecast = !!forecast && Object.keys(forecast).length > 0 && (isNmr || isIr);

    return (
      <div className={classes.root}>
        <CmdBar
          feature={feature}
          hasEdit={hasEdit}
          forecast={forecast || {}}
          operations={operations}
          editorOnly={editorOnly}
          hideThreshold={!Format.isNmrLayout(layoutSt)}
          showNormalize={!isCyclicVolta && entities.length > 1}
        />
        <div
          className={classNames(
            LIST_HOST_HOOK_CLASS.EDITOR_ROOT,
            isCyclicVolta && classes.cvEditor,
          )}
        >
          <Grid container className={isCyclicVolta ? classes.cvTopRow : undefined}>
            <Grid item xs={9} className={isCyclicVolta ? classes.cvViewerCol : undefined}>
              <div className={isCyclicVolta ? classes.cvViewerWrap : undefined}>
                {showForecast ? (
                  <ForecastViewer
                    entities={entities}
                    topic={topic}
                    cLabel=""
                    xLabel={xLabel}
                    yLabel={yLabel}
                    feature={feature}
                    forecast={forecast || {}}
                    isNmr={isNmr}
                    isIr={isIr}
                    isUvvis={false}
                    isXRD={false}
                  />
                ) : (
                  <ViewerMulti
                    entities={entities}
                    topic={topic}
                    xLabel={xLabel}
                    yLabel={yLabel}
                    feature={feature}
                  />
                )}
              </div>
              {isCyclicVolta ? (
                <div className={classes.cvPanelBelow}>
                  <CyclicVoltammetryPanel
                    jcampIdx={curveIdx}
                    feature={feature}
                    userManualLink={userManualLink ? userManualLink.cv : undefined}
                  />
                </div>
              ) : null}
            </Grid>
            <Grid item xs={3} {...({ align: 'center' } as AnyRecord)}>
              <TypedPanelViewer
                jcampIdx={curveIdx}
                entityFileNames={entityFileNames}
                userManualLink={userManualLink}
                feature={feature}
                molSvg={molSvg}
                exactMass={exactMass}
                subLayoutsInfo={seperatedSubLayouts}
                integration={currentIntegration}
                descriptions={descriptions}
                editorOnly={editorOnly}
                canChangeDescription={canChangeDescription}
                onDescriptionChanged={onDescriptionChanged}
                hideCyclicVolta={isCyclicVolta}
              />
            </Grid>
          </Grid>
        </div>
      </div>
    );
  }
}

MultiJcampsViewer.defaultProps = {
  multiEntities: [],
  entityFileNames: [],
  molSvg: '',
  cLabel: '',
  xLabel: '',
  yLabel: '',
  entities: [],
  forecast: {},
  editorOnly: false,
  descriptions: [],
  canChangeDescription: false,
};

const mapStateToProps = (state: RootState): MultiJcampsViewerStateProps => (
  {
    curveSt: state.curve,
    cyclicVoltaSt: state.cyclicvolta,
    entities: state.curve.listCurves,
    layoutSt: state.layout,
    integrationSt: state.integration.present,
  }
);

const mapDispatchToProps = (dispatch: Dispatch): MultiJcampsViewerDispatchProps => (
  bindActionCreators({
    setAllCurvesAct: setAllCurves,
    addNewCylicVoltaPairPeakAct: addNewCylicVoltaPairPeak,
    addCylicVoltaMaxPeakAct: addCylicVoltaMaxPeak,
    addCylicVoltaMinPeakAct: addCylicVoltaMinPeak,
    addCylicVoltaPeckerAct: addCylicVoltaPecker,
  }, dispatch) as unknown as MultiJcampsViewerDispatchProps
);

export default compose<React.ComponentType<MultiJcampsViewerOwnProps>>(
  connect(mapStateToProps, mapDispatchToProps),
  withStyles(styles),
)(MultiJcampsViewer);
