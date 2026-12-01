/* eslint-disable react/function-component-definition, react/jsx-one-expression-per-line,
react/jsx-boolean-value */
import React from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  FormControl, InputLabel, OutlinedInput, Select, MenuItem, ToggleButton, ToggleButtonGroup,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import { LIST_LAYOUT } from '../../constants/list_layout';
import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import { setCyclicVoltaAreaValue, setCyclicVoltaAreaUnit, toggleCyclicVoltaDensity } from '../../actions/cyclic_voltammetry';
import type { RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => ({
  ...commonStyle,
  fieldArea: {
    width: 100,
  },
  fieldUnit: {
    width: 75,
  },
  toggleGroup: {
    height: 30,
    marginLeft: 8,
  },
  toggleBtn: {
    fontSize: 10,
    padding: '0 6px',
    height: 30,
    minHeight: 30,
    lineHeight: '30px',
    textTransform: 'none',
  },
});

const units = ['cm²', 'mm²'];

interface CvDensityControlsProps {
  classes: Record<string, string>;
  layoutSt: string;
  areaValue: number | string;
  areaUnit: string;
  useCurrentDensity: boolean;
  setAreaValueAct: typeof setCyclicVoltaAreaValue;
  setAreaUnitAct: typeof setCyclicVoltaAreaUnit;
  toggleDensityAct: typeof toggleCyclicVoltaDensity;
}

const CvDensityControls = ({
  classes, layoutSt, areaValue, areaUnit, useCurrentDensity,
  setAreaValueAct, setAreaUnitAct, toggleDensityAct,
}: CvDensityControlsProps) => {
  if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) return null;

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === '') {
      setAreaValueAct('');
      return;
    }
    const val = parseFloat(raw);
    if (Number.isNaN(val)) return;
    if (val < 0) return;
    setAreaValueAct(val);
  };
  const handleAreaBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const val = parseFloat(raw);
    if (raw === '' || Number.isNaN(val) || val <= 0) {
      setAreaValueAct(1.0);
    }
  };
  const handleUnitChange = (e: SelectChangeEvent<string>) => {
    const newUnit = e.target.value;
    const currVal = areaValue;
    if (currVal !== '' && Number.isFinite(Number(currVal))) {
      const num = Number(currVal);
      const from = areaUnit;
      const to = newUnit;
      let converted = num;
      if (from === 'cm²' && to === 'mm²') converted = num * 100.0;
      if (from === 'mm²' && to === 'cm²') converted = num / 100.0;
      setAreaValueAct(converted);
    }
    setAreaUnitAct(newUnit);
  };
  const handleToggle = (
    _: React.MouseEvent<HTMLElement>, // eslint-disable-line @typescript-eslint/no-unused-vars
    val: string | null,
  ) => {
    if (val === null) return;
    const shouldBeDensity = (val === 'density');
    if (shouldBeDensity !== useCurrentDensity) {
      toggleDensityAct();
    }
  };

  return (
    <span className={classes.group}>
      <FormControl className={classNames(classes.fieldArea)} variant="outlined" disabled={!useCurrentDensity}>
        <InputLabel htmlFor="cv-area" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>WE-ECSA</InputLabel>
        <OutlinedInput
          id="cv-area"
          label="WE-ECSA"
          type="number"
          inputProps={{ step: '0.0001', min: '0' }}
          value={areaValue}
          onChange={handleAreaChange}
          onBlur={handleAreaBlur}
          className={classNames(classes.txtInput, 'input-sv-bar-layout')}
          disabled={!useCurrentDensity}
        />
      </FormControl>
      <FormControl className={classNames(classes.fieldUnit)} variant="outlined" disabled={!useCurrentDensity}>
        <InputLabel id="cv-area-unit" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
          Unit
        </InputLabel>
        <Select
          value={areaUnit}
          onChange={handleUnitChange}
          labelId="cv-area-unit"
          label="Unit"
          className={classNames(classes.selectInput, 'input-sv-bar-layout')}
          disabled={!useCurrentDensity}
        >
          {units.map((u) => (
            <MenuItem key={u} value={u}>
              <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
                {u}
              </span>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <ToggleButtonGroup
        exclusive
        size="small"
        value={useCurrentDensity ? 'density' : 'current'}
        onChange={handleToggle}
        className={classNames(classes.selectInput, classes.toggleGroup, 'input-sv-bar-layout')}
      >
        <ToggleButton value="current" className={classNames(classes.txtOpt, classes.toggleBtn)}>
          Current
        </ToggleButton>
        <ToggleButton value="density" className={classNames(classes.txtOpt, classes.toggleBtn)}>
          Current / Area
        </ToggleButton>
      </ToggleButtonGroup>
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  areaValue: state.cyclicvolta.areaValue as number | string,
  areaUnit: state.cyclicvolta.areaUnit as string,
  useCurrentDensity: state.cyclicvolta.useCurrentDensity as boolean,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setAreaValueAct: setCyclicVoltaAreaValue,
    setAreaUnitAct: setCyclicVoltaAreaUnit,
    toggleDensityAct: toggleCyclicVoltaDensity,
  }, dispatch)
);

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(CvDensityControls));
