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

import { updateDetector } from '../../actions/detector';
import Format from '../../helpers/format';
import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import { LIST_DETECTORS } from '../../constants/list_detectors';
import type { DetectorOption } from '../../constants/list_detectors';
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

const detectorSelect = (
  classes: Record<string, string>,
  detectorSt: AnyRecord,
  curveSt: AnyRecord,
  layoutSt: string,
  updateDetectorAct: typeof updateDetector,
) => {
  if (!Format.isSECLayout(layoutSt)) {
    return null;
  }

  const { curveIdx } = curveSt;
  const { curves } = detectorSt;

  const getSelectedDetectorForCurve = (targetCurveIdx: number): DetectorOption | string => {
    const targetCurve = curves.find((curve: AnyRecord) => curve.curveIdx === targetCurveIdx);

    return targetCurve ? targetCurve.selectedDetector : '';
  };

  const selectedDetector = getSelectedDetectorForCurve(curveIdx);

  const onChange = (e: SelectChangeEvent<DetectorOption | string>) => (
    updateDetectorAct({ curveIdx, selectedDetector: e.target.value })
  );

  return (
    <FormControl
      className={classNames(classes.fieldLayout)}
    >
      <InputLabel id="select-detector-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Detector
      </InputLabel>
      <Select
        labelId="select-detector-label"
        label="Detector"
        value={selectedDetector}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-layout')}
      >
        <MenuItem value="" key="detector-empty">
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')} />
        </MenuItem>
        {
          LIST_DETECTORS.map((item, idx) => (
            <MenuItem
              value={item as unknown as string}
              key={item?.name || (item as AnyRecord)?.id || `detector-${idx}`}
            >
              <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
                {item.name}
              </span>
            </MenuItem>
          ))
        }
      </Select>
    </FormControl>
  );
};

interface DetectorProps {
  classes: Record<string, string>;
  layoutSt: string;
  curveSt: AnyRecord;
  updateDetectorAct: typeof updateDetector;
  detectorSt: AnyRecord;
}

const Detector = ({
  classes, detectorSt, curveSt, layoutSt, updateDetectorAct,
}: DetectorProps) => {
  if (!Format.isSECLayout(layoutSt)) return null;
  return (
    <span className={classes.groupRight}>
      { detectorSelect(classes, detectorSt, curveSt, layoutSt, updateDetectorAct) }
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  detectorSt: state.detector as AnyRecord,
  curveSt: state.curve as AnyRecord,
  layoutSt: state.layout as string,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    updateDetectorAct: updateDetector,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Detector));
