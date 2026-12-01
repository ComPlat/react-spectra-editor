/* eslint-disable react/function-component-definition, react/destructuring-assignment,
max-len */
import React from 'react';
import classNames from 'classnames';
import SvgFileZoomPan from '@complat/react-svg-file-zoom-pan';

import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import ErrorOutline from '@mui/icons-material/ErrorOutline';
import HighlightOff from '@mui/icons-material/HighlightOff';
import HelpOutline from '@mui/icons-material/HelpOutline';
import Help from '@mui/icons-material/Help';
import {
  Grid, Tooltip, TextField, CircularProgress,
} from '@mui/material';
import CloudOff from '@mui/icons-material/CloudOff';

import SectionLoading from './section_loading';
import type { PredictionsShape } from '../../helpers/forecast';
import type { AnyRecord } from '../../types/index';

const titleStyle: React.CSSProperties = {
  backgroundColor: '#f5f5f5',
  border: '2px solid #e3e3e3',
  borderRadius: '10px',
  lineHeight: '200px',
  marginBottom: 10,
  marginTop: 10,
  marginLeft: 40,
  textAlign: 'center',
  width: '70%',
};

const txtStyle: React.CSSProperties = {
  lineHeight: '20px',
};

const TxtLabel = (
  classes: Record<string, string>,
  label: React.ReactNode,
  extClsName = 'txt-label',
): React.ReactElement => (
  <span
    className={classNames(classes.txtLabel, extClsName)}
  >
    { label }
  </span>
);

const StatusIcon = (status?: string | null): React.ReactElement | null => {
  switch (status) {
    case 'accept':
      return (
        <Tooltip
          title={<span className="txt-sv-tp">Accept</span>}
          placement="left"
        >
          <CheckCircleOutline style={{ color: '#4caf50' }} />
        </Tooltip>
      );
    case 'warning':
      return (
        <Tooltip
          title={<span className="txt-sv-tp">Warning</span>}
          placement="left"
        >
          <ErrorOutline style={{ color: '#ffc107' }} />
        </Tooltip>
      );
    case 'reject':
      return (
        <Tooltip
          title={<span className="txt-sv-tp">Reject</span>}
          placement="left"
        >
          <HighlightOff style={{ color: '#e91e63' }} />
        </Tooltip>
      );
    case 'missing':
      return (
        <Tooltip
          title={<span className="txt-sv-tp">Missing</span>}
          placement="left"
        >
          <HelpOutline style={{ color: '#5d4037' }} />
        </Tooltip>
      );
    case 'unknown':
      return (
        <Tooltip
          title={<span className="txt-sv-tp">Not Support</span>}
          placement="left"
        >
          <Help style={{ color: '#5d4037' }} />
        </Tooltip>
      );
    default:
      return null;
  }
};

const ConfidenceLabel = (
  classes: Record<string, string>,
  confidence?: number | null,
  extClsName = 'txt-label',
): React.ReactElement => {
  if (!confidence) return <span> - - </span>;
  const confidenceDp = parseFloat(
    String(Math.round(confidence * 100) / 100),
  ).toFixed(2);

  return (
    <span
      className={classNames(classes.txtLabel, extClsName)}
    >
      { `${confidenceDp} %` }
    </span>
  );
};

export type InputFuncCb =
  | React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  | false
  | null
  | undefined;

const sectionInput = (
  classes: Record<string, string>,
  molecule: string,
  inputFuncCb?: InputFuncCb,
): React.ReactElement | null => {
  if (!inputFuncCb) return null;

  return (
    <div
      className={classNames(classes.inputRoot)}
    >
      <Grid container>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label={TxtLabel(classes, 'Molfile', 'txt-mol-label')}
            margin="normal"
            multiline
            onChange={inputFuncCb}
            rows="2"
            variant="outlined"
            value={molecule}
          />
        </Grid>
      </Grid>
    </div>
  );
};

const SectionRunning = () => (
  <div style={titleStyle}>
    <h2 style={txtStyle}>
      <CircularProgress style={{ color: 'blue', fontSize: 50 }} />
      <br />
      <br />
      <p>The server is making predictions...</p>
    </h2>
  </div>
);

const SectionMissMatch = () => (
  <div style={titleStyle}>
    <h2 style={txtStyle}>
      <ErrorOutline style={{ color: 'red', fontSize: 50 }} />
      <p className="txt-predict-fail">Peak & Element count mismatch!</p>
      <p className="txt-predict-fail">
        <sup>1</sup>
        H multiplicity count should not be more than the proton group count. Multiplicity must be assigned manulally before predictions.
      </p>
      <p className="txt-predict-fail">
        <sup>13</sup>
        C peak count should not be more than the carbon count, and solvent peaks should be excluded.
      </p>
    </h2>
  </div>
);

const SectionNoService = () => (
  <div style={titleStyle}>
    <h2 style={txtStyle}>
      <CloudOff style={{ color: 'red', fontSize: 50 }} />
      <p>Service is not available.</p>
      <p>Please try it again later.</p>
    </h2>
  </div>
);

const SectionUnknown = () => (
  <div style={titleStyle}>
    <h2 style={txtStyle}>
      <HelpOutline style={{ color: 'purple', fontSize: 50 }} />
      <p>Unknown state.</p>
    </h2>
  </div>
);

const notToRenderAnalysis = (pds?: PredictionsShape | null): React.ReactElement | false => {
  if (!pds) return <div />;
  if (pds.running) return <SectionRunning />;
  if (!pds.outline || !pds.outline.code) return <div />;

  if (pds.outline.code >= 500) return <SectionNoService />;
  if (pds.outline.code === 400) return <SectionMissMatch />;
  if (pds.outline.code >= 300) return <SectionUnknown />;
  return false;
};

const sectionSvg = (
  classes: Record<string, string>,
  predictions?: PredictionsShape | null,
): React.ReactElement | null => {
  const renderMsg = notToRenderAnalysis(predictions);
  if (renderMsg) return null;

  if (!predictions || !predictions.output) return null;
  const { result } = predictions.output;
  const firstResult = result && (result[0] as AnyRecord | undefined);
  const targetSvg = firstResult && firstResult.svgs && firstResult.svgs[0];
  if (!targetSvg) return <SectionLoading />;
  return (
    <SvgFileZoomPan
      svg={targetSvg}
      duration={300}
      resize
    />
  );
};

export {
  TxtLabel, StatusIcon, ConfidenceLabel,
  sectionInput, notToRenderAnalysis,
  sectionSvg,
};
