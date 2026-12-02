/* eslint-disable camelcase */
import { LIST_LAYOUT } from './list_layout';

export interface ShiftReference {
  name: string;
  value: number;
  label: string | false;
  nsdb?: string;
}

const noReference: ShiftReference = {
  name: '- - -',
  value: 0.0,
  label: false,
};

const cActicAcidD4Sept: ShiftReference = {
  name: 'Acetic acid-d4 (sept)',
  value: 20.0,
  label: 'Acetic acid-d4',
};

const cActicAcidD4S: ShiftReference = {
  name: 'Acetic acid-d4 (s)',
  value: 178.990,
  label: 'Acetic acid-d4',
};

const cAcetoneD6Sep: ShiftReference = {
  name: 'Acetone-d6 (sep)',
  value: 29.84,
  label: 'Acetone-d6',
  nsdb: 'Acetone-D6 ((CD3)2CO)',
};

const cAcetoneD6Broad: ShiftReference = {
  name: 'Acetone-d6 (broad)',
  value: 206.260,
  label: 'Acetone-d6',
  nsdb: 'Acetone-D6 ((CD3)2CO)',
};

const cAcetonitrileD3Sep: ShiftReference = {
  name: 'Acetonitrile-d3 (sep)',
  value: 1.32,
  label: 'Acetonitrile-d3',
  nsdb: 'Acetonitrile-D3(CD3CN)',
};

const cAcetonitrileD3S: ShiftReference = {
  name: 'Acetonitrile-d3 (s)',
  value: 118.26,
  label: 'Acetonitrile-d3',
  nsdb: 'Acetonitrile-D3(CD3CN)',
};

const cBenzeneT: ShiftReference = {
  name: 'Benzene (t)',
  value: 128.060,
  label: 'Benzene-d6',
  nsdb: 'Benzene-D6 (C6D6)',
};

const cChloroformDT: ShiftReference = {
  name: 'Chloroform-d (t)',
  value: 77.16,
  label: 'CDCl$3',
  nsdb: 'Chloroform-D1 (CDCl3)',
};

const cCyclohexaneD12Quin: ShiftReference = {
  name: 'Cyclohexane-d12 (quin)',
  value: 26.430,
  label: 'C$6D$1$2',
};

const cDichloromethaneD2Quin: ShiftReference = {
  name: 'Dichloromethane-d2 (quin)',
  value: 53.84,
  label: 'CD$2Cl$2',
};

const cDmfD7Sep1: ShiftReference = {
  name: 'DMF-d7 (sep)-1',
  value: 29.76,
  label: 'DMF-d7',
};

const cDmfD7Sep2: ShiftReference = {
  name: 'DMF-d7 (sep)-2',
  value: 34.89,
  label: 'DMF-d7',
};

const cDmfD7T3: ShiftReference = {
  name: 'DMF-d7 (t)-3',
  value: 163.15,
  label: 'DMF-d7',
};

const cDioxaneD8Quin: ShiftReference = {
  name: 'Dioxane-d8 (quin)',
  value: 66.660,
  label: 'Dioxane-d8',
};

const cDmsoD6: ShiftReference = {
  name: 'DMSO-d6',
  value: 39.52,
  label: 'DMSO-d6',
  nsdb: 'Dimethylsulphoxide-D6 (DMSO-D6, C2D6SO)',
};

const cEthanolD6Sep: ShiftReference = {
  name: 'Ethanol-d6 (sep)',
  value: 17.3,
  label: 'Ethanol-d6',
};

const cEthanolD6Quin: ShiftReference = {
  name: 'Ethanol-d6 (quin)',
  value: 56.96,
  label: 'Ethanol-d6',
};

const cMethanolD4Sep: ShiftReference = {
  name: 'Methanol-d4 (sep)',
  value: 49.00,
  label: 'Methanol-d4',
  nsdb: 'Methanol-D4 (CD3OD)',
};

const cPyridineD5T1: ShiftReference = {
  name: 'Pyridine-d5 (t)-1',
  value: 123.87,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const cPyridineD5T2: ShiftReference = {
  name: 'Pyridine-d5 (t)-2',
  value: 135.91,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const cPyridineD5T3: ShiftReference = {
  name: 'Pyridine-d5 (t)-3',
  value: 150.35,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const cThfD8Quin1: ShiftReference = {
  name: 'THF-d8 (quin)-1',
  value: 25.37,
  label: 'THF-d8 ',
  nsdb: 'Tetrahydrofuran-D8 (THF-D8, C4D4O)',
};

const cThfD8Quin2: ShiftReference = {
  name: 'THF-d8 (quin)-2',
  value: 67.57,
  label: 'THF-d8 ',
  nsdb: 'Tetrahydrofuran-D8 (THF-D8, C4D4O)',
};

const cTmsS: ShiftReference = {
  name: 'TMS (s)',
  value: 0.00,
  label: 'TMS',
};

const cTolueneD8Sep1: ShiftReference = {
  name: 'Toluene-d8 (sep)-1',
  value: 20.4,
  label: 'Toluene-d8',
};

const cTolueneD8T2: ShiftReference = {
  name: 'Toluene-d8 (t)-2',
  value: 125.49,
  label: 'Toluene-d8',
};

const cTolueneD8T3: ShiftReference = {
  name: 'Toluene-d8 (t)-3',
  value: 128.33,
  label: 'Toluene-d8',
};

const cTolueneD8T4: ShiftReference = {
  name: 'Toluene-d8 (t)-4',
  value: 129.24,
  label: 'Toluene-d8',
};

const cTolueneD8T5: ShiftReference = {
  name: 'Toluene-d8 (s)-5',
  value: 137.86,
  label: 'Toluene-d8',
};

const cTfaDQ1: ShiftReference = {
  name: 'TFA-d (q)-1',
  value: 116.60,
  label: 'TFA-d',
};

const cTfaDQ2: ShiftReference = {
  name: 'TFA-d (q)-2',
  value: 164.20,
  label: 'TFA-d',
};

const cTrifluoroethanolD3Quin: ShiftReference = {
  name: 'Trifluoroethanol-d3 (quin)',
  value: 61.80,
  label: 'Trifluoroethanol-d3',
};

const cTrifluoroethanolD3Broad: ShiftReference = {
  name: 'Trifluoroethanol-d3 (broad)',
  value: 126.28,
  label: 'Trifluoroethanol-d3',
};

const cC6D5Cl1: ShiftReference = {
  name: 'C6D5Cl (s)',
  value: 134.19,
  label: 'C6D5Cl',
};

const cC6D5Cl2: ShiftReference = {
  name: 'C6D5Cl (t)-1',
  value: 129.26,
  label: 'C6D5Cl',
};

const cC6D5Cl3: ShiftReference = {
  name: 'C6D5Cl (t)-2',
  value: 128.25,
  label: 'C6D5Cl',
};

const cC6D5Cl4: ShiftReference = {
  name: 'C6D5Cl (t)-3',
  value: 125.96,
  label: 'C6D5Cl',
};

const LIST_SHIFT_13C: ShiftReference[] = [
  noReference, cActicAcidD4Sept, cActicAcidD4S, cAcetoneD6Sep, cAcetoneD6Broad,
  cAcetonitrileD3Sep, cAcetonitrileD3S, cBenzeneT, cChloroformDT,
  cCyclohexaneD12Quin, cDichloromethaneD2Quin, cDmfD7Sep1, cDmfD7Sep2,
  cDmfD7T3, cDioxaneD8Quin, cDmsoD6, cEthanolD6Sep, cEthanolD6Quin,
  cMethanolD4Sep, cPyridineD5T1, cPyridineD5T2, cPyridineD5T3,
  cThfD8Quin1, cThfD8Quin2, cTmsS,
  cTolueneD8Sep1, cTolueneD8T2, cTolueneD8T3, cTolueneD8T4, cTolueneD8T5,
  cTfaDQ1, cTfaDQ2, cTrifluoroethanolD3Quin, cTrifluoroethanolD3Broad,
  cC6D5Cl1, cC6D5Cl2, cC6D5Cl3, cC6D5Cl4,
];

const hActicAcidD4Quin: ShiftReference = {
  name: 'Acetic acid-d4 (quin)',
  value: 2.04,
  label: 'Acetic acid-d4',
};

const hActicAcidD4S: ShiftReference = {
  name: 'Acetic acid-d4 (s)',
  value: 11.65,
  label: 'Acetic acid-d4',
};

const hAcetoneD6Quin: ShiftReference = {
  name: 'Acetone-d6 (quin)',
  value: 2.05,
  label: 'Acetone-d6',
  nsdb: 'Acetone-D6 ((CD3)2CO)',
};

const hAcetonitrileD3Qquin: ShiftReference = {
  name: 'Acetonitrile-d3 (quin)',
  value: 1.94,
  label: 'Acetonitrile-d3',
  nsdb: 'Acetonitrile-D3(CD3CN)',
};

const hBenzeneS: ShiftReference = {
  name: 'Benzene (s)',
  value: 7.16,
  label: 'Benzene-d6',
  nsdb: 'Benzene-D6 (C6D6)',
};

const hChloroformDS: ShiftReference = {
  name: 'Chloroform-d (s)',
  value: 7.26,
  label: 'CDCl$3',
  nsdb: 'Chloroform-D1 (CDCl3)',
};

const hCyclohexaneD12S: ShiftReference = {
  name: 'Cyclohexane-d12 (s)',
  value: 1.38,
  label: 'C$6D$1$2',
};

const hDeuteriumOxideS: ShiftReference = {
  name: 'D2O (s)',
  value: 4.79,
  label: 'D$2O',
  nsdb: 'Deuteriumoxide (D2O)',
};

const hDichloroethaneD4S: ShiftReference = {
  name: 'Dichloroethane-d4 (s)',
  value: 3.72,
  label: 'Dichloroethane-d4',
};

const hDichloromethaneD2T: ShiftReference = {
  name: 'Dichloromethane-d2 (t)',
  value: 5.32,
  label: 'CD2Cl2',
  nsdb: 'Methylenchloride-D2 (CD2Cl2)',
};

const hDMFD7Quin1: ShiftReference = {
  name: 'DMF-d7 (quin)-1',
  value: 2.75,
  label: 'DMF-d7',
};

const hDMFD7Quin2: ShiftReference = {
  name: 'DMF-d7 (quin)-2',
  value: 2.92,
  label: 'DMF-d7',
};

const hDMFD7Broad3: ShiftReference = {
  name: 'DMF-d7 (broad)-3',
  value: 8.03,
  label: 'DMF-d7',
};

const hDioxaneD8Broad: ShiftReference = {
  name: 'Dioxane-d8 (broad)',
  value: 3.53,
  label: 'Dioxane-d8',
};

const hDMSOD6Quin: ShiftReference = {
  name: 'DMSO-d6 (quin)',
  value: 2.50,
  label: 'DMSO-d6',
  nsdb: 'Dimethylsulphoxide-D6 (DMSO-D6, C2D6SO)',
};

const hEthanolD6Broad1: ShiftReference = {
  name: 'Ethanol-d6 (broad)-1',
  value: 1.11,
  label: 'Ethanol-d6',
};

const hEthanolD6S2: ShiftReference = {
  name: 'Ethanol-d6 (s)-2',
  value: 3.56,
  label: 'Ethanol-d6',
};

const hEthanolD6S3: ShiftReference = {
  name: 'Ethanol-d6 (s)-3',
  value: 5.29,
  label: 'Ethanol-d6',
};

const hMethanolD4Quin: ShiftReference = {
  name: 'Methanol-d4 (quin)',
  value: 3.31,
  label: 'Methanol-d4',
  nsdb: 'Methanol-D4 (CD3OD)',
};

const hMethanolD4S: ShiftReference = {
  name: 'Methanol-d4 (s)',
  value: 4.87,
  label: 'Methanol-d4',
  nsdb: 'Methanol-D4 (CD3OD)',
};

const hNitromethaneD3S: ShiftReference = {
  name: 'Nitromethane-d3 (s)',
  value: 4.33,
  label: 'Nitromethane-d3',
};

const hPyridineD5Broad1: ShiftReference = {
  name: 'Pyridine-d5 (broad)-1',
  value: 7.22,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const hPyridineD5Broad2: ShiftReference = {
  name: 'Pyridine-d5 (broad)-2',
  value: 7.58,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const hPyridineD5Broad3: ShiftReference = {
  name: 'Pyridine-d5 (broad)-3',
  value: 8.74,
  label: 'Pyridine-d5',
  nsdb: 'Pyridin-D5 (C5D5N)',
};

const hTHFD8S1: ShiftReference = {
  name: 'THF-d8 (s)-1',
  value: 1.73,
  label: 'THF-d8',
  nsdb: 'Tetrahydrofuran-D8 (THF-D8, C4D4O)',
};

const hTHFD8S2: ShiftReference = {
  name: 'THF-d8 (s)-2',
  value: 3.58,
  label: 'THF-d8',
  nsdb: 'Tetrahydrofuran-D8 (THF-D8, C4D4O)',
};

const hTMSS: ShiftReference = {
  name: 'TMS (s)',
  value: 0.0,
  label: 'TMS',
};

const hTolueneD8Quin: ShiftReference = {
  name: 'Toluene-d8 (quin)-1',
  value: 2.09,
  label: 'Toluene-d8',
};

const hTolueneD8Boad2: ShiftReference = {
  name: 'Toluene-d8 (boad)-2',
  value: 6.98,
  label: 'Toluene-d8',
};

const hTolueneD8S3: ShiftReference = {
  name: 'Toluene-d8 (s)-3',
  value: 7.00,
  label: 'Toluene-d8',
};

const hTolueneD8Broad4: ShiftReference = {
  name: 'Toluene-d8 (broad)-4',
  value: 7.09,
  label: 'Toluene-d8',
};

const hTFADS: ShiftReference = {
  name: 'TFA-d (s)',
  value: 11.5,
  label: 'TFA-d',
};

const hTrifluoroethanolD31: ShiftReference = {
  name: 'Trifluoroethanol-d3-1',
  value: 3.88,
  label: 'Trifluoroethanol-d3',
};

const hTrifluoroethanolD32: ShiftReference = {
  name: 'Trifluoroethanol-d3-2',
  value: 5.02,
  label: 'Trifluoroethanol-d3',
};

const LIST_SHIFT_1H: ShiftReference[] = [
  noReference,
  hActicAcidD4Quin, hActicAcidD4S, hAcetoneD6Quin, hAcetonitrileD3Qquin,
  hBenzeneS, hChloroformDS, hCyclohexaneD12S, hDeuteriumOxideS,
  hDichloroethaneD4S, hDichloromethaneD2T, hDMFD7Quin1, hDMFD7Quin2,
  hDMFD7Broad3, hDioxaneD8Broad, hDMSOD6Quin, hEthanolD6Broad1,
  hEthanolD6S2, hEthanolD6S3, hMethanolD4Quin, hMethanolD4S,
  hNitromethaneD3S, hPyridineD5Broad1, hPyridineD5Broad2, hPyridineD5Broad3,
  hTHFD8S1, hTHFD8S2, hTMSS, hTolueneD8Quin, hTolueneD8Boad2, hTolueneD8S3,
  hTolueneD8Broad4, hTFADS, hTrifluoroethanolD31, hTrifluoroethanolD32,
];

const LIST_SHIFT_19F: ShiftReference[] = [
  noReference,
  hActicAcidD4Quin, hActicAcidD4S, hAcetoneD6Quin, hAcetonitrileD3Qquin,
  hBenzeneS, hChloroformDS, hCyclohexaneD12S, hDeuteriumOxideS,
  hDichloroethaneD4S, hDichloromethaneD2T, hDMFD7Quin1, hDMFD7Quin2,
  hDMFD7Broad3, hDioxaneD8Broad, hDMSOD6Quin, hEthanolD6Broad1,
  hEthanolD6S2, hEthanolD6S3, hMethanolD4Quin, hMethanolD4S,
  hNitromethaneD3S, hPyridineD5Broad1, hPyridineD5Broad2, hPyridineD5Broad3,
  hTHFD8S1, hTHFD8S2, hTMSS, hTolueneD8Quin, hTolueneD8Boad2, hTolueneD8S3,
  hTolueneD8Broad4, hTFADS, hTrifluoroethanolD31, hTrifluoroethanolD32,
];

const LIST_SHIFT_31P: ShiftReference[] = [
  noReference,
  hActicAcidD4Quin, hActicAcidD4S, hAcetoneD6Quin, hAcetonitrileD3Qquin,
  hBenzeneS, hChloroformDS, hCyclohexaneD12S, hDeuteriumOxideS,
  hDichloroethaneD4S, hDichloromethaneD2T, hDMFD7Quin1, hDMFD7Quin2,
  hDMFD7Broad3, hDioxaneD8Broad, hDMSOD6Quin, hEthanolD6Broad1,
  hEthanolD6S2, hEthanolD6S3, hMethanolD4Quin, hMethanolD4S,
  hNitromethaneD3S, hPyridineD5Broad1, hPyridineD5Broad2, hPyridineD5Broad3,
  hTHFD8S1, hTHFD8S2, hTMSS, hTolueneD8Quin, hTolueneD8Boad2, hTolueneD8S3,
  hTolueneD8Broad4, hTFADS, hTrifluoroethanolD31, hTrifluoroethanolD32,
];
const LIST_SHIFT_15N: ShiftReference[] = [
  noReference,
  hActicAcidD4Quin, hActicAcidD4S, hAcetoneD6Quin, hAcetonitrileD3Qquin,
  hBenzeneS, hChloroformDS, hCyclohexaneD12S, hDeuteriumOxideS,
  hDichloroethaneD4S, hDichloromethaneD2T, hDMFD7Quin1, hDMFD7Quin2,
  hDMFD7Broad3, hDioxaneD8Broad, hDMSOD6Quin, hEthanolD6Broad1,
  hEthanolD6S2, hEthanolD6S3, hMethanolD4Quin, hMethanolD4S,
  hNitromethaneD3S, hPyridineD5Broad1, hPyridineD5Broad2, hPyridineD5Broad3,
  hTHFD8S1, hTHFD8S2, hTMSS, hTolueneD8Quin, hTolueneD8Boad2, hTolueneD8S3,
  hTolueneD8Broad4, hTFADS, hTrifluoroethanolD31, hTrifluoroethanolD32,
];
const LIST_SHIFT_29Si: ShiftReference[] = [
  noReference,
  hActicAcidD4Quin, hActicAcidD4S, hAcetoneD6Quin, hAcetonitrileD3Qquin,
  hBenzeneS, hChloroformDS, hCyclohexaneD12S, hDeuteriumOxideS,
  hDichloroethaneD4S, hDichloromethaneD2T, hDMFD7Quin1, hDMFD7Quin2,
  hDMFD7Broad3, hDioxaneD8Broad, hDMSOD6Quin, hEthanolD6Broad1,
  hEthanolD6S2, hEthanolD6S3, hMethanolD4Quin, hMethanolD4S,
  hNitromethaneD3S, hPyridineD5Broad1, hPyridineD5Broad2, hPyridineD5Broad3,
  hTHFD8S1, hTHFD8S2, hTMSS, hTolueneD8Quin, hTolueneD8Boad2, hTolueneD8S3,
  hTolueneD8Broad4, hTFADS, hTrifluoroethanolD31, hTrifluoroethanolD32,
];

const getListShift = (layoutSt: string): ShiftReference[] => {
  switch (layoutSt) {
    case LIST_LAYOUT.H1:
      return LIST_SHIFT_1H;
    case LIST_LAYOUT.C13:
      return LIST_SHIFT_13C;
    case LIST_LAYOUT.F19:
      return LIST_SHIFT_19F;
    case LIST_LAYOUT.P31:
      return LIST_SHIFT_31P;
    case LIST_LAYOUT.N15:
      return LIST_SHIFT_15N;
    case LIST_LAYOUT.Si29:
      return LIST_SHIFT_29Si;
    default:
      return [];
  }
};

export {
  LIST_SHIFT_13C,
  LIST_SHIFT_1H,
  LIST_SHIFT_19F,
  LIST_SHIFT_31P,
  LIST_SHIFT_15N,
  LIST_SHIFT_29Si,
  getListShift,
};
