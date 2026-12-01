/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition */
import React from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Select, MenuItem, FormControl, InputLabel,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import {
  toggleIsAscend, toggleIsIntensity,
  updateOperation, updateDecimal,
} from '../../actions/submit';
import { setLcmsIntegrationsExport } from '../../actions/hplc_ms';
import BtnSubmit from './r05_submit_btn';
import BtnPredict from './r06_predict_btn';
import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import Format from '../../helpers/format';
import { LIST_LAYOUT } from '../../constants/list_layout';
import type { AnyRecord, RootState, StylesMap } from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {
      fieldOrder: {
        width: 90,
      },
      fieldIntensity: {
        width: 90,
      },
      fieldDecimal: {
        width: 80,
      },
      fieldLcmsIntegrationsExport: {
        width: 148,
        minWidth: 148,
      },
      fieldOpertaion: {
        width: 120,
      },
    },
    commonStyle,
  )
);

const ascendSelect = (
  classes: Record<string, string>,
  hideSwitch: boolean,
  isAscendSt: boolean,
  toggleIsAscendAct: typeof toggleIsAscend,
) => {
  if (hideSwitch) return null;

  return (
    <FormControl
      className={classNames(classes.fieldOrder)}
      variant="outlined"
    >
      <InputLabel id="select-sort-peaks-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Write Peaks
      </InputLabel>
      <Select
        labelId="select-sort-peaks-label"
        label="Write Peaks"
        value={isAscendSt}
        onChange={toggleIsAscendAct}
        className={classNames(classes.selectInput, 'input-sv-bar-order')}
      >
        <MenuItem value={true as unknown as string} key="ascend">
          <span className={classNames(classes.txtOpt, 'option-sv-bar-ascend')}>
            Ascend
          </span>
        </MenuItem>
        <MenuItem value={false as unknown as string} key="descend">
          <span className={classNames(classes.txtOpt, 'option-sv-bar-descend')}>
            Descend
          </span>
        </MenuItem>
      </Select>
    </FormControl>
  );
};

const intensitySelect = (
  classes: Record<string, string>,
  hideSwitch: boolean,
  isIntensitySt: boolean,
  toggleIsIntensityAct: typeof toggleIsIntensity,
) => {
  if (hideSwitch) return null;

  return (
    <FormControl
      className={classNames(classes.fieldIntensity)}
      variant="outlined"
    >
      <InputLabel id="select-intensity-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Write Intensity
      </InputLabel>
      <Select
        labelId="select-intensity-label"
        label="Write Intensity"
        value={isIntensitySt}
        onChange={toggleIsIntensityAct}
        className={classNames(classes.selectInput, 'input-sv-bar-intensity')}
        // input={
        //   (
        //     <OutlinedInput
        //       className={classNames(classes.selectInput, 'input-sv-bar-intensity')}
        //       labelWidth={100}
        //     />
        //   )
        // }
      >
        <MenuItem value={true as unknown as string} key="ascend">
          <span className={classNames(classes.txtOpt, 'option-sv-bar-show')}>
            Show
          </span>
        </MenuItem>
        <MenuItem value={false as unknown as string} key="descend">
          <span className={classNames(classes.txtOpt, 'option-sv-bar-hide')}>
            Hide
          </span>
        </MenuItem>
      </Select>
    </FormControl>
  );
};

const decimalSelect = (
  classes: Record<string, string>,
  hideSwitch: boolean,
  decimalSt: number | string,
  updateDecimalAct: typeof updateDecimal,
) => {
  if (hideSwitch) return null;
  const decimals = [0, 1, 2, 3, 4];
  const options = decimals.map((d) => (
    <MenuItem value={d} key={d}>
      <span className={classNames(classes.txtOpt, 'option-sv-bar-decimal')}>
        {d}
      </span>
    </MenuItem>
  ));

  return (
    <FormControl
      className={classNames(classes.fieldDecimal)}
      variant="outlined"
    >
      <InputLabel id="select-decimal-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Decimal
      </InputLabel>
      <Select
        labelId="select-decimal-label"
        label="Decimal"
        value={decimalSt}
        onChange={updateDecimalAct}
        className={classNames(classes.selectInput, 'input-sv-bar-decimal')}
        // input={
        //   (
        //     <OutlinedInput
        //       className={classNames(classes.selectInput, 'input-sv-bar-decimal')}
        //       labelWidth={60}
        //     />
        //   )
        // }
      >
        { options }
      </Select>
    </FormControl>
  );
};

const lcmsIntegrationsExportSelect = (
  classes: Record<string, string>,
  layoutSt: string,
  value: string,
  onChange: (e: SelectChangeEvent<string>) => void,
) => {
  if (layoutSt !== LIST_LAYOUT.LC_MS) return null;
  const v = ['percent', 'area', 'both'].includes(value) ? value : 'percent';
  return (
    <FormControl
      className={classNames(classes.fieldLcmsIntegrationsExport)}
      variant="outlined"
    >
      <InputLabel
        id="select-lcms-intg-export-label"
        className={classNames(classes.selectLabel, 'select-sv-bar-label')}
      >
        Integrations text
      </InputLabel>
      <Select
        labelId="select-lcms-intg-export-label"
        label="Integrations text"
        value={v}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-lcms-intg-export')}
      >
        <MenuItem value="percent">
          <span className={classNames(classes.txtOpt)}>Percent only</span>
        </MenuItem>
        <MenuItem value="area">
          <span className={classNames(classes.txtOpt)}>Area (AUC) only</span>
        </MenuItem>
        <MenuItem value="both">
          <span className={classNames(classes.txtOpt)}>Percent and area</span>
        </MenuItem>
      </Select>
    </FormControl>
  );
};

const operationSelect = (
  classes: Record<string, string>,
  operations: AnyRecord[],
  operation: AnyRecord,
  onChangeSelect: (e: SelectChangeEvent<string>) => void,
) => {
  const options = operations.map((o) => (
    <MenuItem value={o.name} key={o.name}>
      <span className={classNames(classes.txtOpt, 'option-sv-bar-operation')}>{o.name}</span>
    </MenuItem>
  ));

  const operationNames = operations.map((o) => o.name);
  const selectedValue = operationNames.includes(operation?.name)
    ? (operation.name as string)
    : (operations[0].name as string);

  return (
    <FormControl
      className={classNames(classes.fieldOpertaion)}
      variant="outlined"
    >
      <InputLabel id="select-submit-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Submit
      </InputLabel>
      <Select
        labelId="select-submit-label"
        label="Submit"
        value={selectedValue}
        onChange={onChangeSelect}
        className={classNames(classes.selectInput, 'input-sv-bar-operation')}
        // input={
        //   (
        //     <OutlinedInput
        //       className={classNames(classes.selectInput, 'input-sv-bar-operation')}
        //       labelWidth={50}
        //     />
        //   )
        // }
      >
        { options }
      </Select>
    </FormControl>
  );
};

const selectOperation = (
  name: string,
  operations: AnyRecord[],
  updateOperationAct: typeof updateOperation,
) => {
  let operation: AnyRecord | boolean = false;
  operations.forEach((o) => {
    if (o.name === name) {
      operation = o;
    }
  });
  updateOperationAct(operation);
};

interface SubmitOwnProps {
  feature: AnyRecord;
  forecast: AnyRecord;
  editorOnly: boolean;
  operations: AnyRecord[];
  hideSwitch: boolean;
  disabled: boolean;
}

interface SubmitProps extends SubmitOwnProps {
  classes: Record<string, string>;
  operationSt: AnyRecord;
  isAscendSt: boolean;
  isIntensitySt: boolean;
  isEmWaveSt: boolean;
  decimalSt: number | string;
  toggleIsAscendAct: typeof toggleIsAscend;
  toggleIsIntensityAct: typeof toggleIsIntensity;
  updateOperationAct: typeof updateOperation;
  updateDecimalAct: typeof updateDecimal;
  layoutSt: string;
  lcmsIntegrationsExportSt: string;
  setLcmsIntegrationsExportAct: typeof setLcmsIntegrationsExport;
}

const Submit = ({
  operations, classes, feature, forecast, editorOnly, hideSwitch, disabled,
  isAscendSt, isIntensitySt, operationSt, decimalSt, isEmWaveSt,
  layoutSt, lcmsIntegrationsExportSt,
  toggleIsAscendAct, toggleIsIntensityAct,
  updateOperationAct, updateDecimalAct,
  setLcmsIntegrationsExportAct,
}: SubmitProps) => {
  const onChangeSelect = (e: SelectChangeEvent<string>) => (
    selectOperation(e.target.value, operations, updateOperationAct)
  );
  const onLcmsIntegrationsExport = (e: SelectChangeEvent<string>) => (
    setLcmsIntegrationsExportAct(e.target.value)
  );

  if (!operations || operations.length === 0) return null;

  return (
    <span className={classes.groupRightMost}>
      {
        ascendSelect(
          classes, hideSwitch, isAscendSt, toggleIsAscendAct,
        )
      }
      {
        intensitySelect(
          classes, (hideSwitch || !isEmWaveSt), isIntensitySt, toggleIsIntensityAct,
        )
      }
      {
        decimalSelect(
          classes, hideSwitch, decimalSt, updateDecimalAct,
        )
      }
      {
        lcmsIntegrationsExportSelect(
          classes,
          layoutSt,
          lcmsIntegrationsExportSt,
          onLcmsIntegrationsExport,
        )
      }
      {
        editorOnly
          ? null
          : (
            <BtnPredict
              feature={feature}
              forecast={forecast}
            />
          )
      }
      {
        operationSelect(
          classes, operations, operationSt, onChangeSelect,
        )
      }
      <BtnSubmit
        feature={feature}
        isAscend={isAscendSt}
        isIntensity={isIntensitySt}
        operation={operationSt}
        disabled={disabled}
      />
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  isEmWaveSt: Format.isEmWaveLayout(state.layout),
  isAscendSt: state.submit.isAscend as boolean,
  isIntensitySt: state.submit.isIntensity as boolean,
  decimalSt: state.submit.decimal as number | string,
  operationSt: state.submit.operation as AnyRecord,
  lcmsIntegrationsExportSt: (state.hplcMs?.lcmsIntegrationsExport as string) || 'percent',
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    toggleIsAscendAct: toggleIsAscend,
    toggleIsIntensityAct: toggleIsIntensity,
    updateOperationAct: updateOperation,
    updateDecimalAct: updateDecimal,
    setLcmsIntegrationsExportAct: setLcmsIntegrationsExport,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Submit));
