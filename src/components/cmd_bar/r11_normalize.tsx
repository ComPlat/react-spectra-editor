/* eslint-disable prefer-object-spread, react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import HeightOutlinedIcon from '@mui/icons-material/HeightOutlined';
import Tooltip from '@mui/material/Tooltip';

import { setCurvesNormalized } from '../../actions/curve';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle, focusStyle } from './common';
import type { RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface NormalizeProps {
  classes: Record<string, string>;
  isNormalizedSt: boolean;
  setCurvesNormalizedAct: typeof setCurvesNormalized;
}

const Normalize = ({
  classes, isNormalizedSt, setCurvesNormalizedAct,
}: NormalizeProps) => {
  const onToggle = () => setCurvesNormalizedAct(!isNormalizedSt);
  const title = isNormalizedSt
    ? 'Show original intensities'
    : 'Normalize spectra (highest peaks = 100 %)';

  return (
    <span className={classes.group} data-testid="Normalize">
      <Tooltip title={<span className="txt-sv-tp">{title}</span>}>
        <span>
          <MuButton
            className={
              classNames(
                focusStyle(isNormalizedSt, classes),
                'btn-sv-bar-normalize',
              )
            }
            onClick={onToggle}
          >
            <HeightOutlinedIcon className={classes.icon} />
          </MuButton>
        </span>
      </Tooltip>
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  isNormalizedSt: !!state.curve.isNormalized,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setCurvesNormalizedAct: setCurvesNormalized,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Normalize));
