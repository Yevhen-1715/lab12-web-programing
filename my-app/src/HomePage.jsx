import React, { useState } from 'react';
import HeaderComponent from './components/layout/header/Header.Component';
import MainBanner from './components/layout/product/MainBanner';
import ProductTile from './components/layout/product/ProductTile';
import FooterComponent from './components/layout/footer/FooterComponent';
import './HomePage.css';
import { useItems } from './context/ItemContext'; 

const INITIAL_VISIBLE_COUNT = 3;
const LOAD_MORE_STEP = 3;

const HomePage = () => {
    const { items } = useItems();
    // Керування станом
    const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
    const randomContent = [
        { id: 'r1', type: 'random', title: 'Особлива пропозиція!', description: 'Тільки сьогодні знижка 20% на обрані товари.' },
        { id: 'r2', type: 'random', title: 'Новини компанії', description: 'Ми відкрили новий склад для швидшої доставки!' },
        { id: 'r3', type: 'random', title: 'Поради стиліста', description: 'Як поєднати кольори цього сезону.' },
        { id: 'r4', type: 'random', title: 'Ексклюзив', description: 'Спеціально для наших підписників.' },
    ];
    
    const mixedContent = [...items.slice(0, 3), ...randomContent, ...items.slice(3)];
    const handleViewMore = () => {
        setVisibleCount(prevCount => prevCount + LOAD_MORE_STEP);
    };

    const contentToDisplay = mixedContent.slice(0, visibleCount);
    const hasMore = visibleCount < mixedContent.length;

    return (
        <div className="app-global">
            <HeaderComponent activeTab="home"/>
            <main className="container">
                <MainBanner />
                <section className="tile-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                    {contentToDisplay.map((item) => (
                        item.type === 'random' ? (
                            <div key={item.id} style={{ border: '1px dashed #aaa', padding: '15px', width: '300px' }}>
                                <h5 className="product-tile-title">{item.title}</h5> 
                                <p className="product-tile-description">{item.description}</p>
                            </div>
                        ) : (
                            <ProductTile 
                                key={item.id} 
                                item={item} 
                                showPrice={true}
                                showDetailsButton={true}
                            />
                        )
                    ))}
                </section>
                {hasMore && (
                    // Прив'язка (UI)
                    <button className="view-more-button" onClick={handleViewMore}>
                        View more
                    </button>
                )}

            </main>
            <FooterComponent />
        </div>
    );
};

export default HomePage;