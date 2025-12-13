// src/ItemPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from './redux/cart/cart.actions';
import { getProducts } from './api'; 

// ⬅️ ДОПОМІЖНА ФУНКЦІЯ: Безпечно отримує ціну з полів expense або price
const getItemPrice = (item) => parseFloat(item.expense || item.price || 0);

const ItemPage = () => {
    const { itemId } = useParams();
    const dispatch = useDispatch();
    
    // Стан для завантаженого товару
    const [item, setItem] = useState(null); 
    const [loading, setLoading] = useState(true);

    // 1. Логіка отримання даних товару
    useEffect(() => {
        const fetchItem = async () => {
            try {
                // Припускаємо, що API повертає ID як рядок, тому використовуємо String(p.id)
                const allProducts = await getProducts({}); 
                const foundItem = allProducts.find(p => String(p.id) === itemId); 
                
                setItem(foundItem);
                setLoading(false);
            } catch (error) {
                console.error("Помилка завантаження товару:", error);
                setLoading(false);
            }
        };
        fetchItem();
    }, [itemId]);

    const handleAddToCart = () => {
        if (item) {
            // Додаємо товар у кошик. item повинен містити expense/price
            dispatch(addItem(item)); 
        }
    };
    
    if (loading) {
        return <div style={{ textAlign: 'center', padding: '100px' }}>Завантаження деталей товару...</div>;
    }
    
    if (!item) {
        return <div style={{ textAlign: 'center', padding: '100px' }}>Товар не знайдено.</div>;
    }

    // 2. Безпечне отримання ціни та форматування
    const price = getItemPrice(item);
    
    return (
        <div className="item-page-container">
            <h1>{item.title}</h1>
            
            <div className="item-details-content" style={{ display: 'flex', gap: '30px' }}>
                <div className="item-image-box">
                    <img src={item.imgUrl || 'placeholder.jpg'} alt={item.title} />
                </div>
                
                <div className="item-info-box" style={{ background: '#333', padding: '20px' }}>
                    
                    <div className="price-box">
                        {/* ⬅️ ВІДОБРАЖЕННЯ ЦІНИ В БЛОЦІ */}
                        <h2>Ціна: {price.toFixed(2)} грн</h2> 
                    </div>
                    
                    <div className="description-box">
                        <h3>Опис</h3>
                        <p>{item.description || 'Опис відсутній.'}</p>
                    </div>
                    
                    <button 
                        onClick={handleAddToCart}
                        className="add-to-cart-btn"
                        style={{ backgroundColor: 'green', color: 'white', padding: '10px 20px', border: 'none', cursor: 'pointer', marginTop: '15px' }}
                    >
                        Додати в кошик
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ItemPage;