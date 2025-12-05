import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearItem } from './redux/cart/cart.actions'; 
import './CartPage.css';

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
    
    const itemTotal = item.expense * item.quantity; 

    return (
        <div className="cart-item">
            <img src={item.imgUrl} alt={item.title} className="cart-item-image" />
            <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>Ціна за одиницю: {item.expense} грн</p>
                
                <div className="cart-item-quantity-controls">
                    <button onClick={handleDecrement} className="quantity-btn">-</button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button onClick={handleIncrement} className="quantity-btn">+</button>
                </div>
                
                <p>Всього: {itemTotal} грн</p>
                <button onClick={handleClear} className="remove-btn">Видалити</button>
            </div>
        </div>
    );
});

const CartPage = () => {
// ХУК вилучення
    const cartItems = useSelector(state => state.cart.items);
    
    const total = cartItems.reduce((acc, item) => acc + (item.expense * item.quantity), 0);

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty-state">
                <h1>Ваш кошик порожній 🙁</h1>
                <p>Поверніться до каталогу, щоб додати товари.</p>
            </div>
        );
    }

    return (
        <div className="cart-page-container">
            <h1>Ваш кошик ({cartItems.length} товарів)</h1>
            
            <div className="cart-items-list">
                {cartItems.map((item) => (
                    // Використовуємо мемоїзований компонент
                    <CartItem key={item.id} item={item} /> 
                ))}
            </div>

            <div className="cart-summary">
                <h2>Загальна сума замовлення: {total} грн</h2>
                <button className="checkout-btn">Оформити замовлення</button>
            </div>
        </div>
    );
};

export default CartPage;