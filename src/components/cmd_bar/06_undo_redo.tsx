/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition, max-len */
import React from 'react';
import { connect } from 'react-redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';
import { ActionCreators as UndoActionCreators } from 'redux-undo';

import Tooltip from '@mui/material/Tooltip';
import RedoOutlinedIcon from '@mui/icons-material/RedoOutlined';
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined';

import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle } from './common';
import type { RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
  )
);

interface UndoRedoProps {
  classes: Record<string, string>;
  canUndo: boolean;
  canRedo: boolean;
  onUndoAct: () => void;
  onRedoAct: () => void;
}

const UndoRedo = ({
  classes, canUndo, canRedo, onUndoAct, onRedoAct,
}: UndoRedoProps) => (
  <span className={classes.group}>
    <Tooltip title={<span className="txt-sv-tp">Undo</span>}>
      <span>
        <MuButton
          className={
            classNames(
              'btn-sv-bar-undo',
            )
          }
          disabled={!canUndo}
          onClick={onUndoAct}
        >
          <UndoOutlinedIcon className={classes.icon} />
        </MuButton>
      </span>
    </Tooltip>
    <Tooltip title={<span className="txt-sv-tp">Redo</span>}>
      <span>
        <MuButton
          className={
            classNames(
              'btn-sv-bar-redo',
            )
          }
          disabled={!canRedo}
          onClick={onRedoAct}
        >
          <RedoOutlinedIcon className={classes.icon} />
        </MuButton>
      </span>
    </Tooltip>
  </span>
);

const canUndoFunc = (state: RootState): boolean => (
  state.editPeak.past.length > 0
    || state.integration.past.length > 0
    || state.multiplicity.past.length > 0
);

const canRedoFunc = (state: RootState): boolean => (
  state.editPeak.future.length > 0
    || state.integration.future.length > 0
    || state.multiplicity.future.length > 0
);

const mapStateToProps = (state: RootState) => ({
  canUndo: canUndoFunc(state),
  canRedo: canRedoFunc(state),
});

const mapDispatchToProps = (dispatch: Dispatch) => ({
  onUndoAct: () => {
    dispatch(UndoActionCreators.undo());
  },
  onRedoAct: () => {
    dispatch(UndoActionCreators.redo());
  },
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(UndoRedo));
