// src/SuccessPage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

const SuccessPage = () => {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <div style={{ padding: '40px', textAlign: 'center', minHeight: '80vh' }}>
            <h2>🎉 Замовлення Успішно Оформлено!</h2>
            <p>Дякуємо за вашу покупку. Наш менеджер зв'яжеться з вами найближчим часом для уточнення деталей.</p>
            <button 
                onClick={handleGoHome} 
                style={{ 
                    padding: '10px 20px', 
                    backgroundColor: '#007bff', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    marginTop: '20px'
                }}
            >
                На головну сторінку
            </button>
        </div>
    );
};

export default SuccessPage;