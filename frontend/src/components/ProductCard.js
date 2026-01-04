import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <Link to={`/product/${product._id}`}>
        <img
          src={(product.images && product.images[0]) || '/placeholder.jpg'}
          alt={product.name}
          className="w-full h-48 object-contain mb-4"
        />
      </Link>
      <div className="space-y-2">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-sm font-medium line-clamp-2 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center space-x-1">
          <div className="flex text-yellow-400">
            {'★'.repeat(Math.floor(product.rating || 0))}
            {'☆'.repeat(5 - Math.floor(product.rating || 0))}
          </div>
          <span className="text-sm text-gray-600">({product.numReviews || 0})</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500">
          {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
