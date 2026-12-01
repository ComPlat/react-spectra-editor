import Format from './format';
import type { AnyRecord } from '../types/index';

const btnCmdAnaViewer = (layoutSt?: string | null): boolean => (
  Format.isMsLayout(layoutSt)
    || Format.isLCMsLayout(layoutSt)
    || Format.isRamanLayout(layoutSt)
    || Format.is19FLayout(layoutSt)
    || Format.isUvVisLayout(layoutSt)
    || Format.isHplcUvVisLayout(layoutSt)
    || Format.isTGALayout(layoutSt)
    || Format.isDSCLayout(layoutSt)
    || Format.isXRDLayout(layoutSt)
    || Format.is31PLayout(layoutSt)
    || Format.is15NLayout(layoutSt)
    || Format.is29SiLayout(layoutSt)
    || Format.isCyclicVoltaLayout(layoutSt)
    || Format.isCDSLayout(layoutSt)
    || Format.isSECLayout(layoutSt)
    || Format.isGCLayout(layoutSt)
);

const hideCmdAnaViewer = (): boolean => false;

const btnCmdAddPeak = (layoutSt?: string | null): boolean => Format.isMsLayout(layoutSt);

const btnCmdRmPeak = (layoutSt?: string | null): boolean => Format.isMsLayout(layoutSt);

const btnCmdSetRef = (layoutSt?: string | null): boolean => !Format.isNmrLayout(layoutSt);

const btnCmdIntg = (layoutSt?: string | null): boolean => !(Format.isNmrLayout(layoutSt)|| Format.isHplcUvVisLayout(layoutSt) || Format.isLCMsLayout(layoutSt));  // eslint-disable-line

const showIntegSplitTools = (layoutSt?: string | null): boolean => (
  Format.isHplcUvVisLayout(layoutSt)
);

// Layouts drawn by a view that honours an inverted y-axis (d3_line, d3_multi). The
// MS bar chart and the LC/MS stack do not, so they get neither the toggle nor the
// inversion -- this decides both.
const showInvertY = (layoutSt?: string | null): boolean => (
  !(Format.isMsLayout(layoutSt) || Format.isLCMsLayout(layoutSt))
);

const btnCmdMpy = (layoutSt?: string | null): boolean => !Format.isNmrLayout(layoutSt);

const btnCmdMpyPeak = (
  layoutSt: string | undefined | null,
  mpySt: AnyRecord,
  curveIdx = 0,
): boolean => {
  const { multiplicities } = mpySt;
  let smExtextVal = false;
  if (multiplicities) {
    const selectedMultiplicity = multiplicities[curveIdx];
    if (selectedMultiplicity) {
      const { smExtext } = selectedMultiplicity;
      smExtextVal = smExtext;
    }
  }
  return btnCmdMpy(layoutSt) || !smExtextVal;
};

const hideCmdThres = (layoutSt?: string | null): boolean => Format.isMsLayout(layoutSt);

const btnCmdThres = (thresVal: unknown): boolean => !thresVal;

// const hidePanelPeak = layoutSt => Format.isMsLayout(layoutSt);
const hidePanelPeak = (layoutSt?: string | null): boolean => !(Format.isSECLayout(layoutSt));  // eslint-disable-line

const hidePanelMpy = (layoutSt?: string | null): boolean => !Format.isNmrLayout(layoutSt);

const hidePanelCompare = (layoutSt?: string | null): boolean => !(Format.isIrLayout(layoutSt) || Format.isHplcUvVisLayout(layoutSt) || Format.isXRDLayout(layoutSt));  // eslint-disable-line

const hideSolvent = (layoutSt?: string | null): boolean => !Format.isNmrLayout(layoutSt);

const showTwoThreshold = (layoutSt?: string | null): boolean => (
  Format.isCyclicVoltaLayout(layoutSt)
);

const hidePanelCyclicVolta = (layoutSt?: string | null): boolean => (
  !Format.isCyclicVoltaLayout(layoutSt)
);

const Config = {
  btnCmdAnaViewer,
  hideCmdAnaViewer,
  btnCmdAddPeak,
  btnCmdRmPeak,
  btnCmdSetRef,
  btnCmdIntg,
  showIntegSplitTools,
  showInvertY,
  btnCmdMpy,
  btnCmdMpyPeak,
  hideCmdThres,
  btnCmdThres,
  hidePanelPeak,
  hidePanelMpy,
  hidePanelCompare,
  hideSolvent,
  showTwoThreshold,
  hidePanelCyclicVolta,
};

export default Config;
