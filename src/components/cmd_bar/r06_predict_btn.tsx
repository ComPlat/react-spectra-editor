/* eslint-disable prefer-object-spread, function-paren-newline,
max-len, react/function-component-definition,
function-call-argument-newline */
import React from 'react';
import { connect } from 'react-redux';
import classNames from 'classnames';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Tooltip, Button,
} from '@mui/material';
import type { ButtonProps } from '@mui/material/Button';
import GpsFixedOutlinedIcon from '@mui/icons-material/GpsFixedOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';

import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import Format from '../../helpers/format';
import { carbonFeatures } from '../../helpers/carbonFeatures';
import type { CarbonMultiplicityState } from '../../helpers/carbonFeatures';
import { extractPeaksEdit } from '../../helpers/extractPeaksEdit';
import type { EditPeakState } from '../../helpers/converter';
import { setUiViewerType } from '../../actions/ui';
import { LIST_UI_VIEWER_TYPE } from '../../constants/list_ui';
import { Convert2Scan, Convert2Thres } from '../../helpers/chem';
import { curvePredictions, hasCurvePredictions } from '../../helpers/forecast';
import type {
  AnyRecord, RootState, StylesMap, WithStylesProps,
} from '../../types/index';

const styles = (): StylesMap => (
  Object.assign(
    {},
    commonStyle,
    {
      tTxt: {
        fontSize: '0.8rem',
        fontFamily: 'Helvetica',
        marginRight: 5,
      },
      btnWidthUnknown: {
        minWidth: 30,
        width: 30,
      },
      btnWidthIr: {
        minWidth: 30,
        width: 30,
      },
      btnWidthNmr: {
        minWidth: 80,
        width: 80,
      },
    },
  )
);

const MuPredictButton = withStyles({
  root: {
    border: '1px solid #ccc',
    borderRadius: 4,
    fontFamily: 'Helvetica',
    fontSize: 20,
    height: 30,
    lineHeight: '20px',
    padding: 0,
  },
})(Button as React.ComponentType<ButtonProps & WithStylesProps>);

const onClickFail = (layoutSt: string, simuCount: number, realCount: number) => {
  const feature = Format.is13CLayout(layoutSt) ? 'peak' : 'multiplet';

  return () => alert(`Selected ${feature} count (${realCount}) must be larger than 0, and must be eqal or less than simulated count (${simuCount}).`); // eslint-disable-line
};

const onClickReady = (
  forecast: AnyRecord,
  peaksEdit: AnyRecord[],
  layoutSt: string,
  scan: unknown,
  shiftSt: AnyRecord,
  thres: unknown,
  analysis: AnyRecord,
  integrationSt: AnyRecord,
  multiplicitySt: AnyRecord,
  setUiViewerTypeAct: typeof setUiViewerType,
  curveSt: AnyRecord,
) => {
  const { btnCb } = forecast;
  if (!btnCb) {
    return () => alert('[Developer Warning] You need to implement btnCb in forecast!'); // eslint-disable-line
  }

  return () => {
    setUiViewerTypeAct(LIST_UI_VIEWER_TYPE.ANALYSIS);

    return (
      btnCb({
        peaks: peaksEdit,
        layout: layoutSt,
        scan,
        thres,
        analysis,
        integration: integrationSt,
        multiplicity: multiplicitySt,
        shift: shiftSt,
        curveSt,
      })
    );
  };
};

const onClickUnknown = (
  forecast: AnyRecord,
  peaksEdit: AnyRecord[],
  layoutSt: string,
  scan: unknown,
  shiftSt: AnyRecord,
  thres: unknown,
  analysis: AnyRecord,
  integrationSt: AnyRecord,
  multiplicitySt: AnyRecord,
  curveSt: AnyRecord,
) => {
  const { refreshCb } = forecast;
  if (!refreshCb) {
    return () => alert('[Developer Warning] You need to implement refreshCb in forecast!'); // eslint-disable-line
  }

  return () => (
    refreshCb({
      peaks: peaksEdit,
      layout: layoutSt,
      scan,
      shift: shiftSt,
      thres,
      analysis,
      integration: integrationSt,
      multiplicity: multiplicitySt,
      curveSt,
    })
  );
};

const counterText = (
  classes: Record<string, string>,
  isIr: boolean,
  realCount: number,
  uniqCount: number,
  simuCount: number,
) => (
  isIr
    ? null
    : (
      <span className={classNames(classes.tTxt, 'txt-sv-panel-txt')}>
        { `${realCount}/${uniqCount}/${simuCount}` }
      </span>
    )
);

const renderBtnPredict = (
  classes: Record<string, string>,
  isIr: boolean,
  realCount: number,
  uniqCount: number,
  simuCount: number,
  color: string,
  btnWidthCls: string,
  onClick: () => void,
) => (
  <Tooltip
    title={
      (
        <div>
          <span className="txt-sv-tp">Predict</span>
          <br />
          <span className="txt-sv-tp">
            - Selected features must be eqal or less than simulated features.
          </span>
        </div>
      )
    }
  >
    <MuPredictButton
      className={
        classNames(
          'btn-sv-bar-submit', btnWidthCls,
        )
      }
      style={{ color }}
      onClick={onClick}
    >
      {
        counterText(classes, isIr, realCount, uniqCount, simuCount)
      }
      <GpsFixedOutlinedIcon className={classes.icon} />
    </MuPredictButton>
  </Tooltip>
);

const renderBtnUnknown = (
  classes: Record<string, string>,
  onClick: () => void,
) => (
  <Tooltip
    title={
      (
        <div>
          <span className="txt-sv-tp">Refresh Simulation</span>
          <br />
          <span className="txt-sv-tp">
            - Simulation must be refreshed before making a prediction.
          </span>
          <br />
          <span className="txt-sv-tp">
            - If you continue to see this button after clicking it, the server is not ready. Please wait for a while.
          </span>
        </div>
      )
    }
  >
    <MuPredictButton
      className={
        classNames(
          'btn-sv-bar-submit', classes.btnWidthUnknown,
        )
      }
      style={{ color: 'orange' }}
      onClick={onClick}
    >
      <HelpOutlineOutlinedIcon className={classes.icon} />
    </MuPredictButton>
  </Tooltip>
);

interface BtnPredictOwnProps {
  feature: AnyRecord;
  forecast: AnyRecord;
}

interface BtnPredictProps extends BtnPredictOwnProps {
  classes: Record<string, string>;
  layoutSt: string;
  simulationSt: AnyRecord;
  editPeakSt: EditPeakState;
  scanSt: AnyRecord;
  shiftSt: AnyRecord;
  thresSt: { value: number | boolean; [key: string]: any };
  integrationSt: AnyRecord;
  multiplicitySt: CarbonMultiplicityState;
  forecastSt: AnyRecord;
  setUiViewerTypeAct: typeof setUiViewerType;
  curveSt: AnyRecord;
}

const BtnPredict = ({
  classes, feature, forecast,
  layoutSt, simulationSt, editPeakSt, scanSt, shiftSt, thresSt,
  integrationSt, multiplicitySt, forecastSt,
  setUiViewerTypeAct, curveSt,
}: BtnPredictProps) => {
  const is13Cor1H = Format.is13CLayout(layoutSt) || Format.is1HLayout(layoutSt);
  const isIr = Format.isIrLayout(layoutSt);
  if (!(is13Cor1H || isIr)) return null;

  const oriPeaksEdit = extractPeaksEdit(feature, editPeakSt, thresSt, shiftSt, layoutSt);
  const peaksEdit = Format.rmShiftFromPeaks(oriPeaksEdit, shiftSt);
  const scan = Format.isMsLayout(layoutSt) ? Convert2Scan(feature, scanSt) : 0;
  const thres = Convert2Thres(feature, thresSt);
  const simuCount = simulationSt.nmrSimPeaks.length;
  const uniqCount = [...new Set(simulationSt.nmrSimPeaks)].length;
  const analysis = hasCurvePredictions(forecastSt)
    ? curvePredictions(forecastSt, curveSt.curveIdx)
    : forecast.predictions;
  let realCount = 0;
  if (Format.is13CLayout(layoutSt)) {
    realCount = carbonFeatures(peaksEdit, multiplicitySt).length;
  } else {
    const { curveIdx } = curveSt;
    const { multiplicities } = multiplicitySt;
    const selectedMultiplicity = multiplicities[curveIdx];
    const { stack } = selectedMultiplicity;
    realCount = stack.length;
  }

  if (is13Cor1H && simuCount === 0) {
    const onClickUnknownCb = onClickUnknown(
      forecast, peaksEdit, layoutSt, scan, shiftSt, thres,
      analysis, integrationSt, multiplicitySt, curveSt,
    );
    return renderBtnUnknown(classes, onClickUnknownCb);
  }

  const predictable = isIr || (simuCount >= realCount && realCount > 0);
  const color = predictable ? 'green' : 'red';

  const onClick = predictable
    ? (
      onClickReady(
        forecast, peaksEdit, layoutSt, scan, shiftSt, thres,
        analysis, integrationSt, multiplicitySt, setUiViewerTypeAct, curveSt,
      )
    )
    : onClickFail(layoutSt, simuCount, realCount);

  const btnWidthCls = isIr ? classes.btnWidthIr : classes.btnWidthNmr;

  return (
    renderBtnPredict(
      classes, isIr, realCount, uniqCount, simuCount, color, btnWidthCls, onClick,
    )
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  simulationSt: state.simulation as AnyRecord,
  editPeakSt: state.editPeak.present as EditPeakState,
  scanSt: state.scan as AnyRecord,
  shiftSt: state.shift as AnyRecord,
  thresSt: state.threshold.list[state.curve.curveIdx] as {
    value: number | boolean;
    [key: string]: any;
  },
  integrationSt: state.integration.present as AnyRecord,
  multiplicitySt: state.multiplicity.present as CarbonMultiplicityState,
  curveSt: state.curve as AnyRecord,
  forecastSt: state.forecast as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setUiViewerTypeAct: setUiViewerType,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(BtnPredict));
