/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';
import Dropzone from 'react-dropzone';
import classNames from 'classnames';

import Tooltip from '@mui/material/Tooltip';

import withStyles from '../../helpers/with_styles';
import { addMolInit } from '../actions/action_mol';
import type { StandaloneRootState } from '../reducers/index';
import type { MolState } from '../reducers/reducer_mol';
import type { WithStylesProps } from '../../types/index';

import { dropBox, hint } from './styles';

const styles = () => ({
  baseDD: dropBox,
  hint,
});

const tpHint = (classes: Record<string, string>) => (
  <ul className={classNames(classes.hint, 'txt-sv-tp')}>
    <li>*.mol</li>
    <li>up to 200 MB</li>
  </ul>
);

const msgDefault = 'Add Molfile';

const showByMolfile = (molSt: MolState): string => {
  const { src, mass } = molSt;
  if (src) {
    const txtMass = parseFloat(String(mass)).toFixed(2);
    return `${src.name} (${txtMass} g/mol)`;
  }

  return msgDefault;
};

const content = (classes: Record<string, string>, desc: string) => (
  <Tooltip
    title={tpHint(classes)}
    placement="bottom"
  >
    <span>{desc}</span>
  </Tooltip>
);

interface InputMolProps extends WithStylesProps {
  classes: Record<string, string>;
  molSt: MolState;
  addMolInitAct: typeof addMolInit;
}

function InputMol({
  classes, molSt, addMolInitAct,
}: InputMolProps) {
  const onDrop = (mols: File[]) => addMolInitAct({ mol: mols[0] });

  const desc = showByMolfile(molSt);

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
    molSt: state.mol,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    addMolInitAct: addMolInit,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(InputMol));
