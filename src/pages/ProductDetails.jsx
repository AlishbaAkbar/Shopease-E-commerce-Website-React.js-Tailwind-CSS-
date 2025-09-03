import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../App';
import { motion } from 'framer-motion';

const sampleProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=600&q=80',
    description: 'High quality wireless headphones with noise cancellation and long battery life.',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80',
    description: 'Smart watch with fitness tracking, heart rate monitor, and customizable watch faces.',
  },
  {
    id: 3,
    name: 'DSLR Camera',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    description: 'Professional DSLR camera with 24MP sensor and 4K video recording.',
  },
  {
    id: 4,
    name: 'Gaming Console',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1606813909353-0a3a7a1a3a3a?auto=format&fit=crop&w=600&q=80',
    description: 'Next-gen gaming console with immersive graphics and fast loading times.',
  },
  {
    id: 5,
    name: 'Bluetooth Speaker',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    description: 'Portable Bluetooth speaker with rich sound and waterproof design.',
  },
  {
    id: 6,
    name: 'Laptop',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    description: 'Powerful laptop with 16GB RAM, 512GB SSD, and high-resolution display.',
  },
];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Simulate fetching product by id
    const prod = sampleProducts.find(p => p.id === parseInt(id));
    if (prod) {
      setProduct(prod);
    } else {
      // If product not found, redirect to products page
      navigate('/products');
    }
  }, [id, navigate]);

  if (!product) {
    return <p>Loading product details...</p>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-6"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full md:w-1/2 h-64 object-cover rounded-lg"
        loading="lazy"
      />
      <div className="flex flex-col justify-between md:w-1/2">
        <div>
          <h1 className="text-3xl font-bold text-indigo-600 mb-4">{product.name}</h1>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <p className="text-2xl font-extrabold text-indigo-700 mb-6">${product.price.toFixed(2)}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
          aria-label={`Add ${product.name} to cart`}
        >
          Add to Cart
        </button>
        <Link
          to="/products"
          className="mt-4 inline-block text-indigo-600 hover:underline"
        >
          &larr; Back to Products
        </Link>
      </div>
    </motion.div>
  );
}

export default ProductDetails;