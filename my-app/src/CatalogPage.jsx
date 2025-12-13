import React, { useState, useEffect, useCallback } from 'react'; 
import HeaderComponent from "./components/layout/header/Header.Component";
import FooterComponent from "./components/layout/footer/FooterComponent";
import ProductTile from "./components/layout/product/ProductTile.jsx";
import Select from "./components/common/Select";
import PrimaryButton from "./components/common/PrimaryButton";
import Loader from "./components/common/Loader.jsx";
import { getProducts } from './api';
import { useItems } from './context/ItemContext'; 
import './CatalogPage.css';

const MOCK_OPTIONS = {
    colors: ['red', 'blue', 'green'],
    sizes: ['S', 'M', 'L', 'XL'],
    types: ['T-shirt', 'Hoodie', 'Pants']
};

const CatalogPage = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const { filter, setFilter } = useItems();

    const fetchProducts = useCallback(async () => {
        setIsLoading(true); 
        setError(null);

        const currentFilters = { 
            search: filter.search, 
            color: filter.color, 
            size: filter.size, 
            type: filter.type 
        };

        try {
            const data = await getProducts(currentFilters); 
            setProducts(data); 
        } catch (err) {
            setError('Не вдалося завантажити продукти. Спробуйте пізніше.');
            console.error('Loading error:', err);
            setProducts([]);
        } finally {
            setIsLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleSearchChange = (event) => {
        setFilter(prev => ({ ...prev, search: event.target.value })); 
    };
    
    const handleFilterChange = (key, value) => {
        setFilter(prev => ({ ...prev, [key]: value }));
    };

    const uniqueColors = ['', ...MOCK_OPTIONS.colors];
    const uniqueSizes = ['', ...MOCK_OPTIONS.sizes];
    const uniqueTypes = ['', ...MOCK_OPTIONS.types];
 
    let content;

    if (isLoading) {
        content = <Loader />; 
    } else if (error) {
        content = <p className="error-message" style={{ color: 'blue', padding: '20px' }}>{error}</p>;
    } else if (products.length === 0) {
        content = <p style={{ padding: '20px' }}>На жаль, за вашими критеріями товарів не знайдено.</p>;
    } else {
        // Відображаємо сітку продуктів
        content = products.map((item) => (
            <ProductTile 
                key={item.id}
                item={item}
                showPrice={true}
                showDetailsButton={true} 
            />
        ));
    }

    return (
        <div className="app-global">
            <HeaderComponent activeTab="catalog" />

            <main className="container">
                
                <div className="catalog-filters" style={{ display: 'flex', gap: '15px', padding: '15px', border: '1px solid #eee', marginBottom: '20px' }}>
                    <input 
                        type="text" 
                        placeholder="Пошук (назва, опис, тип)..." 
                        onChange={handleSearchChange} 
                        value={filter.search}
                        style={{ padding: '8px', minWidth: '200px' }}
                    />

                    <Select 
                        options={uniqueColors.map(c => ({ value: c, label: c || 'Всі кольори' }))} 
                        placeholder="Колір" 
                        onChange={(e) => handleFilterChange('color', e.target.value)}
                        value={filter.color}
                    />
                    
                    <Select 
                        options={uniqueSizes.map(s => ({ value: s, label: s || 'Всі розміри' }))} 
                        placeholder="Розмір" 
                        onChange={(e) => handleFilterChange('size', e.target.value)}
                        value={filter.size}
                    />

                    <Select 
                        options={uniqueTypes.map(t => ({ value: t, label: t || 'Всі типи' }))} 
                        placeholder="Тип" 
                        onChange={(e) => handleFilterChange('type', e.target.value)}
                        value={filter.type}
                    />
                    <PrimaryButton onClick={() => setFilter({ search: '', color: '', size: '', type: '' })}>
                        Скинути
                    </PrimaryButton>
                </div>

                <section className="catalog-products-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                    {content}
                </section>
            </main>

            <FooterComponent />
        </div>
    );
};

export default CatalogPage;