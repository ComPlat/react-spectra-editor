import React from 'react';
import { Provider } from 'react-redux';
import type { Store } from 'redux';
import createClientStore from './store';
import type { StandaloneRootState } from './reducers/index';
import Frame from './frame';

// One store per page, created on first render rather than on import.
let store: Store<StandaloneRootState> | null = null;
const getStore = (): Store<StandaloneRootState> => {
  if (!store) store = createClientStore();
  return store;
};

export interface ChemSpectraClientProps {
  editorOnly?: boolean;
}

// - - - React - - -
function ChemSpectraClient({ editorOnly = false }: ChemSpectraClientProps) {
  return (
    <Provider store={getStore()}>
      <Frame editorOnly={editorOnly} />
    </Provider>
  );
}

export { ChemSpectraClient }; // eslint-disable-line
