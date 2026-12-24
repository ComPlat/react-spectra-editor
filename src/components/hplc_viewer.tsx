/* eslint-disable react/jsx-boolean-value, prefer-object-spread,
react/default-props-match-prop-types, react/no-unused-prop-types,
react/static-property-placement, react/jsx-props-no-spreading */
import React from 'react';
import { connect } from 'react-redux';
import { compose } from 'redux';
import {
  Grid,
} from '@mui/material';

import PanelViewer from './panel/index';
import type { PanelViewerOwnProps } from './panel/index';
import CmdBar from './cmd_bar/index';
import ViewerLineRect from './d3_line_rect/index';
import LcMsUvToolsBar from './lc_ms_uv_tools_bar';
import { splitAndReindexEntities } from '../helpers/extractEntityLCMS';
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
});

export interface HPLCViewerOwnProps extends WithStylesProps {
  entityFileNames?: string[];
  molSvg?: string;
  operations: AnyRecord[];
  forecast?: AnyRecord;
  userManualLink?: AnyRecord;
  entities?: AnyRecord[];
  theoryMass?: string;
  descriptions: AnyRecord[];
  canChangeDescription: boolean;
  onDescriptionChanged?: (...args: any[]) => void;
  onLcmsPageRequest?: ((...args: any[]) => any) | null;
  editorOnly: boolean;
  cLabel?: string;
  xLabel?: string;
  yLabel?: string;
}

interface HPLCViewerStateProps {
  curveState: AnyRecord;
  entities: AnyRecord[];
  integrationState: AnyRecord;
  hplcMsState: AnyRecord;
}

type HPLCViewerProps = HPLCViewerOwnProps & HPLCViewerStateProps;

const TypedPanelViewer = PanelViewer as unknown as React.ComponentType<PanelViewerOwnProps>;

class HPLCViewer extends React.Component<HPLCViewerProps> { // eslint-disable-line
  static defaultProps: Partial<HPLCViewerProps>;

  render(): React.ReactElement {
    const {
      classes = {}, curveState, operations, entityFileNames,
      entities, userManualLink, molSvg = '', theoryMass, integrationState, hplcMsState,
      descriptions, canChangeDescription, onDescriptionChanged, editorOnly, forecast,
      onLcmsPageRequest,
    } = this.props;
    if (!entities || entities.length === 0) return (<div />);
    const { curveIdx } = curveState;
    const entity = entities[curveIdx];
    if (!entity) return (<div />);
    const { feature, topic } = entity || {};
    const { ticEntities, uvvisEntities, mzEntities } = splitAndReindexEntities(entities);
    const displayFeature = feature || (entities[0]?.feature) || (entities[0]?.features?.[0]) || {};
    const hasEdit = !!displayFeature?.data?.[0]?.x?.length;
    const { integrations } = integrationState;
    const currentIntegration = integrations[curveIdx];

    return (
      <div className={classes.root}>
        <CmdBar
          feature={displayFeature}
          hasEdit={hasEdit}
          forecast={forecast || {}}
          operations={operations}
          editorOnly={editorOnly}
          hideThreshold={true}
          hideMainEditTools={true}
          prependLcMsToolbar={<LcMsUvToolsBar />}
        />
        <div className={LIST_HOST_HOOK_CLASS.EDITOR_ROOT}>
          <Grid container>
            <Grid item xs={9}>
              <ViewerLineRect
                ticEntities={ticEntities}
                uvvisEntities={uvvisEntities}
                mzEntities={mzEntities}
                topic={topic}
                xLabel={displayFeature?.xUnit || ''}
                yLabel={displayFeature?.yUnit || ''}
                feature={displayFeature}
                jcampIdx={curveIdx}
                hplcMsSt={hplcMsState}
                isHidden={false}
                omitUvvisToolbarRow
                onLcmsPageRequest={onLcmsPageRequest}
              />
            </Grid>
            <Grid item xs={3} {...({ align: 'center' } as AnyRecord)}>
              <TypedPanelViewer
                entities={entities}
                jcampIdx={curveIdx}
                entityFileNames={entityFileNames}
                userManualLink={userManualLink}
                feature={displayFeature}
                molSvg={molSvg}
                theoryMass={theoryMass}
                descriptions={descriptions}
                integration={currentIntegration}
                canChangeDescription={canChangeDescription}
                onDescriptionChanged={onDescriptionChanged}
                editorOnly={editorOnly}
              />
            </Grid>
          </Grid>
        </div>
      </div>
    );
  }
}

HPLCViewer.defaultProps = {
  entityFileNames: [],
  molSvg: '',
  cLabel: '',
  xLabel: '',
  yLabel: '',
  entities: [],
  forecast: {},
  onDescriptionChanged: () => {},
  onLcmsPageRequest: null,
};

const mapStateToProps = (state: RootState): HPLCViewerStateProps => (
  {
    curveState: state.curve,
    entities: state.curve.listCurves,
    integrationState: state.integration.present,
    hplcMsState: state.hplcMs,
  }
);

export default compose<React.ComponentType<HPLCViewerOwnProps>>(
  connect(mapStateToProps),
  withStyles(styles),
)(HPLCViewer);
