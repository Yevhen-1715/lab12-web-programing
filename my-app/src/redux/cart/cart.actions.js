// src/redux/cart/cart.actions.js
import { CART_ACTION_TYPES } from './cart.types';

export const addItem = (itemData) => ({
    type: CART_ACTION_TYPES.ADD_ITEM,
    payload: itemData,
});

export const removeItem = (itemId) => ({
    type: CART_ACTION_TYPES.REMOVE_ITEM,
    payload: itemId,
});

export const clearItem = (itemId) => ({
    type: CART_ACTION_TYPES.CLEAR_ITEM,
    payload: itemId,
});

// ⬅️ ДОДАНО
export const clearCart = () => ({
    type: CART_ACTION_TYPES.CLEAR_CART,
});

