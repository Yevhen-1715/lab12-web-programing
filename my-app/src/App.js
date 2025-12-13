// src/App.js

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import CatalogPage from './CatalogPage';
import ItemPage from './ItemPage';
import CartPage from './CartPage'; 
import CheckoutPage from './CheckoutPage'; 
// import SuccessPage from './SuccessPage';   <-- ЦЕ БУЛО НЕПРАВИЛЬНО
import SuccessPage from './Success.jsx';   // ⬅️ ВИПРАВЛЕНО: Додано розширення .jsx
import { ItemProvider } from './context/ItemContext';
import { Provider } from 'react-redux';
import store from './redux/store'; 

const App = () => {
    return (
        <Provider store={store}> 
            <Router>
                <ItemProvider> 
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/catalog" element={<CatalogPage />} />
                        <Route path="/item/:itemId" element={<ItemPage />} /> 
                        <Route path="/cart" element={<CartPage />} />
                        
                        <Route path="/checkout" element={<CheckoutPage />} /> 
                        <Route path="/success" element={<SuccessPage />} />
                        
                    </Routes>
                </ItemProvider>
            </Router>
        </Provider>
    );
};

export default App;