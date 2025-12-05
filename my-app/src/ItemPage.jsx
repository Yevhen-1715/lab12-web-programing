import React from 'react'; 
import { useParams } from 'react-router-dom';
import { useItems } from './context/ItemContext'; 
import './ItemPage.css';
import { useDispatch } from 'react-redux';
import { addItem } from './redux/cart/cart.actions'; 

const ItemPage = () => {

    const { itemId } = useParams(); 
    const { items } = useItems();
    // ХУК відправки
    const dispatch = useDispatch(); 

    if (!items) {
        return <h2>Завантаження даних про товари...</h2>;
    }
    
    const selectedItem = items.find(item => item.id.toString() === itemId);

    if (!selectedItem) {
        return <h1>404: Товар з ID "{itemId}" не знайдено.</h1>;
    }
    
    // ⬅️ КРОК 2.2: ФУНКЦІЯ ДЛЯ ДОДАВАННЯ
    const handleAddToCart = () => {
        // Відправляємо дію addItem, передаючи об'єкт поточного товару
        dispatch(addItem(selectedItem));
        alert(`Товар "${selectedItem.title}" додано до кошика!`);
    };

    return (
        <div className="item-page-container">
            <h1 className="item-title">{selectedItem.title}</h1>
            
            <div className="item-details-content">
                <div className="item-image-section">
                    <img 
                        src={selectedItem.imgUrl}
                        alt={selectedItem.title} 
                        className="item-detail-image"
                    />
                </div>
                
                <div className="item-info-section">
                    <p className="item-price">
                        Ціна: {selectedItem.expense} грн {/* ЗМІНИВ 'price' на 'expense' відповідно до вашого data.json */}
                    </p>
                    
                    <h2>Опис</h2>
                    <p className="item-description">{selectedItem.description}</p> 
                    
                    <button 
                        className="add-to-cart-button"
                        onClick={handleAddToCart}
                    >
                        Додати в кошик
                    </button>
                    
                </div>
            </div>
        </div>
    );
};

export default ItemPage;