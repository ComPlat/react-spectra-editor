/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import Dropzone from 'react-dropzone';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';

import withStyles from '../../helpers/with_styles';
import { addPredJsonInit, addPredJsonFail } from '../actions/action_predict';
import { parsePredictionJson } from '../utils/util_predict';
import type { StandaloneRootState } from '../reducers/index';
import type { PredictState } from '../reducers/reducer_predict';
import type { WithStylesProps } from '../../types/index';

import { dropBox, dropBoxMuted, hint } from './styles';

const styles = () => ({
  baseDD: { ...dropBox, ...dropBoxMuted },
  hint,
});

const tpHint = (classes: Record<string, string>) => (
  <ul className={classNames(classes.hint, 'txt-sv-tp')}>
    <li>optional</li>
    <li>a prediction *.json saved by ChemSpectra</li>
    <li>up to 200 MB</li>
  </ul>
);

const msgDefault = '(Optional) Add Prediction';
const msgExist = 'Predicted';

const content = (classes: Record<string, string>, desc: string) => (
  <Tooltip
    title={tpHint(classes)}
    placement="bottom"
  >
    <span>{desc}</span>
  </Tooltip>
);

interface InputPredJsonProps extends WithStylesProps {
  classes: Record<string, string>;
  predictSt: PredictState;
  addPredJsonInitAct: typeof addPredJsonInit;
  addPredJsonFailAct: typeof addPredJsonFail;
}

function InputPredJson({
  classes, addPredJsonInitAct, addPredJsonFailAct, predictSt,
}: InputPredJsonProps) {
  const hasPredict = predictSt.output.result.length !== 0;
  const desc = hasPredict ? msgExist : msgDefault;

  const onDrop = (files: File[]) => {
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const str = typeof reader.result === 'string' ? reader.result : '';
      const prediction = parsePredictionJson(str);
      if (prediction) {
        addPredJsonInitAct(prediction);
      } else {
        addPredJsonFailAct();
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <Dropzone
      onDrop={onDrop}
    >
      {
        ({ getRootProps, getInputProps }) => (
          <div
            {...getRootProps()}
            className={classNames(classes.baseDD)}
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
    predictSt: state.predict,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    addPredJsonInitAct: addPredJsonInit,
    addPredJsonFailAct: addPredJsonFail,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(InputPredJson));
