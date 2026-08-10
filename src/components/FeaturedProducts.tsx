import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { products } from '../data/products';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

export const FeaturedProducts = () => {
  // Shuffle the products array function
  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
  };

  // Create a shuffled copy of the products array and select the first 4
  const shuffledProducts = [...products];
  shuffleArray(shuffledProducts);
  const featuredProducts = shuffledProducts.slice(0, 4);

  const { addItem: addToWishlist, hasItem: isInWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  return (
   <div className="bg-amber-50 py-16">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-3xl font-serif text-amber-900 mb-8 text-center">
      Featured Artisan Pieces
    </h2>
    <p className="text-amber-600 max-w-2xl mx-auto mb-8">
      Check out our best-selling and most loved products.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {featuredProducts.map((product) => (
        <div key={product.id} className="group relative">
          {/* Product Image */}
          <Link to={`/product/${product.id}`} className="block">
            <div className="relative overflow-hidden rounded-lg h-64 w-full bg-gray-100 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </Link>

          {/* Wishlist and Cart Buttons */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => addToWishlist(product.id)}
              className={`p-2 rounded-full shadow-md transition-colors ${
                isInWishlist(product.id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-amber-900 hover:bg-amber-100'
              }`}
            >
              <Heart className="h-5 w-5" />
            </button>
            <button
              onClick={() => addToCart(product.id)}
              className="p-2 rounded-full shadow-md bg-amber-700 text-white hover:bg-amber-600 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>

          {/* Product Details */}
          <div className="mt-4 text-center space-y-1">
            <Link
              to={`/product/${product.id}`}
              className="block text-lg font-medium text-amber-900 hover:text-amber-700"
            >
              {product.name}
            </Link>
            <p className="text-amber-700 font-medium">
              ₹{product.price.toLocaleString()}
            </p>
            <p className="text-sm text-amber-600">{product.origin}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

  );
};
