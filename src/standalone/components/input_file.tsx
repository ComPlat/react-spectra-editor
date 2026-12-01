/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import Dropzone from 'react-dropzone';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';

import withStyles from '../../helpers/with_styles';
import { addFileInit } from '../actions/action_file';
import type { StandaloneRootState } from '../reducers/index';
import type { WithStylesProps } from '../../types/index';

import { dropBox, hint } from './styles';

const styles = () => ({
  baseDD: dropBox,
  hint,
});

const tpHint = (classes: Record<string, string>) => (
  <ul className={classNames(classes.hint, 'txt-sv-tp')}>
    <li>*.dx, *.jdx, *.JCAMP, *.RAW, *.mz(X)ML, *.cdf</li>
    <li>*.zip (Bruker FID folder)</li>
    <li>up to 200 MB</li>
  </ul>
);

const msgDefault = 'Add Spectrum';

const content = (classes: Record<string, string>, desc: string) => (
  <Tooltip
    title={tpHint(classes)}
    placement="bottom"
  >
    <span>{desc}</span>
  </Tooltip>
);

interface InputFileProps extends WithStylesProps {
  classes: Record<string, string>;
  srcFileSt: File | false;
  addFileInitAct: typeof addFileInit;
}

function InputFile({
  classes, srcFileSt, addFileInitAct,
}: InputFileProps) {
  const fileName = srcFileSt && srcFileSt.name;
  const onDrop = (files: File[]) => addFileInitAct({ file: files[0] });
  const desc = fileName || msgDefault;

  return (
    <Dropzone
      onDrop={onDrop}
      disabled={false}
    >
      {
        ({ getRootProps, getInputProps }) => (
          <div
            {...getRootProps()}
            className={classes.baseDD}
          >
            <input {...getInputProps()} />
            { content(classes, desc) }
          </div>
        )
      }
    </Dropzone>
  );
}

const mapStateToProps = (state: StandaloneRootState) => (
  {
    srcFileSt: state.file.src,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    addFileInitAct: addFileInit,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(InputFile));
