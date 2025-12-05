import React from 'react';

const Loader = () => (
    <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        width: '100%', 
        padding: '50px' 
    }}>

        <div className="loader-spinner" style={{
            border: '4px solid rgba(0, 0, 0, 0.1)',
            borderTop: '4px solid #3498db',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            animation: 'spin 1s linear infinite'
        }}></div>
        <style>{`
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `}</style>
        <p style={{ marginLeft: '15px', color: '#555' }}>Завантаження товарів...</p>
    </div>
);

export default Loader;