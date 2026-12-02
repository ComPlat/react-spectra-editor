import { createStore, compose, applyMiddleware } from 'redux';
import type { Store } from 'redux';
import createSagaMiddleware from 'redux-saga';

import reducers from './reducers/index';
import type { StandaloneRootState } from './reducers/index';
import sagas from './sagas/index';

// A fresh store with its saga running. Nothing here runs at import time, so
// importing the standalone client has no side effects until it first renders.
const createClientStore = (): Store<StandaloneRootState> => {
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(
    reducers,
    compose(applyMiddleware(sagaMiddleware)),
  );
  sagaMiddleware.run(sagas);
  return store;
};

export default createClientStore; // eslint-disable-line
