/* eslint-disable prefer-object-spread, react/jsx-one-expression-per-line,
react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  FormControl, InputLabel, Select, MenuItem,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import { updateWaveLength as updateWavelength } from '../../actions/wavelength';
import Format from '../../helpers/format';
import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import { LIST_WAVE_LENGTH } from '../../constants/list_wavelength';
import type { WavelengthOption } from '../../constants/list_wavelength';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      fieldShift: {
        width: 160,
      },
      fieldLayout: {
        width: 100,
      },
    },
    commonStyle,
  )
);

const wavelengthSelect = (
  classes: Record<string, string>,
  waveLengthSt: WavelengthOption | AnyRecord,
  layoutSt: string,
  updateWavelengthAct: typeof updateWavelength,
) => {
  if (!Format.isXRDLayout(layoutSt)) {
    return null;
  }

  const onChange = (e: SelectChangeEvent<WavelengthOption | AnyRecord>) => (
    updateWavelengthAct(e.target.value)
  );

  return (
    <FormControl
      className={classNames(classes.fieldLayout)}
      variant="outlined"
    >
      <InputLabel id="select-wavelength-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Wavelength (nm)
      </InputLabel>
      <Select
        labelId="select-wavelength-label"
        label="Wavelength"
        value={waveLengthSt}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-layout')}
      >
        {
          LIST_WAVE_LENGTH.map((item, idx) => { // eslint-disable-line
            const itemKey = `${item.label}-${item.value}-${item.unit}-${idx}`;
            return (
              <MenuItem value={item as unknown as string} key={itemKey}>
                <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
                  {item.label} ({item.value} {item.unit})
                </span>
              </MenuItem>
            );
          })
        }
      </Select>
    </FormControl>
  );
};

interface WavelengthProps {
  classes: Record<string, string>;
  layoutSt: string;
  waveLengthSt: WavelengthOption | AnyRecord;
  updateWavelengthAct: typeof updateWavelength;
}

const Wavelength = ({
  classes, waveLengthSt, layoutSt, updateWavelengthAct,
}: WavelengthProps) => {
  if (!Format.isXRDLayout(layoutSt)) return null;
  return (
    <span className={classes.groupRight}>
      { wavelengthSelect(classes, waveLengthSt, layoutSt, updateWavelengthAct) }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  waveLengthSt: state.wavelength as WavelengthOption | AnyRecord,
  layoutSt: state.layout as string,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    updateWavelengthAct: updateWavelength,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Wavelength));
