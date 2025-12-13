// src/redux/cart/cart.reducer.js

import { CART_ACTION_TYPES } from './cart.types';

// Допоміжна функція: знаходить товар і збільшує його кількість
const addOrIncrementItem = (cartItems, itemToAdd) => {
    const existingCartItem = cartItems.find(
        (item) => item.id === itemToAdd.id
    );

    if (existingCartItem) {
        return cartItems.map((item) =>
            item.id === itemToAdd.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    }

    return [...cartItems, { ...itemToAdd, quantity: 1 }];
};

const decrementOrRemoveItem = (cartItems, itemIdToRemove) => {
    const existingCartItem = cartItems.find(
        (item) => item.id === itemIdToRemove
    );

    if (existingCartItem.quantity === 1) {
        return cartItems.filter((item) => item.id !== itemIdToRemove);
    }

    return cartItems.map((item) =>
        item.id === itemIdToRemove
            ? { ...item, quantity: item.quantity - 1 }
            : item
    );
};

const INITIAL_STATE = {
    items: [],
};

export const cartReducer = (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case CART_ACTION_TYPES.ADD_ITEM:
            return {
                ...state,
                items: addOrIncrementItem(state.items, action.payload),
            };

        case CART_ACTION_TYPES.REMOVE_ITEM:
            return {
                ...state,
                items: decrementOrRemoveItem(state.items, action.payload),
            };

        case CART_ACTION_TYPES.CLEAR_ITEM:
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.payload),
            };
            
        case CART_ACTION_TYPES.CLEAR_CART: // ⬅️ ВИПРАВЛЕННЯ! Немає зайвих коментарів тут.
            return {
                ...state,
                items: [],
            };

        default:
            return state;
    }
};