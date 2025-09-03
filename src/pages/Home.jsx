import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Products from './Products';

function Home() {
  return (
    <>
    <div className="text-center py-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-indigo-600 mb-6"
      >
        Welcome to ShopEase
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-lg text-gray-700 mb-8 max-w-xl mx-auto"
      >
        Your one-stop shop for all your needs. Explore our wide range of products with amazing deals.
      </motion.p>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-block"
      >
        <Link
          to="/products"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition"
        >
          Shop Now
        </Link>
      </motion.div>
      </div>
      <Products/>
    </>
  );
}

export default Home;