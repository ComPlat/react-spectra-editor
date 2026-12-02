/* eslint-disable prefer-object-spread, function-paren-newline,
react/function-component-definition */
import React, { useEffect } from 'react';
import classNames from 'classnames';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import type { Dispatch } from 'redux';

import {
  Select, FormControl, MenuItem, InputLabel,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import Scan from './r02_scan';
import { updateLayout } from '../../actions/layout';
import { setShiftRef } from '../../actions/shift';
import { LIST_LAYOUT } from '../../constants/list_layout';
import { getListShift } from '../../constants/list_shift';
import type { ShiftReference } from '../../constants/list_shift';
import Cfg from '../../helpers/cfg';
import withStyles from '../../helpers/with_styles';
import { commonStyle } from './common';
import Format from '../../helpers/format';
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

const chemSubStyle: React.CSSProperties = {
  fontSize: '0.85em',
  position: 'relative',
  top: '0.24em',
  lineHeight: 1,
};

const renderReadableSubscript = (txt = ''): React.ReactNode => {
  if (typeof txt !== 'string') return txt;
  const regex = /([A-Za-z])(\d+)/g;
  if (!regex.test(txt)) return txt;
  regex.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let match = regex.exec(txt);
  while (match) {
    const [raw, prefix, digits] = match;
    const at = match.index;
    if (at > cursor) parts.push(txt.slice(cursor, at));
    parts.push(prefix);
    parts.push(
      <span key={`${at}-${digits}`} style={chemSubStyle}>{digits}</span>,
    );
    cursor = at + raw.length;
    match = regex.exec(txt);
  }
  if (cursor < txt.length) parts.push(txt.slice(cursor));
  return parts;
};

const shiftSelect = (
  classes: Record<string, string>,
  layoutSt: string,
  setShiftRefAct: typeof setShiftRef,
  shiftSt: AnyRecord,
  curveSt: AnyRecord,
) => {
  if (Cfg.hideSolvent(layoutSt)) {
    return null;
  }

  const { curveIdx } = curveSt;
  const { shifts } = shiftSt;
  const selectedShift = shifts[curveIdx] || {};
  const listShift = getListShift(layoutSt) || [];

  const shiftRefName = selectedShift?.ref?.name || '';
  const isInList = listShift.some((r) => r.name === shiftRefName);
  const selectValue = isInList ? shiftRefName : '';

  const onChange = (e: SelectChangeEvent<string>) => {
    const name = e.target.value;
    const refObj = listShift.find((r) => r.name === name);
    if (refObj) {
      setShiftRefAct({ dataToSet: refObj, curveIdx });
    }
  };

  return (
    <FormControl className={classNames(classes.fieldShift)} variant="outlined">
      <InputLabel id="select-solvent-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Reference
      </InputLabel>
      <Select
        value={selectValue}
        labelId="select-solvent-label"
        label="Solvent"
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-shift')}
      >
        {listShift.map((ref) => (
          <MenuItem value={ref.name} key={ref.name}>
            <span className={classNames(classes.txtOpt, 'option-sv-bar-shift')}>
              {renderReadableSubscript(ref.name)}
              {`: ${Format.strNumberFixedDecimal(ref.value, 2)} ppm`}
            </span>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

const layoutSelect = (
  classes: Record<string, string>,
  layoutSt: string,
  updateLayoutAct: typeof updateLayout,
) => {
  const onChange = (e: SelectChangeEvent<string>) => updateLayoutAct(e.target.value);

  return (
    <FormControl
      className={classNames(classes.fieldLayout)}
    >
      <InputLabel id="select-layout-label" className={classNames(classes.selectLabel, 'select-sv-bar-label')}>
        Layout
      </InputLabel>
      <Select
        labelId="select-layout-label"
        label="Layout"
        value={layoutSt}
        onChange={onChange}
        className={classNames(classes.selectInput, 'input-sv-bar-layout')}
      >
        <MenuItem value={LIST_LAYOUT.PLAIN}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>plain</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.IR}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>IR</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.RAMAN}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>RAMAN</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.UVVIS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>UV/VIS</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.HPLC_UVVIS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>HPLC UV/VIS</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.TGA}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>TGA (THERMOGRAVIMETRIC ANALYSIS)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.DSC}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>DSC (DIFFERENTIAL SCANNING CALORIMETRY)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.XRD}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>XRD (X-RAY DIFFRACTION)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.H1}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>1</sup>
            H
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.C13}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>13</sup>
            C
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.F19}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>19</sup>
            F
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.P31}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>31</sup>
            P
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.N15}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>15</sup>
            N
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.Si29}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>
            <sup>29</sup>
            Si
          </span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.MS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>MS</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.LC_MS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>LC/MS</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.CYCLIC_VOLTAMMETRY}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>CV (CYCLIC VOLTAMMETRY)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.CDS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>CDS (CIRCULAR DICHROISM SPECTROSCOPY)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.SEC}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>SEC</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.GC}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>GC (GAS CHROMATOGRAPHY)</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.AIF}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>SORPTION-DESORPTION</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.EMISSIONS}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>EMISSIONS</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.DLS_ACF}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>DLS ACF</span>
        </MenuItem>
        <MenuItem value={LIST_LAYOUT.DLS_INTENSITY}>
          <span className={classNames(classes.txtOpt, 'option-sv-bar-layout')}>DLS INTENSITY</span>
        </MenuItem>
      </Select>
    </FormControl>
  );
};

const PLACEHOLDER = '- - -';

const norm = (s: unknown): string => (s || '').toString().toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '');

function solventKeyOf(feature: AnyRecord): string {
  const r = feature?.metadata?.solventName ?? feature?.metadata?.solvent
    ?? feature?.meta?.solventName ?? feature?.meta?.solvent
    ?? feature?.solventName ?? feature?.solvent ?? null;
  const a = feature?.metadata?.solvent_label ?? feature?.metadata?.solventLabel ?? null;
  const raw = r && r !== PLACEHOLDER ? r : null;
  const alt = a && a !== PLACEHOLDER ? a : null;
  return norm(raw || alt || '');
}

function pickBestRef(list: ShiftReference[], key: string): ShiftReference | null {
  if (!key || !list?.length) return null;
  const scored: Array<{ r: ShiftReference; s: number }> = [];
  list.forEach((r) => {
    const nLabel = norm(r.label);
    const nName = norm(r.name);
    const nNsdb = norm(r.nsdb);
    let s = 0;
    if (nLabel && nLabel === key) s += 3;
    if (nNsdb && nNsdb.includes(key)) s += 2;
    if (nName && nName.includes(key)) s += 1;
    if (s > 0) scored.push({ r, s });
  });
  if (!scored.length) return null;
  let max = 0;
  scored.forEach((x) => {
    if (x.s > max) max = x.s;
  });
  let cand = scored.filter((x) => x.s === max).map((x) => x.r);
  if (cand.length > 1) {
    const vals = cand.map((c) => (typeof c.value === 'number' ? c.value : null))
      .filter((v): v is number => v != null).sort((a, b) => a - b);
    if (vals.length) {
      const m = vals[Math.floor(vals.length / 2)];
      cand = cand.slice().sort((a, b) => Math.abs((a.value ?? m) - m)
        - Math.abs((b.value ?? m) - m));
    }
    if (cand.length > 1) {
      cand.sort((a, b) => (a.name?.length || 0) - (b.name?.length || 0));
    }
  }
  return cand[0] || null;
}

function isRefUnset(shiftSt: AnyRecord, curveIdx: number, list: ShiftReference[]): boolean {
  const name = shiftSt?.shifts?.[curveIdx]?.ref?.name || '';
  if (!name || name === PLACEHOLDER) return true;
  return !(list || []).some((r) => r.name === name);
}

interface LayoutOwnProps {
  feature: AnyRecord;
  hasEdit: boolean;
}

interface LayoutProps extends LayoutOwnProps {
  classes: Record<string, string>;
  layoutSt: string;
  setShiftRefAct: typeof setShiftRef;
  updateLayoutAct: typeof updateLayout;
  curveSt: AnyRecord;
  shiftSt: AnyRecord;
}

const Layout = ({
  classes, feature, hasEdit, layoutSt,
  setShiftRefAct, updateLayoutAct, curveSt, shiftSt,
}: LayoutProps) => {
  const { curveIdx } = curveSt;
  const list = getListShift(layoutSt) || [];
  const unset = isRefUnset(shiftSt, curveIdx, list);
  const key = solventKeyOf(feature);
  const best = pickBestRef(list, key);

  useEffect(() => {
    if (unset && best) setShiftRefAct({ dataToSet: best, curveIdx });
  }, [unset, best, curveIdx, setShiftRefAct]);

  return (
    <span className={classes.groupRight}>
      { layoutSelect(classes, layoutSt, updateLayoutAct) }
      { shiftSelect(classes, layoutSt, setShiftRefAct, shiftSt, curveSt) }
      <Scan feature={feature} hasEdit={hasEdit} />
    </span>
  );
};

const mapStateToProps = (state: RootState) => ({
  layoutSt: state.layout as string,
  curveSt: state.curve as AnyRecord,
  shiftSt: state.shift as AnyRecord,
});

const mapDispatchToProps = (dispatch: Dispatch) => (
  bindActionCreators({
    setShiftRefAct: setShiftRef,
    updateLayoutAct: updateLayout,
  }, dispatch)
);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withStyles(styles)(Layout));
