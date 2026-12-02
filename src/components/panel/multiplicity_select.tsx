/* eslint-disable react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  FormControl, TextField,
} from '@mui/material';

import { selectMpyType } from '../../actions/multiplicity';
import withStyles from '../../helpers/with_styles';
import type { AnyRecord, WithStylesProps } from '../../types/index';

const Styles = () => ({
  formControl: {
    minWidth: 50,
    margin: '2px 3px 0 3px',
  },
  txtField: {
    width: 120,
    margin: '3px 3px 3px 3px',
  },
  txtInput: {
    height: 24,
    fontSize: '0.9rem',
    fontFamily: 'Helvetica',
    color: 'white',
  },
});

export interface MpySelectOwnProps extends WithStylesProps {
  target: AnyRecord;
}

interface MpySelectProps extends MpySelectOwnProps {
  classes: Record<string, string>;
  selectMpyTypeAct: typeof selectMpyType;
}

const MpySelect = ({
  classes, target, selectMpyTypeAct,
}: MpySelectProps) => {
  const { mpyType, xExtent } = target;
  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => (
    selectMpyTypeAct({ xExtent, mpyType: e.target.value })
  );
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => (
    selectMpyTypeAct({ xExtent, mpyType: e.target.value })
  );
  const onEnterPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      selectMpyTypeAct({ xExtent, mpyType: (e.target as HTMLInputElement).value });
    }
  };

  return (
    <FormControl
      className={classNames(classes.formControl)}
      variant="outlined"
    >
      <TextField
        className={classNames(classes.txtField, 'txt-cmd-field')}
        value={mpyType}
        margin="none"
        variant="outlined"
        InputProps={{
          className: classNames(classes.txtInput, 'txt-sv-input-label'),
        }}
        onChange={onChange}
        onBlur={onBlur}
        onKeyPress={onEnterPress}
      />
    </FormControl>
  );
};

const mapStateToProps = () => (
  {}
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    selectMpyTypeAct: selectMpyType,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(Styles)(MpySelect));
