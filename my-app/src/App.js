import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import CatalogPage from './CatalogPage';
import ItemPage from './ItemPage';
import CartPage from './CartPage'; 
import CheckoutPage from './CheckoutPage'; 
import SuccessPage from './Success.jsx';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import ProtectedRoute from './components/common/ProtectedRoute';
import { ItemProvider } from './context/ItemContext';
import { Provider } from 'react-redux';
import store from './redux/store'; 




const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <ItemProvider>
          <Routes>

            {/* PUBLIC */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* PROTECTED */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/catalog"
              element={
                <ProtectedRoute>
                  <CatalogPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/item/:itemId"
              element={
                <ProtectedRoute>
                  <ItemPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/success"
              element={
                <ProtectedRoute>
                  <SuccessPage />
                </ProtectedRoute>
              }
            />

          </Routes>
        </ItemProvider>
      </Router>
    </Provider>
  );
};

export default App;
