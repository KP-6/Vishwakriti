import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { categories, getProductsByCategory } from '../data/products';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

export const CategoryPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const category = categories.find((c) => c.id === categoryId);
  const categoryProducts = getProductsByCategory(categoryId!);
  const { addItem: addToWishlist, hasItem: isInWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-serif text-amber-900 mb-4">Category Not Found</h1>
        <p className="text-amber-600">We couldn't find the category you're looking for.</p>
        <Link to="/" className="text-amber-700 underline">
          Go Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 bg-amber-700 text-white py-2 px-4 rounded-md hover:bg-amber-600"
      >
        Go Back
      </button>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif text-amber-900 mb-4">{category.name}</h1>
        <p className="text-amber-600 max-w-2xl mx-auto">{category.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categoryProducts.map((product) => (
          <div key={product.id} className="group">
            <Link to={`/product/${product.id}`} className="block">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={product.image || product.imageUrl}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110"
                />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    addToWishlist(product.id);
                  }}
                  className={`absolute top-4 right-4 p-2 rounded-full shadow-lg transition-colors ${
                    isInWishlist(product.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>
              <h3 className="text-lg font-medium text-amber-900">{product.name}</h3>
              <p className="text-amber-700 font-medium">₹{product.price.toLocaleString()}</p>
            </Link>
            <button
              onClick={() => addToCart(product.id)}
              className="w-full mt-4 bg-amber-700 text-white py-2 rounded-md hover:bg-amber-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
