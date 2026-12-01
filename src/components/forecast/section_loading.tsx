import React from 'react';

import CircularProgress from '@mui/material/CircularProgress';
import ErrorOutline from '@mui/icons-material/ErrorOutline';

const styleLoading: React.CSSProperties = {
  alignItems: 'center',
  display: 'flex',
  height: '100%',
  justifyContent: 'center',
};

interface SectionLoadingState {
  loading: boolean;
}

class SectionLoading extends React.Component<Record<string, unknown>, SectionLoadingState> {
  timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor(props: Record<string, unknown>) {
    super(props);

    this.state = {
      loading: true,
    };
  }

  componentDidMount() {
    this.timeoutId = setTimeout(() => this.setState({ loading: false }), 5000);
  }

  componentWillUnmount() {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  renderLoading() {
    return (
      <div style={styleLoading}>
        <CircularProgress style={{ color: 'blue', fontSize: 50 }} />
      </div>
    );
  }

  renderNotFound() {
    return (
      <div style={styleLoading}>
        <ErrorOutline style={{ color: '#ffc107', fontSize: 50, margin: 20 }} />
        <h3>Structure Not Found</h3>
      </div>
    );
  }

  render() {
    const { loading } = this.state;

    return (
      loading
        ? this.renderLoading()
        : this.renderNotFound()
    );
  }
}

export default SectionLoading;
