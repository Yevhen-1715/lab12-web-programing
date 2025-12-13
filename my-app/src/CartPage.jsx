// src/CartPage.jsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem, removeItem, clearItem } from './redux/cart/cart.actions'; 
import './CartPage.css';

// ⬅️ ДОПОМІЖНА ФУНКЦІЯ: БЕЗПЕЧНО ОТРИМУЄ ЦІНУ
// Перевіряємо поля 'expense' або 'price' і використовуємо 0 як запасний варіант
const getItemPrice = (item) => parseFloat(item.expense || item.price || 0);

const CartItem = React.memo(({ item }) => {
    const dispatch = useDispatch();

    const handleIncrement = () => {
        dispatch(addItem(item)); 
    };

    const handleDecrement = () => {
        dispatch(removeItem(item.id));
    };

    const handleClear = () => {
        dispatch(clearItem(item.id));
    };
    
    // ⬅️ Використовуємо безпечну функцію
    const price = getItemPrice(item);
    const itemTotal = price * item.quantity; 

    return (
        <div className="cart-item">
            {/* Додаємо fallback, якщо imgUrl не існує */}
            <img 
                src={item.imgUrl || 'placeholder-image.jpg'} 
                alt={item.title} 
                className="cart-item-image" 
            />
            <div className="cart-item-details">
                <h3>{item.title}</h3>
                
                {/* ⬅️ ВИПРАВЛЕНО: відображення ціни за одиницю з toFixed(2) */}
                <p>Ціна за одиницю: {price.toFixed(2)} грн</p> 
                
                <div className="cart-item-quantity-controls">
                    <button onClick={handleDecrement} className="quantity-btn">-</button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button onClick={handleIncrement} className="quantity-btn">+</button>
                </div>
                
                {/* ⬅️ ВИПРАВЛЕНО: відображення загальної суми товару з toFixed(2) */}
                <p>Всього: {itemTotal.toFixed(2)} грн</p> 
                <button onClick={handleClear} className="remove-btn">Видалити</button>
            </div>
        </div>
    );
});

const CartPage = () => {
    const navigate = useNavigate(); 
    const cartItems = useSelector(state => state.cart.items);
    
    // ⬅️ ВИПРАВЛЕНО: Безпечний розрахунок загальної суми кошика
    const total = cartItems.reduce((acc, item) => acc + (getItemPrice(item) * item.quantity), 0);

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty-state">
                <h1>Ваш кошик порожній 🙁</h1>
                <p>Поверніться до каталогу, щоб додати товари.</p>
                <button onClick={() => navigate('/catalog')}>Перейти до каталогу</button>
            </div>
        );
    }

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <div className="cart-page-container">
            <h1>Ваш кошик ({cartItems.length} товарів)</h1>
            
            <div className="cart-items-list">
                {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} /> 
                ))}
            </div>

            <div className="cart-summary">
                {/* ⬅️ ВИПРАВЛЕНО: відображення загальної суми кошика */}
                <h2>Загальна сума замовлення: {total.toFixed(2)} грн</h2>
                <button 
                    className="checkout-btn" 
                    onClick={handleCheckout} 
                >
                    Оформити замовлення
                </button>
            </div>
        </div>
    );
};

export default CartPage;