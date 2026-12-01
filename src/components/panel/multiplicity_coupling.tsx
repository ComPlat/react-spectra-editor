import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import {
  TextField, InputAdornment,
} from '@mui/material';

import { updateMpyJ } from '../../actions/multiplicity';
import withStyles from '../../helpers/with_styles';
import type { AnyRecord, WithStylesProps } from '../../types/index';

const styles = () => ({
  jDiv: {
    height: 28,
  },
  jTxt: {
    margin: '0 5px 4px 60px',
  },
  moExtTxt: {
    margin: '0 5px 0 5x',
    fontSize: '0.8rem',
    fontFamily: 'Helvetica',
  },
  txtField: {
    width: 260,
    margin: '0 3px 0 3px',
  },
  txtInput: {
    color: 'white',
    fontSize: '0.9rem',
    fontFamily: 'Helvetica',
    height: 24,
  },
});

const txtJ = () => (
  <InputAdornment position="start">
    <span className="txt-cmd-j">
      J&nbsp;=
    </span>
  </InputAdornment>
);

const txtHz = () => (
  <InputAdornment position="end">
    <span className="txt-cmd-hz">
      Hz
    </span>
  </InputAdornment>
);

export interface MpyCouplingOwnProps extends WithStylesProps {
  row: AnyRecord;
}

interface MpyCouplingProps extends MpyCouplingOwnProps {
  classes: Record<string, string>;
  updateMpyJAct: typeof updateMpyJ;
}

interface MpyCouplingState {
  focus: boolean;
  tmpVal: string | false;
}

class MpyCoupling extends React.Component<MpyCouplingProps, MpyCouplingState> {
  constructor(props: MpyCouplingProps) {
    super(props);

    this.state = {
      focus: false,
      tmpVal: false,
    };

    this.onFocus = this.onFocus.bind(this);
    this.onBlur = this.onBlur.bind(this);
    this.onChange = this.onChange.bind(this);
  }

  onFocus() {
    this.setState({ focus: true });
  }

  onBlur() {
    const { row, updateMpyJAct } = this.props;
    const { tmpVal } = this.state;
    const { xExtent } = row;
    this.setState({ focus: false, tmpVal: false });
    updateMpyJAct({ xExtent, value: tmpVal });
  }

  onChange(e: React.ChangeEvent<HTMLInputElement>) {
    this.setState({ tmpVal: e.target.value });
  }

  render() {
    const { classes, row } = this.props;
    const { focus, tmpVal } = this.state;
    const value = focus && (tmpVal || tmpVal === '') ? tmpVal : row.jStr;

    return (
      <div className={classNames(classes.jDiv)}>
        <span className={classNames(classes.moExtTxt, classes.jTxt, 'txt-sv-panel-head')}>
          <TextField
            className={classNames(classes.txtField, 'txt-cmd-field')}
            placeholder="-"
            value={value}
            margin="none"
            InputProps={{
              startAdornment: txtJ(),
              endAdornment: txtHz(),
              className: classNames(classes.txtInput, 'txt-sv-input-label'),
            }}
            onChange={this.onChange}
            onFocus={this.onFocus}
            onBlur={this.onBlur}
            variant="outlined"
          />
        </span>
      </div>
    );
  }
}

const mapStateToProps = () => (
  {
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    updateMpyJAct: updateMpyJ,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(MpyCoupling));
