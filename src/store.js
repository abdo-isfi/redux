import { todoReducer } from './reducer.js';

// Access Redux from the global window object (since we loaded it via CDN)
const { createStore } = window.Redux;

const store = createStore(
  todoReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;