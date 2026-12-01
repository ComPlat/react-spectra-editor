/* eslint-disable prefer-object-spread, react/jsx-one-expression-per-line,
react/function-component-definition, max-len */
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  FormControl, InputLabel, Select, MenuItem,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import { LIST_LAYOUT } from '../../constants/list_layout';
import { LIST_AXES } from '../../constants/list_axes';
import { updateXAxis, updateYAxis } from '../../actions/axes';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const listLayoutToShow: string[] = [LIST_LAYOUT.CYCLIC_VOLTAMMETRY];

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

const axisX = (
  classes: Record<string, string>,
  layoutSt: string,
  axesUnitsSt: AnyRecord,
  updateXAxisAct: typeof updateXAxis,
  curveSt: AnyRecord,
) => {
  const optionsAxisX = LIST_AXES.x;
  const options = optionsAxisX[layoutSt];
  const { curveIdx } = curveSt;
  const onChange = (e: SelectChangeEvent<string>) => (
    updateXAxisAct({ value: e.target.value, curveIndex: curveIdx })
  );
  const { axes } = axesUnitsSt;
  let selectedAxes = axes[curveIdx];
  if (!selectedAxes) {
    selectedAxes = { xUnit: '', yUnit: '' };
  }
  const { xUnit } = selectedAxes;
  return (
    <FormControl
      className={classNames(classes.fieldLayout)}
      variant="outlined"
    >
      <Select
        labelId="select-x-axis-label"
        label="x-Axis"
        value={xUnit}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-layout')}
      >
        {
          options.map((item) => (
            <MenuItem value={item} key={item}>
              <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
                {
                  item === '' ? 'Default' : item
                }
              </span>
            </MenuItem>
          ))
        }
      </Select>
      <InputLabel id="select-x-axis-label" className={classNames(classes.txtLabelTopInput)}>
        x-Axis
      </InputLabel>
    </FormControl>
  );
};

const axisY = (
  classes: Record<string, string>,
  layoutSt: string,
  axesUnitsSt: AnyRecord,
  updateYAxisAct: typeof updateYAxis,
  curveSt: AnyRecord,
) => {
  const optionsAxisX = LIST_AXES.y;
  const options = optionsAxisX[layoutSt];
  const { curveIdx } = curveSt;
  const onChange = (e: SelectChangeEvent<string>) => (
    updateYAxisAct({ value: e.target.value, curveIndex: curveIdx })
  );
  const { axes } = axesUnitsSt;
  let selectedAxes = axes[curveIdx];
  if (!selectedAxes) {
    selectedAxes = { xUnit: '', yUnit: '' };
  }
  const yUnit = '';
  return (
    <FormControl
      className={classNames(classes.fieldLayout)}
      variant="outlined"
      disabled
    >
      <Select
        labelId="select-y-axis-label"
        label="y-Axis"
        value={yUnit}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-layout')}
        disabled
      >
        {
          options.map((item) => (
            <MenuItem value={item} key={item}>
              <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
                {
                  item === '' ? 'Default' : item
                }
              </span>
            </MenuItem>
          ))
        }
      </Select>
      <InputLabel id="select-y-axis-label" className={classNames(classes.txtLabelTopInput)}>
        y-Axis
      </InputLabel>
    </FormControl>
  );
};

const showSelect = (
  classes: Record<string, string>,
  layoutSt: string,
  curveSt: AnyRecord,
  axesUnitsSt: AnyRecord,
  updateXAxisAct: typeof updateXAxis,
  updateYAxisAct: typeof updateYAxis,
) => {
  if (!listLayoutToShow.includes(layoutSt)) {
    return null;
  }

  return (
    <span>
      { axisX(classes, layoutSt, axesUnitsSt, updateXAxisAct, curveSt) }
      { axisY(classes, layoutSt, axesUnitsSt, updateYAxisAct, curveSt) }
    </span>
  );
};

interface ChangeAxesProps {
  classes: Record<string, string>;
  layoutSt: string;
  curveSt: AnyRecord;
  axesUnitsSt: AnyRecord;
  updateXAxisAct: typeof updateXAxis;
  updateYAxisAct: typeof updateYAxis;
}

const ChangeAxes = ({
  classes, layoutSt, curveSt, axesUnitsSt, updateXAxisAct, updateYAxisAct,
}: ChangeAxesProps) => {
  const { curveIdx } = curveSt;
  const axes = axesUnitsSt?.axes || [];

  useEffect(() => {
    if (layoutSt !== LIST_LAYOUT.CYCLIC_VOLTAMMETRY) return;
    const selectedAxes = axes[curveIdx] || { yUnit: '' };
    if (selectedAxes.yUnit !== '') {
      updateYAxisAct({ value: '', curveIndex: curveIdx });
    }
  }, [layoutSt, axes, curveIdx, updateYAxisAct]);

  if (!listLayoutToShow.includes(layoutSt)) return null;

  return (
    <span className={classes.groupRight} data-testid="ChangeAxes">
      { showSelect(classes, layoutSt, curveSt, axesUnitsSt, updateXAxisAct, updateYAxisAct) }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  curveSt: state.curve as AnyRecord,
  axesUnitsSt: state.axesUnits as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    updateXAxisAct: updateXAxis,
    updateYAxisAct: updateYAxis,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(ChangeAxes));
