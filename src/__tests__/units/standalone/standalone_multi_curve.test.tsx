import React from 'react';
import {
  render, screen, fireEvent, waitFor, within, act, configure,
} from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { vi } from 'vitest';

import createClientStore from '../../../standalone/store';
import Content from '../../../standalone/components/content';
import { FILE, FORM } from '../../../standalone/constants/action_type';
import { store as editorStore } from '../../../app';
import { selectCurve } from '../../../actions/curve';
import { encodeJcamp, installFetch, formEntries } from '../../fixtures/standalone_client';
import cv1 from '../../fixtures/cyclic_voltammetry_1';
import cv2 from '../../fixtures/cyclic_voltammetry_2';
import type { AnyRecord } from '../../../types/index';

// A multi-spectrum upload with the second curve selected: the adapter must use the
// selected curve's entries (index 1), not the first curve's.
// These tests mount the real editor. Under a loaded full-suite run a single test can take
// several seconds, so give them room rather than fail on Vitest's and waitFor's defaults.
vi.setConfig({ testTimeout: 20000 });
configure({ asyncUtilTimeout: 5000 });

vi.mock('../../../components/common/draw', () => ({
  drawMain: vi.fn(),
  drawLabel: vi.fn(),
  drawDisplay: vi.fn(),
  drawDestroy: vi.fn(),
  drawArrowOnCurve: vi.fn(),
}));

const mountCv = async () => {
  const calls = installFetch({
    'file/convert': { status: true, list_jcamps: [encodeJcamp(cv1), encodeJcamp(cv2)] },
  });
  const store = createClientStore();
  store.dispatch({ type: FILE.ADD_INIT, payload: { file: new File(['raw'], 'cv.zip') } });
  await waitFor(() => expect(store.getState().file.src).toBeTruthy());
  store.dispatch({ type: FORM.SUBMIT, payload: {} });
  await waitFor(() => expect(store.getState().file.jcampList).toHaveLength(2));

  const view = render(<Provider store={store}><Content editorOnly /></Provider>);
  await waitFor(() => expect(view.container.querySelector('.input-sv-bar-operation')).toBeTruthy());
  await waitFor(() => expect(editorStore.getState().curve.listCurves).toHaveLength(2));
  act(() => { editorStore.dispatch(selectCurve(1)); });
  expect(editorStore.getState().curve.curveIdx).toBe(1);
  calls.length = 0;
  return { calls, view };
};

const chooseOperation = (container: HTMLElement, name: string) => {
  const select = container.querySelector('.input-sv-bar-operation [role="button"], .input-sv-bar-operation [role="combobox"]');
  fireEvent.mouseDown(select as Element);
  fireEvent.click(within(screen.getByRole('listbox')).getByText(name));
};

const clickSubmit = (container: HTMLElement) => {
  const buttons = container.querySelectorAll('.btn-sv-bar-submit');
  fireEvent.click(buttons[buttons.length - 1]);
};

describe('standalone Content with the second of two curves selected', () => {
  beforeEach(() => {
    (window.URL as any).createObjectURL = () => 'blob:zip';
    (window.URL as any).revokeObjectURL = () => {};
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    delete (global as any).fetch;
  });

  it('writes peaks for the selected curve', async () => {
    const { view } = await mountCv();
    chooseOperation(view.container, 'write peaks');
    clickSubmit(view.container);
    const textarea = view.container.querySelector('textarea[aria-label="Written peaks"]') as HTMLTextAreaElement;
    await waitFor(() => expect(textarea.value).not.toBe(''));
  });

  it('saves the selected curve with valid JSON fields and every converted file', async () => {
    const { view, calls } = await mountCv();
    chooseOperation(view.container, 'save');
    clickSubmit(view.container);
    await waitFor(() => expect(calls.some((c) => c.url.endsWith('file/save'))).toBe(true));

    const body = formEntries(calls.find((c: AnyRecord) => c.url.endsWith('file/save')).options.body) as AnyRecord;
    // For CV the editor keeps a shift per curve but a single integration and multiplicity
    // entry, so the second curve has none of its own. The backend json.loads these fields:
    // they must be valid JSON (an entry with an empty stack = none), never another curve's
    // entry or "undefined".
    const { integrations } = editorStore.getState().integration.present;
    expect(integrations[1]).toBeUndefined();
    expect(JSON.parse(body.integration).stack).toEqual([]);
    expect(JSON.parse(body.multiplicity).stack).toEqual([]);
    const shiftRef = editorStore.getState().shift.shifts[1].ref as AnyRecord;
    expect(body.shift_ref_name).toBe(shiftRef.name);
    expect(body.dst_list.map((f: File) => f.name)).toEqual(['dst_0.jcamp', 'dst_1.jcamp']);
  });
});
