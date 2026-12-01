/* eslint-disable prefer-object-spread, react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import ZoomInOutlinedIcon from '@mui/icons-material/ZoomInOutlined';
import FindReplaceOutlinedIcon from '@mui/icons-material/FindReplaceOutlined';
import SwapVertOutlinedIcon from '@mui/icons-material/SwapVertOutlined';
import Tooltip from '@mui/material/Tooltip';

import { setUiSweepType } from '../../actions/ui';
import { toggleInvertY } from '../../actions/invert_y';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle, focusStyle } from './common';
import { LIST_UI_SWEEP_TYPE } from '../../constants/list_ui';
import type { RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface ZoomProps {
  classes: Record<string, string>;
  isfocusZoomSt: boolean;
  setUiSweepTypeAct: typeof setUiSweepType;
  showInvertYSt: boolean;
  isInvertedYSt: boolean;
  toggleInvertYAct: typeof toggleInvertY;
}

const Zoom = ({
  classes, isfocusZoomSt, setUiSweepTypeAct,
  showInvertYSt, isInvertedYSt, toggleInvertYAct,
}: ZoomProps) => {
  const onSweepZoomIn = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ZOOMIN);
  const onSweepZoomReset = () => setUiSweepTypeAct(LIST_UI_SWEEP_TYPE.ZOOMRESET);

  return (
    <span className={classes.group} data-testid="Zoom">
      <Tooltip title={<span className="txt-sv-tp">Zoom In</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isfocusZoomSt, classes),
                'btn-sv-bar-zoomin',
              )
            }
            onClick={onSweepZoomIn}
          >
            <ZoomInOutlinedIcon className={classNames(classes.icon, classes.iconWp)} />
          </MuButton>
        </span>
      </Tooltip>
      <Tooltip title={<span className="txt-sv-tp">Reset Zoom</span>}>
        <span>
          <MuButton
            className={
              classNames(
                'btn-sv-bar-zoomreset',
              )
            }
            onClick={onSweepZoomReset}
          >
            <FindReplaceOutlinedIcon className={classes.icon} />
          </MuButton>
        </span>
      </Tooltip>
      {
        showInvertYSt
          ? (
            <Tooltip title={<span className="txt-sv-tp">Invert Y-Axis</span>}>
              <span>
                <MuButton
                  className={
                    classNames(
                      focusStyle(isInvertedYSt, classes),
                      'btn-sv-bar-invert-y',
                    )
                  }
                  onClick={() => toggleInvertYAct()}
                >
                  <SwapVertOutlinedIcon className={classes.icon} />
                </MuButton>
              </span>
            </Tooltip>
          )
          : null
      }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  isfocusZoomSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.ZOOMIN,
  showInvertYSt: Cfg.showInvertY(state.layout),
  isInvertedYSt: Boolean(state.yInverted),
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
    toggleInvertYAct: toggleInvertY,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Zoom));
