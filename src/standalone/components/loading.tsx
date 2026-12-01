import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import { Dialog, CircularProgress, Typography } from '@mui/material';

import withStyles from '../../helpers/with_styles';
import type { StandaloneRootState } from '../reducers/index';
import type { WithStylesProps } from '../../types/index';

const styles = () => ({
  card: {
    alignItems: 'center',
    display: 'flex',
    gap: 16,
    padding: '20px 28px',
  },
});

interface LoadingProps extends WithStylesProps {
  loadingSt: boolean;
  classes: Record<string, string>;
}

// A steady spinner: the default one grows and shrinks its arc, which reads as starting over
// during a long conversion.
function Loading({ loadingSt, classes }: LoadingProps) {
  return (
    <Dialog open={loadingSt}>
      <div className={classes.card} role="status">
        <CircularProgress disableShrink size={32} thickness={4} />
        {/* Typography: the dialog renders outside the page's font scope. */}
        <Typography sx={{ color: '#3e4c59', fontSize: 15 }}>Processing…</Typography>
      </div>
    </Dialog>
  );
}

const mapStateToProps = (state: StandaloneRootState) => (
  {
    loadingSt: state.loading,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Loading));
