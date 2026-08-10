import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { products } from '../data/products';
import { Trash2, Plus, Minus } from 'lucide-react';

export const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity } = useCartStore();

  const cartProducts = items.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId)!,
  }));

  const total = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-serif text-amber-900 mb-4">Your Cart is Empty</h2>
        <p className="text-amber-700 mb-8">Start shopping to add items to your cart.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-amber-700 text-white px-6 py-2 rounded-md hover:bg-amber-600"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif text-amber-900 mb-8">Shopping Cart</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartProducts.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm"
            >
              <img
                src={product.image || product.imageUrl}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110"
              />
              <div className="flex-1">
                <h3 className="text-lg font-medium text-amber-900">{product.name}</h3>
                <p className="text-amber-600">{product.origin}</p>
                <p className="text-amber-700 font-medium">₹{product.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
                  className="p-1 rounded-md hover:bg-amber-100"
                >
                  <Minus className="h-4 w-4 text-amber-700" />
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="p-1 rounded-md hover:bg-amber-100"
                >
                  <Plus className="h-4 w-4 text-amber-700" />
                </button>
              </div>
              <button
                onClick={() => removeItem(product.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm h-fit">
          <h3 className="text-xl font-serif text-amber-900 mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-amber-700">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-amber-700">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="border-t border-amber-200 pt-2 flex justify-between font-medium text-amber-900">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-amber-700 text-white py-2 rounded-md hover:bg-amber-600"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};