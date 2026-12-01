/* eslint-disable prefer-object-spread, react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';
import TroubleshootIcon from '@mui/icons-material/Troubleshoot';

import { setUiSweepType } from '../../actions/ui';
import { MuButton, commonStyle, focusStyle } from './common';
import { LIST_UI_SWEEP_TYPE } from '../../constants/list_ui';
import Format from '../../helpers/format';
import withStyles from '../../helpers/with_styles';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface PeakGroupOwnProps {
  feature?: AnyRecord | null;
  graphIndex: number;
}

interface PeakGroupProps extends PeakGroupOwnProps {
  classes: Record<string, string>;
  isSelectingGroupSt: boolean;
  setUiSweepTypeAct: typeof setUiSweepType;
}

const PeakGroup = ({
  classes, feature, isSelectingGroupSt, setUiSweepTypeAct,
  graphIndex,
}: PeakGroupProps) => {
  if (!feature || !feature.operation) {
    return null;
  }
  const { operation } = feature;
  const { layout } = operation || {};
  if (!layout || !Format.isLCMsLayout(layout)) {
    return null;
  }
  const onSelectPeakGroup = () => {
    const payload = {
      graphIndex,
      sweepType: LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT,
    };
    setUiSweepTypeAct(payload);
  };

  return (
    <span className={classes.group} data-testid="Zoom">
      <Tooltip title={<span className="txt-sv-tp">Select peak group</span>}>
        <MuButton
          className={
            classNames(
              focusStyle(isSelectingGroupSt, classes),
              'btn-sv-bar-zoomin',
            )
          }
          onClick={onSelectPeakGroup}
        >
          <TroubleshootIcon className={classNames(classes.icon, classes.iconWp)} />
        </MuButton>
      </Tooltip>
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  isSelectingGroupSt: state.ui.sweepType === LIST_UI_SWEEP_TYPE.PEAK_GROUP_SELECT,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiSweepTypeAct: setUiSweepType,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(PeakGroup));
