import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const sampleProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'DSLR Camera',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  },
  {
  id: 4,
  name: 'Gaming Console',
  price: 299.99,
  image: '/game.jpg',
},
  {
    id: 5,
    name: 'Bluetooth Speaker',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 6,
    name: 'Laptop',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
  },
];

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setProducts(sampleProducts);
    }, 500);
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">Products</h2>
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </motion.div>
    </div>
  );
}

export default Products;