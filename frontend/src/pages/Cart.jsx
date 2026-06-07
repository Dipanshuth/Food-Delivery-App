import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Info } from 'lucide-react';
import useStore from '../store/useStore';

export default function Cart() {
  const { cart, addToCart, removeFromCart } = useStore();
  const navigate = useNavigate();

  const getSubtotal = () => {
    return cart.reduce((total, c) => total + (c.item.price * c.quantity), 0);
  };

  const tax = getSubtotal() * 0.05;
  const deliveryCharge = 30.0;
  const total = getSubtotal() + tax + deliveryCharge;

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-2130356-1800917.png" alt="Empty Cart" className="w-64 mx-auto mb-6 opacity-80" />
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-8">You can go to home page to view more restaurants</p>
        <Link to="/restaurants" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-dark">
          See Restaurants Near You
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Cart Items */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold mb-6 border-b pb-4">Order Items</h2>
            
            <div className="space-y-6">
              {cart.map((c, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div className="flex items-start">
                    <span className={`w-4 h-4 border mt-1 mr-3 flex items-center justify-center rounded-sm ${c.item.category === 'VEG' || c.item.category === 'VEGAN' ? 'border-green-600' : 'border-red-600'}`}>
                      <span className={`w-2 h-2 rounded-full ${c.item.category === 'VEG' || c.item.category === 'VEGAN' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-800">{c.item.name}</h3>
                      <p className="text-gray-500 text-sm">₹{c.item.price}</p>
                      {c.specialInstructions && (
                        <p className="text-xs text-orange-600 bg-orange-50 mt-1 px-2 py-1 rounded inline-flex items-center">
                          <Info className="w-3 h-3 mr-1" /> {c.specialInstructions}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <div className="flex items-center border border-gray-300 rounded-lg p-1 w-24 justify-between bg-white shadow-sm mb-2">
                      <button onClick={() => removeFromCart(c.item.id, c.specialInstructions)} className="text-gray-500 hover:bg-gray-100 p-1 rounded">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-sm text-primary">{c.quantity}</span>
                      <button onClick={() => addToCart(c.item, 1, c.specialInstructions)} className="text-primary hover:bg-gray-100 p-1 rounded">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="font-semibold">₹{(c.item.price * c.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-4 border-t">
               <button className="text-primary text-sm font-medium hover:underline flex items-center">
                 <Plus className="w-4 h-4 mr-1" /> Add more items
               </button>
            </div>
          </div>
        </div>

        {/* Bill Details */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4">Bill Details</h3>
            
            <div className="space-y-3 text-sm text-gray-600 border-b pb-4">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span>₹{getSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>₹{deliveryCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between font-bold text-lg py-4">
              <span>To Pay</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors mt-4"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
