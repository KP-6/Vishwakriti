import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export const OrderConfirmation = () => {
  const { orderId } = useParams();
  const expectedDelivery = new Date();
  expectedDelivery.setDate(expectedDelivery.getDate() + 7);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <div className="text-green-500 mb-4">
          <CheckCircle className="h-16 w-16 mx-auto" />
        </div>
        <h2 className="text-3xl font-serif text-amber-900 mb-2">Order Confirmed!</h2>
        <p className="text-amber-600 mb-6">
          Thank you for shopping with Vishwakriti. Your order has been confirmed.
        </p>
        <div className="space-y-4 mb-8">
          <div>
            <p className="text-sm text-amber-600">Order Number</p>
            <p className="font-medium text-amber-900">{orderId}</p>
          </div>
          <div>
            <p className="text-sm text-amber-600">Expected Delivery</p>
            <p className="font-medium text-amber-900">{expectedDelivery.toDateString()}</p>
          </div>
        </div>
        <Link to="/account" className="text-amber-700 underline">
          Go to My Account
        </Link>
      </div>
    </div>
  );
};
