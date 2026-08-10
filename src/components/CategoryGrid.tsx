import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

export const CategoryGrid = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif text-amber-900 mb-8 text-center">
        Explore Our Categories
      </h2>
      <p className="text-amber-600 max-w-2xl mx-auto mb-8">
            Discover the finest handcrafted products from different art forms and regions of India.
          </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className="group relative h-64 overflow-hidden rounded-lg shadow-lg hover:shadow-xl transform transition-transform"
          >
            {/* Category Image */}
            <img
              src={category.imageUrl}
              alt={category.name}
              className="h-full w-full object-cover transition-transform group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

            {/* Category Text */}
            <div className="absolute bottom-0 p-6 transition-transform group-hover:translate-y-[-8px]">
              <h3 className="text-2xl font-serif text-amber-50 mb-2">
                {category.name}
              </h3>
              <p className="text-amber-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                {category.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
