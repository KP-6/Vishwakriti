import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

export const ProductPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === productId);
  const { addItem: addToWishlist, hasItem: isInWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 bg-amber-700 text-white py-2 px-4 rounded-md hover:bg-amber-600"
      >
        Go Back
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <img
            src={product.image} // Changed from product.imageUrl to product.image
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl font-serif text-amber-900 mb-2">{product.name}</h1>
          <p className="text-amber-600 mb-4">{product.origin}</p>
          <p className="text-2xl font-medium text-amber-900 mb-6">
            ₹{product.price.toLocaleString()}
          </p>
          <p className="text-amber-700 mb-8">{product.description}</p>
          <div className="space-y-4">
            <button
              onClick={() => addToCart(product.id)}
              className="w-full flex items-center justify-center gap-2 bg-amber-700 text-white py-3 rounded-md hover:bg-amber-600"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>
            <button
              onClick={() => addToWishlist(product.id)}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-md border ${
                isInWishlist(product.id)
                  ? 'bg-red-500 text-white border-red-500'
                  : 'border-amber-700 text-amber-700 hover:bg-amber-50'
              }`}
            >
              <Heart className="h-5 w-5" />
              {isInWishlist(product.id) ? 'Added to Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
