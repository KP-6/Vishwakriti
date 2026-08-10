import React from 'react';
import { Hero } from '../components/Hero';
import { CategoryGrid } from '../components/CategoryGrid';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Explore Categories Section */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          
          
          <CategoryGrid />
          <div className="mt-8">
            <Link
              to="/products"
              className="bg-amber-500 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-amber-600"
            >
              Explore All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
        
        
          <FeaturedProducts />
        </div>
      </section>
    </>
  );
};
