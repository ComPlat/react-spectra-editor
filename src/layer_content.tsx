/* eslint-disable react/function-component-definition */
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import ViewerLine from './components/d3_line/index';
import ViewerRect from './components/d3_rect/index';
import ForecastViewer from './components/forecast_viewer';
import Format from './helpers/format';
import type { AnyRecord, RootState } from './types/index';

export interface LayerContentOwnProps {
  topic: AnyRecord;
  feature: AnyRecord;
  features?: AnyRecord[]; // eslint-disable-line react/no-unused-prop-types
  cLabel: string;
  xLabel: string;
  yLabel: string;
  forecast: AnyRecord;
  operations: AnyRecord[];
}

interface LayerContentStateProps {
  layoutSt: string;
}

type LayerContentProps = LayerContentOwnProps & LayerContentStateProps;

interface LayoutFlags {
  showForecast: boolean;
  isNmr: boolean;
  isIr: boolean;
  isMs: boolean;
  isUvvis: boolean;
  isXRD: boolean;
  isLCMs: boolean;
}

const extractLayout = (
  forecast: AnyRecord | null | undefined,
  layoutSt: string,
): LayoutFlags => {
  const safeForecast = forecast && typeof forecast === 'object' ? forecast : {};
  const isEmpty = Object.keys(safeForecast).length === 0
    && safeForecast.constructor === Object;
  const isNmr = Format.isNmrLayout(layoutSt);
  const isMs = Format.isMsLayout(layoutSt);
  const isLCMs = Format.isLCMsLayout(layoutSt);
  const isIr = Format.isIrLayout(layoutSt);
  const isUvvis = Format.isUvVisLayout(layoutSt) || Format.isHplcUvVisLayout(layoutSt);
  const isXRD = Format.isXRDLayout(layoutSt);
  const showForecast = !isEmpty && (isNmr || isIr || isUvvis || isXRD);
  return {
    showForecast, isNmr, isIr, isMs, isUvvis, isXRD, isLCMs,
  };
};

const Content: React.FC<LayerContentProps> = ({
  topic, feature, cLabel, xLabel, yLabel, forecast, operations, layoutSt,
}) => {
  const {
    showForecast, isNmr, isIr, isMs, isUvvis, isXRD, isLCMs,
  } = extractLayout(forecast, layoutSt);

  if (showForecast) {
    return (
      <ForecastViewer
        topic={topic}
        cLabel={cLabel}
        xLabel={xLabel}
        yLabel={yLabel}
        feature={feature}
        forecast={forecast}
        isNmr={isNmr}
        isIr={isIr}
        isUvvis={isUvvis}
        isXRD={isXRD}
        operations={operations}
      />
    );
  }

  if (isMs) {
    return (
      <ViewerRect
        topic={topic}
        cLabel={cLabel}
        xLabel={xLabel}
        yLabel={yLabel}
        feature={feature}
        isHidden={false}
      />
    );
  }

  if (isLCMs) {
    return (
      <ViewerRect
        topic={topic}
        cLabel={cLabel}
        xLabel={xLabel}
        yLabel={yLabel}
        feature={feature}
        isHidden={false}
      />
    );
  }

  return (
    <ViewerLine
      topic={topic}
      cLabel={cLabel}
      xLabel={xLabel}
      yLabel={yLabel}
      feature={feature}
      isHidden={false}
    />
  );
};

const mapStateToProps = (state: RootState): LayerContentStateProps => ({
  layoutSt: state.layout,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({}, dispatch)
);

export default connect(mapStateToProps, mapDispatchToProps)(Content);
