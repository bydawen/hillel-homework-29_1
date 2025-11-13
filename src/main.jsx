import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { combineReducers, createStore } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import { Provider } from 'react-redux';

import counterReducer from './store/counterReducer.js';

const rootReducer = combineReducers({
  counter: counterReducer
})

const store = createStore(rootReducer, composeWithDevTools());

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)
