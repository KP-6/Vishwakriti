import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigation hook
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const AllProducts = () => {
  const [shuffledProducts, setShuffledProducts] = useState(products);
  const navigate = useNavigate(); // Initialize navigation

  useEffect(() => {
    // Shuffle the products randomly
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setShuffledProducts(shuffled);
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)} // Go back to the previous page
        className="mb-8 inline-flex items-center bg-amber-700 text-white px-4 py-2 rounded-lg shadow hover:bg-amber-600 transition-colors"
      >
        &larr; Go Back
      </button>

      <h1 className="text-3xl font-serif text-center text-amber-900 mb-8">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {shuffledProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
