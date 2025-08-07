import React from 'react';
import './ProductList.css';


const ProductItem = ({ product }) => {
    const { name, price, description } = product;

    return (
        <div className="product-item">
            <h2>{name}</h2>
            <p className="price">${price.toFixed(2)}</p>
            <p className="description">{description}</p>
        </div>
    );
};

export default ProductItem;