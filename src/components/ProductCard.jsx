import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.12)' }}
      className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
    >
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/products/${product.id}`} className="text-lg font-semibold text-gray-800 hover:text-indigo-600">
          {product.name}
        </Link>
        <p className="text-indigo-600 font-bold mt-auto">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}

export default ProductCard;