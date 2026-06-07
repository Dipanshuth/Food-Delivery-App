import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import api from '../api/axios';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/public/restaurants').then(res => {
      setFeatured(res.data.slice(0, 3));
    });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    { name: 'Burgers & Fries', icon: '🍔', items: '2.4k+' },
    { name: 'Pizza Paradise', icon: '🍕', items: '234+' },
    { name: 'Sandwiches', icon: '🥪', items: '90+' },
    { name: 'Fried & Crispy', icon: '🍟', items: '870+' },
    { name: 'Healthy Meals', icon: '🥗', items: '124+' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-primary text-white relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
            >
              Satisfy Your <br /> Hunger the <br /> <span className="text-secondary">Delicious</span> Way
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-green-100 text-lg max-w-md"
            >
              Delicious meals made with fresh ingredients and bold flavors prepared daily and delivered straight to your door.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex space-x-4"
            >
              <Link to="/restaurants" className="bg-secondary text-white hover:bg-yellow-600 px-8 py-3 rounded-full font-semibold transition-transform transform hover:scale-105">
                Order Now
              </Link>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 mt-12 md:mt-0 relative"
          >
            {/* Using a placeholder since we don't have the exact image */}
            <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80" alt="Delivery Rider" className="rounded-full shadow-2xl w-[400px] h-[400px] object-cover mx-auto border-8 border-primary-light" />
          </motion.div>
        </div>
      </section>

      {/* Search Section overlay */}
      <div className="max-w-4xl mx-auto px-4 w-full -mt-12 relative z-20">
        <div className="bg-white rounded-full shadow-xl p-2 flex items-center">
          <form onSubmit={handleSearch} className="flex-1 flex items-center">
            <Search className="w-6 h-6 text-gray-400 ml-4" />
            <input 
              type="text" 
              placeholder="Search for restaurants or dishes (e.g. dalmakhani)" 
              className="w-full px-4 py-3 text-gray-700 bg-transparent border-none focus:ring-0 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="bg-primary text-white rounded-full px-8 py-3 font-semibold hover:bg-primary-dark transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-4xl font-bold text-gray-900">Explore Our <span className="text-primary">Categories</span></h2>
          <Link to="/restaurants" className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="font-semibold text-gray-800">{cat.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{cat.items} items</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-4xl font-bold text-gray-900">Featured <span className="text-primary">Restaurants</span></h2>
            <Link to="/restaurants" className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
              See All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((rest, idx) => (
              <motion.div 
                key={rest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gray-200 relative">
                  <img src={`https://loremflickr.com/800/600/restaurant,${encodeURIComponent(rest.name.split(' ')[0])}/all?lock=${rest.id}`} alt={rest.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-lg text-sm font-bold shadow flex items-center">
                    <span className="text-secondary mr-1">★</span> {rest.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{rest.name}</h3>
                  <p className="text-gray-500 text-sm mt-2 line-clamp-1">{rest.address}</p>
                  <div className="mt-6 flex justify-between items-center">
                    <span className={`text-sm font-medium ${rest.open ? 'text-green-600' : 'text-red-500'}`}>
                      {rest.open ? 'Currently Open' : 'Closed'}
                    </span>
                    <Link to={`/restaurants/${rest.id}`} className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
