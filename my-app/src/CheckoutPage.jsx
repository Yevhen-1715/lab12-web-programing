import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from './redux/cart/cart.actions';
// Імпорт VARIANTS видалено, оскільки ваш api.js не експортує його.
// Ми припускаємо, що повні дані товару (name, price) вже є у Redux-стані кошика.

// Схема валідації (Вимоги: 5 полів, складніші правила, RegEx)
const CheckoutSchema = Yup.object().shape({
    
    // 1. Повне ім'я (Складне правило: min/max довжина)
    fullName: Yup.string()
        .min(2, 'Мінімум 2 символи')
        .max(50, 'Максимум 50 символів')
        .required('Повне ім\'я є обов\'язковим'),

    // 2. Email (Складне правило: формат email)
    email: Yup.string()
        .email('Невірний формат email')
        .required('Email є обов\'язковим'),

    // 3. Номер телефону (Вимога: RegEx, не-string)
    phone: Yup.string()
        .matches(
            /^\+?3?8?0\d{9}$/, // RegEx для українського номера
            'Телефон має бути у форматі +380XXXXXXXXX або 0XXXXXXXXX'
        )
        .required('Телефон є обов\'язковим'),

    // 4. Поштовий індекс (Вимога: RegEx - точно 5 цифр)
    zipCode: Yup.string()
        .matches(
            /^\d{5}$/, 
            'Індекс має складатися рівно з 5 цифр'
        )
        .required('Поштовий індекс є обов\'язковим'),
        
    // 5. Адреса (Складне правило: min довжина)
    address: Yup.string()
        .min(10, 'Адреса повинна бути не менше 10 символів')
        .required('Адреса є обов\'язковою'),
});

const CheckoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Отримання даних кошика з Redux
    const cartItems = useSelector(state => state.cart.items);
    
    // Вважаємо, що елементи кошика (cartItems) вже містять name, price та quantity.
    const detailedCartItems = cartItems; 

    // Розрахунок загальної суми
    const totalAmount = detailedCartItems.reduce(
        (acc, item) => acc + (item.price * item.quantity), 0
    ).toFixed(2);

    const initialValues = {
        fullName: '', email: '', phone: '', zipCode: '', address: '',
    };

    const handleSubmit = (values, { setSubmitting }) => {
        console.log('Дані замовлення:', values);
        
        // Очищення кошика
        dispatch(clearCart());
        
        setSubmitting(false);
        
        // Перенаправлення на сторінку успіху (Success Page)
        navigate('/success'); 
    };

    if (detailedCartItems.length === 0) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', minHeight: '80vh' }}>
                <h2>🛒 Кошик порожній</h2>
                <p>Додайте товари, щоб перейти до оформлення.</p>
                <button onClick={() => navigate('/catalog')}>Перейти до каталогу</button>
            </div>
        );
    }
    
    return (
        <div style={{ display: 'flex', maxWidth: '1200px', margin: '0 auto', padding: '20px', gap: '40px' }}>
            
            <div style={{ flex: 2, paddingRight: '20px' }}>
                <h3>👤 Деталі доставки</h3>
                
                <Formik
                    initialValues={initialValues}
                    validationSchema={CheckoutSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form style={{ display: 'grid', gap: '15px' }}>
                            {/* 1. Повне ім'я */}
                            <div><label htmlFor="fullName">Повне ім'я *</label>
                            <Field type="text" name="fullName" placeholder="Іван Іванович" style={{ padding: '10px', width: '100%' }} />
                            <ErrorMessage name="fullName" component="div" style={{ color: 'red', fontSize: '0.9em' }} /></div>

                            {/* 2. Email */}
                            <div><label htmlFor="email">Email *</label>
                            <Field type="email" name="email" placeholder="example@gmail.com" style={{ padding: '10px', width: '100%' }} />
                            <ErrorMessage name="email" component="div" style={{ color: 'red', fontSize: '0.9em' }} /></div>

                            {/* 3. Номер телефону (RegEx) */}
                            <div><label htmlFor="phone">Телефон (+380XXXXXXXXX) *</label>
                            <Field type="tel" name="phone" placeholder="+380" style={{ padding: '10px', width: '100%' }} />
                            <ErrorMessage name="phone" component="div" style={{ color: 'red', fontSize: '0.9em' }} /></div>
                            
                            {/* 4. Поштовий індекс (RegEx) */}
                            <div><label htmlFor="zipCode">Поштовий індекс (5 цифр) *</label>
                            <Field type="text" name="zipCode" placeholder="01001" style={{ padding: '10px', width: '100%' }} />
                            <ErrorMessage name="zipCode" component="div" style={{ color: 'red', fontSize: '0.9em' }} /></div>

                            {/* 5. Адреса */}
                            <div><label htmlFor="address">Адреса доставки *</label>
                            <Field as="textarea" name="address" placeholder="Вул. Свободи 12, кв 34" style={{ padding: '10px', minHeight: '80px', width: '100%' }} />
                            <ErrorMessage name="address" component="div" style={{ color: 'red', fontSize: '0.9em' }} /></div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting} 
                                style={{ padding: '15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1.1em', marginTop: '20px' }}
                            >
                                {isSubmitting ? 'Обробка...' : `Оформити замовлення на ${totalAmount} грн`}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>

            {/* Блок з інформацією про замовлення */}
            <div style={{ flex: 1, border: '1px solid #ccc', padding: '20px', borderRadius: '8px', height: 'fit-content' }}>
                <h4>🛒 Деталі вашого замовлення</h4>
                <hr/>
                {detailedCartItems.map((item, index) => (
                    <div key={item.id || index} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted #eee', padding: '10px 0' }}>
                        <span>{item.name} (x{item.quantity})</span>
                        <span style={{ fontWeight: 'bold' }}>{(item.price * item.quantity).toFixed(2)} грн</span>
                    </div>
                ))}
                <div style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '1.4em', display: 'flex', justifyContent: 'space-between' }}>
                    <span>ВСЬОГО:</span>
                    <span style={{ color: '#dc3545' }}>{totalAmount} грн</span>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;