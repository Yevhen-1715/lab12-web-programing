import { createStore, compose, applyMiddleware } from 'redux';
import { rootReducer } from './rootReducer';
import { loadState, saveState } from './cart/cart.utils'; // ⬅️ Імпортуємо утиліти

// Використовуємо функцію для DevTools, як ми виправляли раніше
const composeEnhancers = 
  (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

// 1. Завантажуємо попередній стан з LocalStorage
const persistedState = loadState(); 

// 2. Створюємо Store, передаючи завантажений стан
export const store = createStore(
  rootReducer, 
  persistedState, // ⬅️ Використовуємо стан, завантажений з LocalStorage
  composeEnhancers(applyMiddleware()) 
);

// 3. Підписуємося на оновлення Store
store.subscribe(() => {
  saveState({
    cart: store.getState().cart
  });
});

export default store;