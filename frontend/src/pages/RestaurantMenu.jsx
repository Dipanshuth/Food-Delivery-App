import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Plus, Minus, Info, MapPin } from 'lucide-react';
import api from '../api/axios';
import useStore from '../store/useStore';

export default function RestaurantMenu() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, removeFromCart } = useStore();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const [restRes, menuRes] = await Promise.all([
          api.get(`/public/restaurants/${id}`),
          api.get(`/public/restaurants/${id}/menu`)
        ]);
        setRestaurant(restRes.data);
        setMenu(menuRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [id]);

  const getCartQuantity = (itemId) => {
    return cart.filter(c => c.item.id === itemId).reduce((acc, curr) => acc + curr.quantity, 0);
  };

  if (loading) return <div className="p-20 text-center">Loading menu...</div>;
  if (!restaurant) return <div className="p-20 text-center">Restaurant not found.</div>;

  // Group by category
  const categories = [...new Set(menu.map(item => item.category))];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Restaurant Header */}
      <div className="bg-white border-b">
        {/* Banner Image */}
        <div className="h-72 w-full relative">
          <img 
            src={`https://loremflickr.com/1200/400/restaurant,${encodeURIComponent(restaurant.name.split(' ')[0])}/all?lock=${restaurant.id}`} 
            alt="Restaurant cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full">
            <div className="max-w-4xl mx-auto px-4 pb-8 pt-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="text-white">
                  <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">{restaurant.name}</h1>
                  <p className="text-gray-100 mt-2 font-medium flex items-center text-lg drop-shadow"><MapPin className="w-5 h-5 mr-1.5"/> {restaurant.address}</p>
                  <div className="flex items-center space-x-4 mt-4 text-sm">
                    <span className="flex items-center text-white font-bold bg-green-600 px-3 py-1.5 rounded-full shadow-md"><Star className="w-4 h-4 mr-1 fill-current" /> {restaurant.rating}</span>
                    <span className="text-white font-medium bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">{restaurant.totalOrders}+ ratings</span>
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-full font-bold text-base shadow-lg backdrop-blur-md border border-white/20 ${restaurant.open ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
                  {restaurant.open ? 'Open Now' : 'Closed'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-4xl mx-auto px-4 mt-8">
        {categories.map(category => {
          const items = menu.filter(m => m.category === category);
          return (
            <div key={category} className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 capitalize border-b pb-2">{category.replace('_', ' ')}</h2>
              <div className="space-y-6">
                {items.map(item => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={item.id} 
                    className={`bg-white p-6 rounded-2xl shadow-sm border ${!item.available ? 'opacity-60' : 'border-gray-100'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1 pr-4">
                        <div className="flex items-center space-x-2">
                           <h3 className="font-bold text-lg">{item.name}</h3>
                           {/* Veg/NonVeg Indicator */}
                           <span className={`w-4 h-4 border flex items-center justify-center rounded-sm ${item.category === 'VEG' || item.category === 'VEGAN' ? 'border-green-600' : (item.category === 'NON_VEG' ? 'border-red-600' : 'border-yellow-600')}`}>
                             <span className={`w-2 h-2 rounded-full ${item.category === 'VEG' || item.category === 'VEGAN' ? 'bg-green-600' : (item.category === 'NON_VEG' ? 'bg-red-600' : 'bg-yellow-600')}`}></span>
                           </span>
                        </div>
                        <p className="font-semibold mt-1">₹{item.price}</p>
                        
                        <div className="flex items-center text-xs text-gray-500 mt-3 space-x-4">
                          <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {item.preparationTime} mins</span>
                          {item.containsDairy !== null && <span className="flex items-center"><Info className="w-3 h-3 mr-1"/> {item.containsDairy ? 'Contains Dairy' : 'Dairy Free'}</span>}
                          {item.meatType && <span className="flex items-center bg-gray-100 px-2 rounded">Meat: {item.meatType}</span>}
                          {item.spiceLevel && <span className="flex items-center bg-gray-100 px-2 rounded">Spice: {item.spiceLevel}</span>}
                          {item.glutenFree && <span className="flex items-center bg-green-50 text-green-700 px-2 rounded">Gluten Free</span>}
                        </div>
                      </div>
                      
                      <div className="w-32 flex flex-col items-end">
                        <div className="h-28 w-full bg-gray-100 rounded-xl overflow-hidden relative mb-3 shadow-sm group">
                           <img src={`https://loremflickr.com/400/400/food,${encodeURIComponent(item.name.split(' ')[0])}/all?lock=${item.id}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        
                        {item.available ? (
                          getCartQuantity(item.id) > 0 ? (
                            <div className="flex items-center justify-between w-24 bg-white border border-primary text-primary rounded-lg px-2 py-1 shadow-sm font-bold">
                              <button onClick={() => removeFromCart(item.id)} className="p-1 hover:bg-gray-100 rounded"><Minus className="w-4 h-4"/></button>
                              <span>{getCartQuantity(item.id)}</span>
                              <button onClick={() => addToCart(item, 1)} className="p-1 hover:bg-gray-100 rounded"><Plus className="w-4 h-4"/></button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => addToCart(item, 1)}
                              className="w-24 bg-white border border-gray-300 text-green-700 font-bold py-2 rounded-lg hover:shadow transition-shadow uppercase text-sm"
                            >
                              ADD
                            </button>
                          )
                        ) : (
                           <span className="text-sm text-red-500 font-medium bg-red-50 px-2 py-1 rounded">Unavailable</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
