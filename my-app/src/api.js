import axios from 'axios';
const API_BASE_URL = 'http://localhost:3000/api'; 

export const getProducts = async (filters) => {
    try {
        const queryParams = new URLSearchParams();
        
        if (filters.search) {
            queryParams.append('q', filters.search); 
        }
        if (filters.color) {
            queryParams.append('color', filters.color);
        }
        if (filters.size) {
            queryParams.append('size', filters.size);
        }
        if (filters.type) {
            queryParams.append('type', filters.type);
        }

        const url = `${API_BASE_URL}/products?${queryParams.toString()}`;
        
        const response = await axios.get(url);
        
        return response.data; 

    } catch (error) {
        console.error('Помилка при отриманні продуктів:', error.message);

        throw error; 
    }
};