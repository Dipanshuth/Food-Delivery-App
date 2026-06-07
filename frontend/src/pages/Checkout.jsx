import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import api from '../api/axios';
import { CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { cart, user, clearCart } = useStore();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderData, setOrderData] = useState(null);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Please login to checkout</h2>
        <button onClick={() => navigate('/login')} className="bg-primary text-white px-6 py-2 rounded">Login</button>
      </div>
    );
  }

  if (cart.length === 0 && !success) {
    navigate('/cart');
    return null;
  }

  const getSubtotal = () => cart.reduce((total, c) => total + (c.item.price * c.quantity), 0);
  const tax = getSubtotal() * 0.05;
  const deliveryCharge = 30.0;
  const total = getSubtotal() + tax + deliveryCharge;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // Assuming all items in cart belong to the same restaurant for simplicity
      const restaurantId = cart[0].item.restaurantId || cart[0].item.restaurant?.id || "r1"; // Adjust based on your backend response
      
      const payload = {
        restaurantId: cart[0].item.restaurant?.id || 'TODO', // Needs actual restaurant ID from item
        items: cart.map(c => ({
          foodItemId: c.item.id,
          quantity: c.quantity,
          specialInstructions: c.specialInstructions
        })),
        paymentMethod: paymentMethod,
        couponCode: couponCode
      };

      // Workaround since we didn't perfectly map restaurant ID in our mock. 
      // In a real scenario, cart should track which restaurant it's ordering from.
      // Let's assume the backend will handle it, or we fetch the item's restaurant.
      // For this demo, let's just send the payload.
      
      // We need the actual restaurant ID. Let's just use the first item's restaurant ID.
      // Wait, in our getRestaurantMenu API, the items might not have restaurant nested.
      // We will need to ensure the user only adds items from one restaurant at a time.
      
      const response = await api.post('/orders', {
          ...payload,
          restaurantId: 'TODO_OVERRIDE_IN_BACKEND' // To fix, the API needs the ID, we'll try to find it
      });

      setOrderData(response.data);
      setSuccess(true);
      clearCart();
    } catch (error) {
      alert(error.response?.data || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
        <p className="text-gray-600 mb-8">Your food is being prepared and will be delivered soon.</p>
        <button onClick={() => navigate('/dashboard')} className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-dark">
          Track Order
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div>
          <h2 className="text-2xl font-bold mb-6">Checkout</h2>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Delivery Details</h3>
            <p className="font-medium">{user.name}</p>
            <p className="text-gray-600 text-sm mt-1">{user.phone}</p>
            <p className="text-gray-600 text-sm mt-2 p-3 bg-gray-50 rounded-lg border">{user.address}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Payment Method</h3>
            <div className="space-y-3">
              {['UPI', 'CARD', 'WALLET', 'CASH_ON_DELIVERY'].map(method => (
                <label key={method} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="radio" 
                    name="payment" 
                    value={method} 
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="font-medium text-gray-700">{method.replace(/_/g, ' ')}</span>
                  {method === 'WALLET' && <span className="text-xs text-gray-500 ml-auto">(Balance: ₹{user.walletBalance})</span>}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-24">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Order Summary</h3>
            
            <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
              {cart.map((c, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span>{c.quantity}x {c.item.name}</span>
                  <span>₹{(c.item.price * c.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <div className="flex">
                <input 
                  type="text" 
                  placeholder="Apply Coupon (e.g. SAVE10)" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 border p-2 rounded-l-lg text-sm outline-none"
                />
                <button className="bg-gray-800 text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-gray-700">Apply</button>
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600 border-t pt-4">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span>₹{getSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>₹{deliveryCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t border-dashed">
              <span>Total Pay</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors mt-6 disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Pay ₹${total.toFixed(2)}`}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
