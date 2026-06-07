/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Search, Star, MapPin } from 'lucide-react';
import api from '../api/axios';

export default function Restaurants() {
  const location = useLocation();
  const initialQuery = new URLSearchParams(location.search).get('q') || '';

  const [restaurants, setRestaurants] = useState([]);
  const [foodResults, setFoodResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const res = await api.get('/public/restaurants');
      setRestaurants(res.data);
      setFoodResults([]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const performSearch = async (q) => {
    setLoading(true);
    try {
      const res = await api.get(`/public/food/search?query=${encodeURIComponent(q)}`);
      setFoodResults(res.data);
      setRestaurants([]); // Hide regular restaurant list when searching food
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('q');
    if (q) {
      performSearch(q);
      if (searchQuery !== q) {
        setSearchQuery(q);
      }
    } else {
      fetchRestaurants();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    } else {
      fetchRestaurants();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Explore Restaurants</h1>
          <p className="text-gray-500 mt-2">Find the best food in your area</p>
        </div>
        
        <form onSubmit={handleSearch} className="mt-4 md:mt-0 w-full md:w-96 relative">
          <input 
            type="text" 
            placeholder="Search restaurants or food..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
          <button type="submit" className="absolute right-2 top-2 bg-primary text-white p-1.5 rounded-full hover:bg-primary-dark">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="animate-pulse bg-gray-100 rounded-3xl h-80"></div>
          ))}
        </div>
      ) : (
        <>
          {foodResults.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Food Search Results for "{searchQuery}"</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {foodResults.map((item) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={item.id} 
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                  >
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-primary font-bold mt-1">₹{item.price}</p>
                      <p className="text-xs text-gray-500 mt-2 bg-gray-100 inline-block px-2 py-1 rounded">{item.category}</p>
                    </div>
                    {/* Add quick add button or link to restaurant */}
                    <div className="text-right">
                       <Link to={`/restaurants/${item.restaurantId}`} className="text-sm text-primary hover:underline">Go to Restaurant</Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {restaurants.length > 0 && (
            <div>
               <h2 className="text-2xl font-bold mb-6">All Open Restaurants</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {restaurants.map((rest, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    key={rest.id} 
                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 block group"
                  >
                    <Link to={`/restaurants/${rest.id}`}>
                      <div className="h-48 relative overflow-hidden">
                        <img 
                          src={`https://loremflickr.com/800/600/restaurant,${encodeURIComponent(rest.name.split(' ')[0])}/all?lock=${rest.id}`} 
                          alt={rest.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 text-white w-full pr-8">
                           <h3 className="text-xl font-bold truncate">{rest.name}</h3>
                           <div className="flex items-center text-sm text-gray-200 mt-1">
                             <MapPin className="w-4 h-4 mr-1 shrink-0" /> <span className="truncate">{rest.address}</span>
                           </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-2 py-1 rounded-lg text-sm font-bold shadow-lg flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" /> {rest.rating}
                        </div>
                      </div>
                      <div className="p-5 flex justify-between items-center bg-white border-t border-gray-100">
                        <span className="text-sm font-medium text-gray-600">{rest.totalOrders}+ orders placed</span>
                        <span className="bg-green-50 border border-green-100 text-green-700 text-xs px-3 py-1.5 rounded-full font-bold shadow-sm">Open Now</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          
          {restaurants.length === 0 && foodResults.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-xl text-gray-500">No results found.</h3>
            </div>
          )}
        </>
      )}
    </div>
  );
}
