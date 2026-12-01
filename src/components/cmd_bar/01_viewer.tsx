/* eslint-disable prefer-object-spread, react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import SpellcheckOutlinedIcon from '@mui/icons-material/SpellcheckOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import Tooltip from '@mui/material/Tooltip';

import { setUiViewerType } from '../../actions/ui';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle, focusStyle } from './common';
import { LIST_UI_VIEWER_TYPE } from '../../constants/list_ui';
import type { RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface ViewerOwnProps {
  // eslint-disable-next-line react/no-unused-prop-types
  editorOnly?: boolean;
}

interface ViewerProps extends ViewerOwnProps {
  classes: Record<string, string>;
  isfocusSpectrumSt: boolean;
  isfocusAnalysisSt: boolean;
  hideCmdAnaViewerSt: boolean;
  disableCmdAnaViewerSt: boolean;
  setUiViewerTypeAct: typeof setUiViewerType;
}

const Viewer = ({
  classes, isfocusSpectrumSt, isfocusAnalysisSt,
  hideCmdAnaViewerSt, disableCmdAnaViewerSt,
  setUiViewerTypeAct,
}: ViewerProps) => {
  const onViewSpectrum = () => setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.SPECTRUM);
  const onViewAnalysis = () => setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.ANALYSIS);

  return (
    <span className={classes.group} data-testid="Viewer">
      <Tooltip title={<span className="txt-sv-tp">Spectrum Viewer</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isfocusSpectrumSt, classes),
                'btn-sv-bar-spctrum',
              )
            }
            onClick={onViewSpectrum}
          >
            <TimelineOutlinedIcon className={classes.icon} />
          </MuButton>
        </span>
      </Tooltip>
      {
        (hideCmdAnaViewerSt || disableCmdAnaViewerSt)
          ? null
          : (
            <Tooltip title={<span className="txt-sv-tp">Analysis Viewer</span>}>
              <MuButton
                className={
                  classNames(
                    focusStyle(isfocusAnalysisSt, classes),
                    'btn-sv-bar-analysis',
                  )
                }
                onClick={onViewAnalysis}
              >
                <SpellcheckOutlinedIcon className={classes.icon} />
              </MuButton>
            </Tooltip>
          )
      }
    </span>
  );
};

const mapStateToProps = (state: RootState, props: ViewerOwnProps) => ({
  isfocusSpectrumSt: state.ui.viewer === LIST_UI_VIEWER_TYPE.SPECTRUM,
  isfocusAnalysisSt: state.ui.viewer === LIST_UI_VIEWER_TYPE.ANALYSIS,
  hideCmdAnaViewerSt: (Cfg.hideCmdAnaViewer as (layoutSt?: string) => boolean)(state.layout)
    || Boolean(props.editorOnly),
  disableCmdAnaViewerSt: Cfg.btnCmdAnaViewer(state.layout),
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiViewerTypeAct: setUiViewerType,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Viewer));
