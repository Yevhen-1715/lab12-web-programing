import { createStore, compose, applyMiddleware } from 'redux';
import { rootReducer } from './rootReducer';
import { loadState, saveState } from './cart/cart.utils';

const composeEnhancers = 
  (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

// 1. Завантажуємо попередній стан з LocalStorage
const persistedState = loadState(); 

export const store = createStore(
  rootReducer, 
  persistedState, 
  composeEnhancers(applyMiddleware()) 
);

store.subscribe(() => {
  saveState({
    cart: store.getState().cart
  });
});

export default store;