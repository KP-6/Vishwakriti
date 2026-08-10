import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { products } from '../data/products';

export const Checkout = () => {
  const navigate = useNavigate();
  const { user, addAddress } = useAuthStore();
  const { items, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [newAddress, setNewAddress] = useState({ street: '', city: '', state: '', pincode: '' });
  const [useSavedAddress, setUseSavedAddress] = useState(false);

  if (!user) {
    navigate('/');
    return null;
  }

  const cartProducts = items.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId)!,
  }));

  const total = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const orderId = Math.random().toString(36).substring(7);
    clearCart();
    navigate(`/order-confirmation/${orderId}`);
  };

  const handleSaveNewAddress = () => {
    if (newAddress.street && newAddress.city && newAddress.state && newAddress.pincode) {
      addAddress(newAddress);  // Save the new address
      setNewAddress({ street: '', city: '', state: '', pincode: '' }); // Reset address form
      setUseSavedAddress(true); // Switch to use saved address
    }
  };

  const userAddresses = user?.addresses || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif text-amber-900 mb-8">Checkout</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-serif text-amber-900 mb-4">Shipping Address</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Saved Address Options */}
              {userAddresses.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      id="useSavedAddress"
                      checked={useSavedAddress}
                      onChange={() => setUseSavedAddress(true)}
                    />
                    <label htmlFor="useSavedAddress">Use Saved Address</label>
                  </div>
                  {useSavedAddress && (
                    <div className="space-y-2">
                      {userAddresses.map((address, index) => (
                        <div key={index} className="p-4 border border-gray-300 rounded-md">
                          <p>{address.street}</p>
                          <p>{address.city}, {address.state} - {address.pincode}</p>
                          <button
                            type="button"
                            onClick={() => setNewAddress(address)}
                            className="text-amber-700 hover:text-amber-600"
                          >
                            Use this address
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* New Address Form */}
              <div className="flex items-center gap-4">
                <input
                  type="radio"
                  id="useNewAddress"
                  checked={!useSavedAddress}
                  onChange={() => setUseSavedAddress(false)}
                />
                <label htmlFor="useNewAddress">Enter New Address</label>
              </div>
              {!useSavedAddress && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-900">Street Address</label>
                    <input
                      type="text"
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      required
                      className="mt-1 block w-full rounded-md border-amber-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-900">City</label>
                    <input
                      type="text"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      required
                      className="mt-1 block w-full rounded-md border-amber-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-900">State</label>
                    <input
                      type="text"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      required
                      className="mt-1 block w-full rounded-md border-amber-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-900">PIN Code</label>
                    <input
                      type="text"
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      required
                      className="mt-1 block w-full rounded-md border-amber-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveNewAddress}
                    className="w-full bg-amber-700 text-white py-2 rounded-md hover:bg-amber-600"
                  >
                    Save Address and Use
                  </button>
                </div>
              )}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-amber-700 text-white py-2 rounded-md hover:bg-amber-600 disabled:bg-amber-400"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-serif text-amber-900 mb-4">Order Summary</h3>
            <div className="space-y-4">
              {cartProducts.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4">
                  <img
                    src={product.image || product.imageUrl}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform group-hover:scale-110"
                  />
                  <div>
                    <h4 className="font-medium text-amber-900">{product.name}</h4>
                    <p className="text-amber-600">Quantity: {quantity}</p>
                    <p className="text-amber-700">₹{(product.price * quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-amber-200 mt-4 pt-4">
              <div className="flex justify-between text-amber-900 font-medium">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
