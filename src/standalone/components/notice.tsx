/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { compose, bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import { connect } from 'react-redux';
import classNames from 'classnames';

import {
  Snackbar, SnackbarContent, IconButton,
} from '@mui/material';
import type { Theme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import {
  green, amber,
} from '@mui/material/colors';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';

import withStyles from '../../helpers/with_styles';
import { manualClear } from '../actions/action_notice';
import type { StandaloneRootState } from '../reducers/index';
import type { NoticeState, NoticeVariant } from '../reducers/reducer_notice';
import type { WithStylesProps } from '../../types/index';

interface LegacySpacing {
  unit?: number;
}

const stylesBar = (theme: Theme) => ({
  success: {
    backgroundColor: green[600],
  },
  error: {
    backgroundColor: theme.palette.error.dark,
  },
  info: {
    backgroundColor: theme.palette.primary.dark,
  },
  warning: {
    backgroundColor: amber[700],
  },
  icon: {
    fontSize: 20,
  },
  iconVariant: {
    opacity: 0.9,
    marginRight: (theme.spacing as unknown as LegacySpacing).unit,
  },
  message: {
    display: 'flex',
    alignItems: 'center',
  },
});

const variantIcon = {
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
};

interface BarContentProps extends WithStylesProps {
  classes: Record<string, string>;
  className: string;
  message: React.ReactNode;
  onClose: (event?: React.SyntheticEvent | Event, reason?: string) => void;
  open: boolean;
  variant: NoticeVariant;
}

function BarContent(props: BarContentProps) {
  const {
    classes, className, message, onClose, variant, open, ...other
  } = props;
  const Icon = variantIcon[variant];

  return (
    <Snackbar
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
    >
      <SnackbarContent
        className={classNames(classes[variant], className)}
        aria-describedby="client-snackbar"
        message={(
          <span
            id="client-snackbar"
            className={classNames(classes.message, 'txt-notice')}
          >
            <Icon className={classNames(classes.icon, classes.iconVariant)} />
            {message}
          </span>
        )}
        action={[
          <IconButton
            key="close"
            aria-label="Close"
            color="inherit"
            className={classes.close}
            onClick={onClose}
            size="large"
          >
            <CloseIcon className={classes.icon} />
          </IconButton>,
        ]}
        {...other}
      />
    </Snackbar>
  );
}

const BarContentWrapper = withStyles(stylesBar)(BarContent);

// - - - - - - - - - - - - - - - - - - - - - - - - - - -
//
// Notice
//
// - - - - - - - - - - - - - - - - - - - - - - - - - - -
const stylesNotice = (theme: Theme) => ({
  margin: {
    margin: (theme.spacing as unknown as LegacySpacing).unit,
  },
});

function BarContentMain(
  variant: NoticeVariant,
  className: string,
  message: React.ReactNode,
  open: boolean,
  onClose: (event?: React.SyntheticEvent | Event, reason?: string) => void,
) {
  return (
    <BarContentWrapper
      variant={variant}
      className={className}
      message={message}
      open={open}
      onClose={onClose}
    />
  );
}

interface NoticeProps extends WithStylesProps {
  classes: Record<string, string>;
  noticeSt: NoticeState;
  manualClearAct: typeof manualClear;
}

function Notice({
  classes, noticeSt, manualClearAct,
}: NoticeProps) {
  const { status, message } = noticeSt;

  return (
    <div>
      {
        status && message
          ? BarContentMain(
            status,
            classes.margin,
            message,
            Boolean(status),
            manualClearAct,
          )
          : null
      }
    </div>
  );
}

const mapStateToProps = (state: StandaloneRootState) => (
  {
    noticeSt: state.notice,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    manualClearAct: manualClear,
  }, dispatch)
);

export default compose<React.ComponentType<WithStylesProps>>(
  withStyles(stylesNotice),
  connect(mapStateToProps, mapDispatchToProps),
)(Notice);
