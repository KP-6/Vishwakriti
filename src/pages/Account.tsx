import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore'; // Import the store
import { User, MapPin, Package, LogOut, PlusCircle } from 'lucide-react';

export const Account = () => {
  const navigate = useNavigate();
  const { user, logout, addAddress, addOrder } = useAuthStore(); // Use the store
  const [newAddress, setNewAddress] = useState('');
  const [newOrder, setNewOrder] = useState('');

  if (!user) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddAddress = () => {
    if (newAddress.trim()) {
      // Add address only if it's not empty
      addAddress({ street: newAddress, city: '', state: '', pincode: '' }); // Update with actual address object format
      setNewAddress('');
    } else {
      alert('Please enter a valid address');
    }
  };

  const handleAddOrder = () => {
    if (newOrder.trim()) {
      // Create an order object with more details (you can customize it as needed)
      const newOrderDetails = {
        id: Date.now().toString(),  // You can replace with a proper ID generation method
        items: [newOrder],  // Add item name or any other relevant information
        date: new Date().toLocaleDateString(),
      };
      addOrder(newOrderDetails);  // Add to order history
      setNewOrder(''); // Clear the order input field
      navigate('/account#order-history');  // Redirect to order history section
    } else {
      alert('Please enter a valid order');
    }
  };

  // Ensure user.addresses and user.orders are always arrays
  const userAddresses = user.addresses || [];
  const userOrders = user.orders || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-semibold text-gray-800 mb-8">My Account</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* User Profile Section */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-amber-100 p-3 rounded-full">
              <User className="h-6 w-6 text-amber-700" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 p-2 rounded-md"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* User Details Section */}
        <div className="md:col-span-3 space-y-6">
          {/* Addresses Section */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">My Addresses</h3>
              <button
                onClick={handleAddAddress}
                className="text-amber-700 hover:text-amber-600 flex items-center gap-2"
              >
                <PlusCircle className="h-5 w-5" />
                <span>Add New</span>
              </button>
            </div>
            <input
              type="text"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              placeholder="Enter your address"
              className="w-full px-4 py-2 rounded-md bg-gray-50 border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 mb-4"
            />
            {userAddresses.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <MapPin className="h-8 w-8 mx-auto mb-2" />
                <p>No addresses saved yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userAddresses.map((address, index) => (
                  <div key={index} className="border border-gray-300 p-4 rounded-md">
                    <p className="font-medium text-gray-800">{address.street}</p>
                    <p className="text-sm text-gray-600">{`${address.city}, ${address.state} ${address.pincode}`}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order History Section */}
          <div id="order-history" className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Order History</h3>
            <input
              type="text"
              value={newOrder}
              onChange={(e) => setNewOrder(e.target.value)}
              placeholder="Enter a recent order"
              className="w-full px-4 py-2 rounded-md bg-gray-50 border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 mb-4"
            />
            <button
              onClick={handleAddOrder}
              className="w-full bg-amber-700 text-white py-2 rounded-md hover:bg-amber-600 transition-colors mb-4"
            >
              Add Order
            </button>

            {userOrders.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-8 w-8 mx-auto mb-2" />
                <p>No orders placed yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userOrders.map((order, index) => (
                  <div key={index} className="border border-gray-300 p-4 rounded-md">
                    <p className="font-medium text-gray-800">{order.items.join(', ')}</p>
                    <p className="text-sm text-gray-600">{order.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
