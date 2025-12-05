import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./ProductTile.css"; 

const MAX_LENGTH = 120; 

const ProductTile = ({ item, showPrice, showDetailsButton }) => { 
    const navigate = useNavigate(); 
    
    // Дивитись більше
    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
    const shouldTruncate = item.description && item.description.length > MAX_LENGTH;
    const displayedDescription = shouldTruncate && !isDescriptionExpanded
        ? item.description.substring(0, MAX_LENGTH) + '...'
        : item.description;

    const toggleDescription = () => {
        setIsDescriptionExpanded(!isDescriptionExpanded);
    };

    const handleViewDetails = () => {
        navigate(`/item/${item.id}`); 
    };

    return ( 
        <div className="product-tile-card"> 
            
            <div className="product-tile-image-container">
                <img 
                    src={item.imgUrl}
                    alt={item.title} 
                    className="product-tile-image"
                />
            </div>
            
            <h5 className="product-tile-title">{item.title}</h5> 
            
            <p className="product-tile-description">{displayedDescription}</p>

            {showPrice && (
                <div className="product-tile-price">
                    <p>Ціна: {item.price} грн</p> 
                </div>
            )}

            {(shouldTruncate || showDetailsButton) && (
                <button 
                    className="view-more-button"
                    onClick={shouldTruncate ? toggleDescription : handleViewDetails}
                > 
                    {shouldTruncate 
                        ? (isDescriptionExpanded ? 'Згорнути' : 'Дивитись більше')
                        : 'Дивитись деталі' 
                    }
                </button>
            )}
        </div>
    );
};

export default ProductTile;