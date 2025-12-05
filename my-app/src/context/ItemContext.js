import React, { createContext, useState, useContext } from 'react';

const INITIAL_ITEMS = [
  { 
    id: 't1', 
    title: 'Футболка "Класика"', 
    price: 299, 
    description: 'М’яка бавовняна футболка для щоденного використання.', 
    color: 'blue', 
    size: 'M', 
    type: 't-shirt',
    imgUrl: '/images/футболка класична.jpg' 
  },
  {  
    id: 'p2', 
    title: 'Карго штани', 
    price: 899, 
    description: 'Міцні штани з багатьма кишенями. Відмінно підходять для подорожей.', 
    color: 'khaki', 
    size: 'L', 
    type: 'pants',
    imgUrl: '/images/kargo.jpg' 
  },
  { 
    id: 's3', 
    title: 'Сорочка "Елегант"', 
    price: 650, 
    description: 'Ідеальна сорочка для офіційного чи ділового стилю.', 
    color: 'white', 
    size: 'S', 
    type: 'shirt',
    imgUrl: '/images/сорочка елегант.jpg' 
  },
  { 
    id: 't4', 
    title: 'Спортивний топ', 
    price: 350, 
    description: 'Легкий матеріал для тренувань, швидко сохне.', 
    color: 'black', 
    size: 'M', 
    type: 't-shirt',
    imgUrl: '/images/спортивний топ.jpg' 
  },
  { 
    id: 'p5', 
    title: 'Джинси Slim', 
    price: 1200, 
    description: 'Класичні джинси Slim Fit. Зручні та стильні.', 
    color: 'blue', 
    size: 'L', 
    type: 'pants',
    imgUrl: '/images/Джинси Slim.jpg' 
  },
  { 
    id: 's6', 
    title: 'Сорочка в клітинку', 
    price: 750, 
    description: 'Повсякденна сорочка в модну клітинку.', 
    color: 'red', 
    size: 'XL', 
    type: 'shirt',
    imgUrl: '/images/Сорочка в клітинку.jpg' 
  },
];

const ItemContext = createContext();

export const useItems = () => useContext(ItemContext);

export const ItemProvider = ({ children }) => {
  const [items] = useState(INITIAL_ITEMS);
  const [filter, setFilter] = useState({ search: '', color: '', size: '', type: '' });
  
  const getItemById = (id) => items.find(item => item.id === id);

  return (
    <ItemContext.Provider value={{ items, filter, setFilter, getItemById }}>
      {children}
    </ItemContext.Provider>
  );
};