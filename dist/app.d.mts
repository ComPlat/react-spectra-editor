import * as redux_undo from 'redux-undo';
import * as redux from 'redux';
import React__default from 'react';

type AnyRecord = Record<string, any>;
interface AppAction<T = any> {
    type: string;
    payload?: T;
    [key: string]: any;
}

type LcmsPolarity = 'positive' | 'negative' | 'neutral';
type LcmsIntegrationsExport = 'percent' | 'area' | 'both';
type SpectrumId = string | number;
interface UvvisSpectrum {
    data: {
        x: number[];
        y: number[];
    };
    integrations: AnyRecord[];
    peaks: AnyRecord[];
    pageValue: number;
}
interface UvvisState {
    listWaveLength: number[] | null;
    selectedWaveLength: SpectrumId | null;
    wavelengthIdx: number;
    spectraList: UvvisSpectrum[];
    currentSpectrum: UvvisSpectrum | null | undefined;
}
interface UvvisSnapshotSpectrum {
    peaks: AnyRecord[];
    integrations: AnyRecord[];
}
interface UvvisEditSnapshot {
    selectedWaveLength: SpectrumId | null;
    wavelengthIdx: number;
    spectraList: UvvisSnapshotSpectrum[];
}
interface UvvisEditHistory {
    past: UvvisEditSnapshot[];
    future: UvvisEditSnapshot[];
}
interface MsPolarityPayload {
    peaks: Array<Array<{
        x: number;
        y: number;
    }>>;
    pageValues: Array<number | null>;
}
interface TicChannelData {
    data: {
        x: number[];
        y: number[];
    };
}
interface TicState {
    currentPageValue: number | null;
    polarity: LcmsPolarity;
    available: Record<LcmsPolarity, boolean>;
    positive: TicChannelData;
    negative: TicChannelData;
    neutral: TicChannelData;
}
interface HplcMsThresholdState {
    isEdit: boolean;
    value: number;
    originalValue: number;
}
interface HplcMsState {
    uvvis: UvvisState;
    ms: Record<LcmsPolarity, MsPolarityPayload>;
    uvvisEditHistory: UvvisEditHistory;
    tic: TicState;
    threshold: HplcMsThresholdState;
    lcmsIntegrationsExport: LcmsIntegrationsExport;
    lcmsDatasetKey: string | number | null;
    layout: string;
}

interface DetectorCurve {
    curveIdx: number;
    selectedDetector: string;
}
interface DetectorState {
    curves: DetectorCurve[];
}

interface AxisUnit {
    xUnit: string;
    yUnit: string;
}
interface AxesState {
    axes: AxisUnit[];
}

interface CurveItem extends AnyRecord {
    layout: string;
    lcmsKind: string;
    lcmsPolarity: string | null;
    topic: any;
    feature: any;
    hasEdit: any;
    integration: any;
    multiplicity: any;
    simulation: any;
    maxminPeak: any;
    color: string;
    curveIdx: number;
    features: any;
    entity: AnyRecord;
    spectra: any;
}
interface CurveState {
    listCurves: CurveItem[];
    curveIdx: number;
    isShowAllCurve: boolean;
    isNormalized: boolean;
}

interface VoltammetryPoint extends AnyRecord {
    x: number;
    y: number;
}
interface VoltammetryPairPeak {
    min: VoltammetryPoint | null;
    max: VoltammetryPoint | null;
    pecker?: VoltammetryPoint | null;
    isRef: boolean;
    e12: number | null;
    createdAt?: number;
    updatedAt?: number;
}
interface VoltammetryShift {
    ref: VoltammetryPairPeak | null;
    val: any;
    prevValue: number;
}
interface VoltammetrySpectraItem {
    list: VoltammetryPairPeak[];
    origin: VoltammetryPairPeak[];
    selectedIdx: number;
    isWorkMaxPeak: boolean;
    jcampIdx: number;
    shift: VoltammetryShift;
    hasRefPeak: boolean;
    history: VoltammetryPairPeak[][];
}
interface VoltammetryState {
    spectraList: VoltammetrySpectraItem[];
    areaValue: number | '';
    areaUnit: string;
    useCurrentDensity: boolean;
}

interface WavelengthItem {
    name: string;
    value: number;
    label: string;
    unit: string;
}

interface JcampOtherItem extends AnyRecord {
    show?: boolean;
}
interface JcampCurve {
    others: JcampOtherItem[];
    addOthersCb: any;
}
interface JcampState {
    selectedIdx: number;
    jcamps: JcampCurve[];
}

interface MetaPeaks {
    intervalL: number | null;
    intervalR: number | null;
    observeFrequency: number | null;
    deltaX: number | null;
    [key: string]: any;
}
interface DscMetaData {
    meltingPoint: number | null;
    tg: number | null;
    [key: string]: any;
}
interface MetaState extends AnyRecord {
    peaks: MetaPeaks;
    dscMetaData: DscMetaData;
}

interface SimulationState extends AnyRecord {
    nmrSimPeaks: any[];
}

interface MultiplicityExtent extends AnyRecord {
    xL: number;
    xU: number;
}
interface MultiplicityItem extends AnyRecord {
    xExtent: MultiplicityExtent;
    mpyType?: string;
    js?: number[];
}
interface CurveMultiplicity {
    stack: MultiplicityItem[];
    shift: number;
    smExtext: MultiplicityExtent | false;
    edited: boolean;
}
interface MultiplicityState {
    selectedIdx: number;
    multiplicities: CurveMultiplicity[];
}

interface IntegrationItem$1 extends AnyRecord {
    xL: number;
    xU: number;
    area: number;
    absoluteArea: number;
    visualSplitGroupId?: string | null;
}
interface CurveIntegration {
    stack: IntegrationItem$1[];
    refArea: number;
    refFactor: number;
    shift: number;
    edited: boolean;
}
interface IntegrationState {
    selectedIdx: number;
    integrations: CurveIntegration[];
}

interface SubmitState {
    isAscend: boolean;
    isIntensity: boolean;
    decimal: number | string;
    operation: AnyRecord;
}

interface SweepExtent {
    xExtent: any;
    yExtent: any;
}
interface UiZoomState {
    graphIndex: number;
    sweepExtent: SweepExtent[];
    sweepTypes: string[];
}
interface UiState {
    viewer: string;
    sweepType: any;
    sweepExtent: any;
    jcampIdx: number;
    subViewerAt: {
        x: number | null;
        y: number | null;
        [key: string]: any;
    };
    zoom: UiZoomState;
}

interface ForecastState {
    predictions: AnyRecord;
    predictionsByCurve: Record<number, AnyRecord>;
    [key: string]: any;
}

interface ScanState {
    target: any;
    count: number;
    isAuto: boolean;
}

interface ShiftRef {
    name: string;
    value: number;
    label?: string | boolean;
    nsdb?: string;
}
interface ShiftPeak {
    x: number;
    y?: number;
    [key: string]: any;
}

interface CurveShift {
    ref: ShiftRef | false;
    peak: ShiftPeak | false | null;
    enable?: boolean;
    [key: string]: any;
}
interface ShiftState {
    selectedIdx: number;
    shifts: CurveShift[];
}

interface StatusState {
    btnSubmit: boolean;
}

interface EditPeakPoint extends AnyRecord {
    x: number;
    y?: number;
}
interface CurveEditPeaks {
    prevOffset: number;
    pos: EditPeakPoint[];
    neg: EditPeakPoint[];
}
interface EditPeakState {
    selectedIdx: number;
    peaks: CurveEditPeaks[];
}

interface ThresholdItem {
    isEdit: boolean;
    value: any;
    upper: any;
    lower: any;
}
interface ThresholdState {
    selectedIdx: number;
    list: ThresholdItem[];
}

interface IntegrationItem {
    xL: number;
    xU: number;
    area: number;
    absoluteArea?: number;
    visualSplitGroupId?: string | null;
    [key: string]: any;
}

interface IntegrationJcampInput {
    stack?: IntegrationItem[];
    refArea?: number;
    refFactor?: number;
    [key: string]: any;
}

interface MultiplicityPeak {
    x: number;
    y: number;
    [key: string]: any;
}

interface CarbonFeatureStackItem {
    peaks: MultiplicityPeak[];
    mpyType: string;
    [key: string]: any;
}
interface CarbonMultiplicityState {
    selectedIdx: number;
    multiplicities: Array<{
        stack: CarbonFeatureStackItem[];
        shift: number;
        [key: string]: any;
    }>;
    [key: string]: any;
}
interface CarbonFeaturePoint {
    x: number;
    y: number;
    [key: string]: any;
}

interface LcmsPageRequest$1 {
    retentionTime?: unknown;
    polarity?: unknown;
    [key: string]: any;
}
interface LcmsMsPageJcampResult {
    jcamp: string;
    selection: AnyRecord;
}

interface Point2D {
    x: number;
    y: number;
    [key: string]: any;
}

interface FormatedLcmsOptions {
    lcmsIntegrationsExport?: string;
    includeIntegrationArea?: boolean;
}
interface QuillOp {
    insert: string;
    attributes?: {
        script: string;
    };
}

declare const FN: {
    toPeakStr: (peaks: Array<{
        x: number | string;
        y: number | string;
    }>) => string;
    extractUvvisLcmsPeaks: (hplcMsSt?: AnyRecord | null) => string;
    buildData: (entity?: AnyRecord | null) => {
        isExist: boolean;
        entity?: AnyRecord;
        xLabel?: string;
        yLabel?: string;
    };
    spectraDigit: (layout?: string | null) => number;
    spectraOps: Record<string, {
        head: string;
        tail: string;
    }>;
    peaksBody: ({ peaks, layout, decimal, shift, isAscend, isIntensity, boundary, integration, atIndex, waveLength, temperature, hplcMsSt, feature, }: AnyRecord) => string;
    peaksWrapper: (layout: string, shift?: AnyRecord | null, atIndex?: number) => {
        head: string;
        tail: string;
    };
    rmRef: <T extends {
        x: number;
    }>(peaks: T[], shift?: AnyRecord | null, atIndex?: number) => T[];
    rmShiftFromPeaks: (peaks: Point2D[], shift?: AnyRecord | null, atIndex?: number) => Point2D[];
    isNmrLayout: (layoutSt?: string | null) => boolean;
    is13CLayout: (layoutSt?: string | null) => boolean;
    is1HLayout: (layoutSt?: string | null) => boolean;
    is19FLayout: (layoutSt?: string | null) => boolean;
    is31PLayout: (layoutSt?: string | null) => boolean;
    is15NLayout: (layoutSt?: string | null) => boolean;
    is29SiLayout: (layoutSt?: string | null) => boolean;
    isMsLayout: (layoutSt?: string | null) => boolean;
    isPlainLayout: (layoutSt?: string | null) => boolean;
    resetAllLayout: (feature?: AnyRecord | null) => string | null;
    isIrLayout: (layoutSt?: string | null) => boolean;
    isRamanLayout: (layoutSt?: string | null) => boolean;
    isUvVisLayout: (layoutSt?: string | null) => boolean;
    isHplcUvVisLayout: (layoutSt?: string | null) => boolean;
    isTGALayout: (layoutSt?: string | null) => boolean;
    isDSCLayout: (layoutSt?: string | null) => boolean;
    isXRDLayout: (layoutSt?: string | null) => boolean;
    isCyclicVoltaLayout: (layoutSt?: string | null) => boolean;
    isCDSLayout: (layoutSt?: string | null) => boolean;
    isSECLayout: (layoutSt?: string | null) => boolean;
    isEmissionsLayout: (layoutSt?: string | null) => boolean;
    isDLSIntensityLayout: (layoutSt?: string | null) => boolean;
    isEmWaveLayout: (layoutSt?: string | null) => boolean;
    isGCLayout: (layoutSt?: string | null) => boolean;
    isLCMsLayout: (layoutSt?: string | null) => boolean;
    fixDigit: (input: unknown, precision?: number) => string;
    clampDecimalPlaces: (value: unknown, fallback?: number) => number;
    formatPeaksByPrediction: (peaks: Array<{
        x: number;
        [key: string]: any;
    }>, layout: string, isAscend: boolean, decimal: number, predictions?: Array<{
        real: number;
        [key: string]: any;
    }>) => string;
    formatedMS: (peaks: Array<{
        x: number | string;
        y: number;
    }>, maxY: number, decimal?: number, isAscend?: boolean) => string;
    formatedEm: (peaks: Array<{
        x: number | string;
        y: number;
    }>, maxY: number, decimal?: number, isAscend?: boolean, isIntensity?: boolean, boundary?: AnyRecord, lowerIsStronger?: boolean) => string;
    calcMpyCenter: (ps: MultiplicityPeak[], shift: number, typ: string) => number;
    compareColors: (idx: number) => string;
    mutiEntitiesColors: (idx: number) => string;
    hasMultiCurves: (layoutSt?: string | null) => boolean;
    isAIFLayout: (layoutSt?: string | null) => boolean;
    isDLSACFLayout: (layoutSt?: string | null) => boolean;
    isNonReversedXLayout: (layoutSt?: string | null) => boolean;
    strNumberFixedDecimal: (number: number, decimal?: number) => string;
    formatedXRD: (peaks: Array<{
        x: number | string;
        y: number;
    }>, isAscend: boolean | undefined, waveLength: {
        label: string;
        value: number | string;
        unit: string;
    }, temperature: number | string) => string;
    strNumberFixedLength: (number: number, maxLength?: number) => string;
    inlineNotation: (layout: string, data: AnyRecord, sampleName?: string) => {
        quillData: QuillOp[];
        formattedString: string;
    };
    formatedLCMS: (hplcMsSt?: AnyRecord | null, isAscend?: boolean, decimal?: number | string | null, options?: FormatedLcmsOptions) => string;
    formatHplcAucPanel: (integration?: AnyRecord | null, feature?: AnyRecord | null) => string;
    formatedHplcUvVis: (peaks: Array<{
        x: number | string;
        y: number;
    }>, decimal?: number, integration?: AnyRecord | null, feature?: AnyRecord | null, isAscend?: boolean) => string;
} & {
    ExtractJcamp: (source: string | ArrayBuffer) => AnyRecord;
    buildLcmsMsPageJcamp: (entities?: AnyRecord[], request?: LcmsPageRequest$1) => LcmsMsPageJcampResult;
    ToXY: (data?: Point2D[] | null) => Array<[number, number]>;
    LIST_LAYOUT: {
        readonly PLAIN: "PLAIN";
        readonly IR: "IR";
        readonly RAMAN: "RAMAN";
        readonly UVVIS: "UV/VIS";
        readonly H1: "1H";
        readonly C13: "13C";
        readonly F19: "19F";
        readonly P31: "31P";
        readonly N15: "15N";
        readonly Si29: "29Si";
        readonly MS: "MS";
        readonly TGA: "THERMOGRAVIMETRIC ANALYSIS";
        readonly XRD: "X-RAY DIFFRACTION";
        readonly HPLC_UVVIS: "HPLC UV/VIS";
        readonly CYCLIC_VOLTAMMETRY: "CYCLIC VOLTAMMETRY";
        readonly CDS: "CIRCULAR DICHROISM SPECTROSCOPY";
        readonly SEC: "SIZE EXCLUSION CHROMATOGRAPHY";
        readonly AIF: "AIF";
        readonly EMISSIONS: "Emissions";
        readonly DLS_ACF: "DLS ACF";
        readonly DLS_INTENSITY: "DLS intensity";
        readonly DSC: "DIFFERENTIAL SCANNING CALORIMETRY";
        readonly GC: "GAS CHROMATOGRAPHY";
        readonly LC_MS: "LC/MS";
    };
    CalcMpyCenter: (ps: MultiplicityPeak[], shift: number, typ: string) => number;
    CarbonFeatures: (peaksEdit: CarbonFeaturePoint[], multiplicitySt: CarbonMultiplicityState) => CarbonFeaturePoint[];
    serializeIntegrationRecords: (integration: IntegrationJcampInput | undefined | null, layout?: string | null) => Record<string, string>;
};

declare const LIST_HOST_HOOK_CLASS: {
    readonly EDITOR_ROOT: "react-spectrum-editor";
    readonly CMD_BAR: "rse-cmd-bar";
    readonly LCMS_STACK: "rse-lcms-stack";
    readonly LCMS_GRAPH_PANEL: "rse-lcms-graph-panel";
};

interface QuillDeltaOp {
    insert?: string | AnyRecord;
    attributes?: AnyRecord;
    [key: string]: any;
}
interface SpectraOperation {
    name: string;
    value: (...args: any[]) => any;
    [key: string]: any;
}
interface SpectraOthers {
    others?: AnyRecord[];
    addOthersCb?: ((...args: any[]) => any) | false;
    [key: string]: any;
}
interface SweepExtentProp {
    xExtent?: [number, number] | boolean;
    yExtent?: [number, number] | boolean;
    [key: string]: any;
}
interface LcmsPageRequest {
    retentionTime?: number | null;
    polarity?: string;
    trigger?: string;
    [key: string]: any;
}
interface SpectraEditorProps {
    entity: AnyRecord;
    multiEntities?: AnyRecord[];
    curveIdx?: number;
    sweepExtent?: SweepExtentProp;
    entityFileNames?: string[];
    others?: SpectraOthers;
    cLabel?: string;
    xLabel?: string;
    yLabel?: string;
    forecast?: AnyRecord;
    operations?: SpectraOperation[];
    descriptions?: string | QuillDeltaOp[];
    molSvg?: string;
    multiMolSvgs?: string[];
    editorOnly?: boolean;
    canChangeDescription?: boolean;
    onDescriptionChanged?: (...args: any[]) => void;
    onLcmsPageRequest?: ((request: LcmsPageRequest) => void) | null;
    userManualLink?: Record<string, string>;
    exactMass?: string;
}
declare const store: redux.Store<redux.EmptyObject & {
    threshold: ThresholdState;
    editPeak: redux_undo.StateWithHistory<EditPeakState>;
    status: StatusState;
    manager: AnyRecord;
    layout: string;
    yInverted: boolean;
    shift: ShiftState;
    scan: ScanState;
    forecast: ForecastState;
    ui: UiState;
    submit: SubmitState;
    integration: redux_undo.StateWithHistory<IntegrationState>;
    multiplicity: redux_undo.StateWithHistory<MultiplicityState>;
    simulation: SimulationState;
    meta: MetaState;
    jcamp: JcampState;
    wavelength: WavelengthItem;
    cyclicvolta: VoltammetryState;
    curve: CurveState;
    axesUnits: AxesState;
    detector: DetectorState;
    hplcMs: HplcMsState;
}, redux.AnyAction | AppAction<any>> & {
    dispatch: unknown;
};
declare const SpectraEditor: React__default.FC<SpectraEditorProps>;

export { FN, LIST_HOST_HOOK_CLASS, SpectraEditor, store };
export type { LcmsPageRequest, QuillDeltaOp, SpectraEditorProps, SpectraOperation, SpectraOthers, SweepExtentProp };
