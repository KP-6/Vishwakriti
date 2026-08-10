import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

export const ProductCard = ({ product }) => {
  return (
    <div className="group relative">
      {/* Wrap the entire card in a clickable Link */}
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-lg h-64 w-full bg-gray-100 flex items-center justify-center">
          <img
            src={product.image} // Ensure the products array includes a valid image field
            alt={product.name}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="mt-4 text-center">
          <h2 className="text-lg font-medium text-amber-900">{product.name}</h2>
          <p className="text-amber-700 font-medium">₹{product.price.toLocaleString()}</p>
          <p className="text-sm text-amber-600">{product.origin}</p>
        </div>
      </Link>
    </div>
  );
};
