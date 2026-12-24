/* eslint-disable prefer-object-spread */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';

import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { MuButton, commonStyle } from './common';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      btnYes: {
        color: 'green',
      },
      btnNo: {
        color: 'red',
      },
      btnTxtConfirm: {
        fontFamily: 'Helvetica',
        fontSize: 12,
      },
    },
    commonStyle,
  )
);

interface TriBtnContent {
  tp: string;
}

interface TriBtnProps {
  classes: Record<string, string>;
  layoutSt: string;
  content: TriBtnContent;
  cb: () => void;
  children: React.ReactNode;
  isClearAllDisabled?: boolean;
}

interface TriBtnState {
  toggled: boolean;
}

class TriBtn extends React.Component<TriBtnProps, TriBtnState> {
  constructor(props: TriBtnProps) {
    super(props);

    this.state = {
      toggled: false,
    };

    this.onToggle = this.onToggle.bind(this);
    this.renderStageOne = this.renderStageOne.bind(this);
    this.renderStageTwo = this.renderStageTwo.bind(this);
  }

  onToggle(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    e.preventDefault();
    const { toggled } = this.state;
    this.setState({ toggled: !toggled });
  }

  renderStageOne() {
    const {
      content, layoutSt, children, isClearAllDisabled,
    } = this.props;
    const { tp } = content;
    const title = <span className="txt-sv-tp">{ tp }</span>;

    return (
      <Tooltip title={title}>
        <span>
          <MuButton
            className={
              classNames(
                'btn-sv-bar-one',
              )
            }
            disabled={(isClearAllDisabled === false ? false : (Cfg.btnCmdMpy(layoutSt)
              && Cfg.btnCmdIntg(layoutSt)))}
            onClick={this.onToggle}
          >
            { children }
          </MuButton>
        </span>
      </Tooltip>
    );
  }

  renderStageTwo() {
    const {
      classes, layoutSt, cb,
    } = this.props;
    const onExec = (e: React.MouseEvent<HTMLButtonElement>) => {
      cb();
      this.onToggle(e);
    };

    return (
      // eslint-disable-next-line react/jsx-props-no-spreading
      <span {...({ disabled: Cfg.btnCmdMpy(layoutSt) && Cfg.btnCmdIntg(layoutSt) } as AnyRecord)}>
        <span className={classNames(classes.txtLabel, 'txt-sv-bar-desc')}>
          Delete ALL?
        </span>
        <MuButton
          className={
            classNames(
              'btn-sv-bar-yes',
            )
          }
          onClick={onExec}
        >
          <span className={classNames(classes.txt, classes.btnYes, 'txt-sv-bar-yes')}>Y</span>
        </MuButton>
        <MuButton
          className={
            classNames(
              'btn-sv-bar-no',
            )
          }
          onClick={this.onToggle}
        >
          <span className={classNames(classes.txt, classes.btnNo, 'txt-sv-bar-no')}>N</span>
        </MuButton>
      </span>
    );
  }

  render() {
    const { toggled } = this.state;

    return (
      !toggled
        ? this.renderStageOne()
        : this.renderStageTwo()
    );
  }
}

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
  }, dispatch)
);

(TriBtn as React.ComponentType<TriBtnProps>).defaultProps = {
  isClearAllDisabled: false,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(TriBtn));
