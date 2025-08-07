import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';

const App = () => {
  const [products] = useState([
    {
      id: 1,
      name: "Bose Headphones",
      price: 100,
      description: "High-quality sound and noise cancellation."
    },
    {
      id: 2,
      name: "Iphone 17",
      price: 1200,
      description: "Latest model with amazing features."
    },
    {
      id: 3,
      name: "MSI Desktop Computer",
      price: 1525,
      description: "Powerful performance for all your games."
    },
    {
      id: 4,
      name: "Apple Watch 7 SE",
      price: 199.99,
      description: "Track your fitness and notifications on the go."
    }
  ]);

  return (
    <div className="app-container">
      <h1>💻🛒 Donny's Electronic Retail Store</h1>
      <ProductList products={products} />
    </div>
  );
};

export default App;
