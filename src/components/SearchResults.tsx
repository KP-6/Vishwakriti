import React from 'react';
import { Link } from 'react-router-dom';
import { useSearchStore } from '../store/searchStore';

export const SearchResults = () => {
  const { query, results } = useSearchStore((state) => ({
    query: state.query,
    results: state.results,
  }));

  if (!query.trim()) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
      {results.length === 0 ? (
        <div className="p-4 text-center text-amber-600">
          No products found for "{query}"
        </div>
      ) : (
        <div className="divide-y divide-amber-100">
          {results.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="flex items-center gap-4 p-4 hover:bg-amber-50"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div>
                <h4 className="font-medium text-amber-900">{product.name}</h4>
                <p className="text-sm text-amber-600">{product.origin}</p>
                <p className="text-sm font-medium text-amber-700">
                  ₹{product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
