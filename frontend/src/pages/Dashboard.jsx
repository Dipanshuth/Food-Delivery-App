import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Award, Package, Clock } from 'lucide-react';
import useStore from '../store/useStore';
import api from '../api/axios';

export default function Dashboard() {
  const { user } = useStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center border border-gray-100">
            <div className="bg-blue-100 p-4 rounded-full mr-4">
              <Wallet className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Wallet Balance</p>
              <h2 className="text-2xl font-bold">₹{user.walletBalance || '0.00'}</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center border border-gray-100">
            <div className="bg-yellow-100 p-4 rounded-full mr-4">
              <Award className="w-8 h-8 text-yellow-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Loyalty Points</p>
              <h2 className="text-2xl font-bold">{user.loyaltyPoints || 0} pts</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center border border-gray-100">
            <div className="bg-green-100 p-4 rounded-full mr-4">
              <Package className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Orders</p>
              <h2 className="text-2xl font-bold">{orders.length}</h2>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold mb-6 border-b pb-4">Order History</h2>
          
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="text-gray-500">You haven't placed any orders yet.</p>
          ) : (
            <div className="space-y-6">
              {orders.map(order => (
                <div key={order.id} className="border rounded-xl p-4 flex flex-col md:flex-row justify-between md:items-center">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-lg">Order #{order.id.substring(0, 8)}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase
                        ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' : 
                          order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1 flex items-center">
                      <Clock className="w-4 h-4 mr-1" /> {new Date(order.orderTime).toLocaleString()}
                    </p>
                    <div className="mt-2 text-sm text-gray-700">
                      {order.items?.map(i => `${i.quantity}x ${i.item?.name}`).join(', ')}
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 text-right">
                    <p className="font-bold text-lg">₹{order.total.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">Paid via {order.paymentMethod}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
