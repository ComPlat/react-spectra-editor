import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import Button from '@mui/material/Button';

import {
  VerifyMsExt, VerifyJcampExt,
} from '../utils/util_file';
import {
  submitForm,
} from '../actions/action_form';
import type { StandaloneRootState } from '../reducers/index';
import type { FileState } from '../reducers/reducer_file';

// `sx`, not a JSS class: MUI's own button styles would otherwise win.
const btnSx = {
  borderRadius: '8px',
  fontSize: 15,
  height: 44,
  px: 3,
  textTransform: 'none',
};

const btnSubmit = (isValidExt: boolean, submitFormAct: typeof submitForm) => (
  <Button
    disabled={!isValidExt}
    variant="contained"
    color="primary"
    disableElevation
    className="txt-sv-subBtn"
    sx={btnSx}
    onClick={submitFormAct}
  >
    Submit
  </Button>
);

interface InputFormProps {
  fileSt: FileState;
  submitFormAct: typeof submitForm;
}

function InputForm({
  fileSt,
  submitFormAct,
}: InputFormProps) {
  const { src } = fileSt;
  const isValidMsExt = VerifyMsExt(src);
  const isValidJcampExt = VerifyJcampExt(src);
  const isValidExt = isValidMsExt || isValidJcampExt;

  return (
    btnSubmit(isValidExt, submitFormAct)
  );
}

const mapStateToProps = (state: StandaloneRootState) => (
  {
    fileSt: state.file,
  }
);

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    submitFormAct: submitForm,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(InputForm);
