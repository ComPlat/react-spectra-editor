/* eslint-disable react/function-component-definition */
import React, { useRef } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import Grid from '@mui/material/Grid';

import PanelViewer from './components/panel/index';
import type { PanelViewerOwnProps } from './components/panel/index';
import CmdBar from './components/cmd_bar/index';
import LayerContent from './layer_content';
import { LIST_UI_VIEWER_TYPE } from './constants/list_ui';
import { extractParams } from './helpers/extractParams';
import { entitySignature } from './helpers/entity_signature';
import { LIST_HOST_HOOK_CLASS } from './constants/list_graph';
import withStyles from './helpers/with_styles';
import type { AnyRecord, RootState, WithStylesProps } from './types/index';

export interface LayerPrismOwnProps extends WithStylesProps {
  entity: AnyRecord;
  cLabel: string;
  xLabel: string;
  yLabel: string;
  molSvg: string;
  editorOnly: boolean;
  exactMass?: string;
  forecast: AnyRecord;
  operations: AnyRecord[];
  descriptions: AnyRecord[];
  canChangeDescription: boolean;
  onDescriptionChanged?: (...args: any[]) => void;
  entityFileNames?: string[];
  userManualLink?: Record<string, string>;
}

interface LayerPrismStateProps {
  scanSt: AnyRecord;
  thresSt: AnyRecord;
  uiSt: AnyRecord;
  curveSt: AnyRecord;
  integrationSt: AnyRecord;
}

type LayerPrismProps = LayerPrismOwnProps & LayerPrismStateProps;

const ConnectedPanelViewer = PanelViewer as unknown as React.ComponentType<PanelViewerOwnProps>;

const styles = () => ({
});

const getThresholdState = (state: RootState): AnyRecord => {
  const curveIdx = state?.curve?.curveIdx;
  const thresholdList = state?.threshold?.list;
  if (!Array.isArray(thresholdList)) return {};
  if (!Number.isInteger(curveIdx)) return thresholdList[0] || {};
  return thresholdList[curveIdx] || thresholdList[0] || {};
};

// A host that rebuilds `entity` as a fresh object literal on every render (no
// memoization on its side) must not hand ViewerLine (via extractParams'
// `feature`) a brand-new object every single time regardless of whether the
// underlying data changed - ViewerLine.normChange dispatches MANAGER.RESETALL
// whenever `feature`'s reference changes, and that cascades into a fresh
// state.threshold reference, causing LayerPrism to re-render and rebuild
// `feature` again, and so on, once per host render.
//
// This signature gates what actually gets RENDERED, so it must not collide
// between two genuinely different entities; see helpers/entity_signature for
// why it digests every spectra block on both axes rather than just the first
// block's x values.
const useExtractedParams = (
  entity: AnyRecord,
  thresSt: AnyRecord,
  scanSt: AnyRecord,
): AnyRecord => {
  const signature = `${entitySignature(entity)}|${JSON.stringify(thresSt)}|${JSON.stringify(scanSt)}`;
  const cacheRef = useRef<{ signature: string; result: AnyRecord } | null>(null);
  if (!cacheRef.current || cacheRef.current.signature !== signature) {
    cacheRef.current = { signature, result: extractParams(entity, thresSt, scanSt) };
  }
  return cacheRef.current.result;
};

const LayerPrism: React.FC<LayerPrismProps> = ({
  entity, cLabel, xLabel, yLabel, forecast, operations,
  descriptions, molSvg, editorOnly, exactMass,
  thresSt, scanSt, uiSt, curveSt, integrationSt,
  canChangeDescription, onDescriptionChanged, entityFileNames, userManualLink,
}) => {
  const {
    topic, feature, hasEdit, integration: initialIntegration, features,
  } = useExtractedParams(entity, thresSt, scanSt);
  if (!topic) return null;

  const curveIdx = (curveSt && Number.isFinite(curveSt.curveIdx)) ? curveSt.curveIdx : 0;
  const liveIntegrations = (integrationSt && Array.isArray(integrationSt.integrations))
    ? integrationSt.integrations
    : null;
  const liveIntegration = liveIntegrations ? liveIntegrations[curveIdx] : null;
  const integration = liveIntegration || initialIntegration;

  const { viewer } = uiSt;
  if (viewer === LIST_UI_VIEWER_TYPE.ANALYSIS) {
    return (
      <div>
        <CmdBar
          feature={feature}
          hasEdit={hasEdit}
          forecast={forecast}
          operations={operations}
          editorOnly={editorOnly}
        />
        <div className={LIST_HOST_HOOK_CLASS.EDITOR_ROOT}>
          <Grid container>
            <Grid item xs={12}>
              <LayerContent
                topic={topic}
                feature={feature}
                features={features || []}
                cLabel={cLabel}
                xLabel={xLabel}
                yLabel={yLabel}
                forecast={forecast}
                operations={operations}
              />
            </Grid>
          </Grid>
        </div>
      </div>
    );
  }

  return (
    <div>
      <CmdBar
        feature={feature}
        hasEdit={hasEdit}
        forecast={forecast}
        operations={operations}
        editorOnly={editorOnly}
      />
      <div className={LIST_HOST_HOOK_CLASS.EDITOR_ROOT}>
        <Grid container>
          <Grid item xs={9}>
            <LayerContent
              topic={topic}
              feature={feature}
              features={features || []}
              cLabel={cLabel}
              xLabel={xLabel}
              yLabel={yLabel}
              forecast={forecast}
              operations={operations}
            />
          </Grid>
          {/* eslint-disable-next-line react/jsx-props-no-spreading */}
          <Grid item xs={3} {...({ align: 'center' } as AnyRecord)}>
            <ConnectedPanelViewer
              feature={feature}
              integration={integration}
              editorOnly={editorOnly}
              molSvg={molSvg}
              exactMass={exactMass}
              entityFileNames={entityFileNames}
              userManualLink={userManualLink}
              descriptions={descriptions}
              canChangeDescription={canChangeDescription}
              onDescriptionChanged={onDescriptionChanged}
            />
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

const mapStateToProps = (state: RootState): LayerPrismStateProps => ({
  scanSt: state.scan,
  thresSt: getThresholdState(state),
  uiSt: state.ui,
  curveSt: state.curve,
  integrationSt: state.integration.present,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({}, dispatch)
);

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(LayerPrism));
