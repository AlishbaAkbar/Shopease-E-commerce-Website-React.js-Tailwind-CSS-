import React, { useContext } from 'react';
import { CartContext } from '../App';
import CartItem from '../components/CartItem';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

function Cart() {
  const { cartItems } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-gray-700">
          Your cart is empty.{' '}
          <Link to="/products" className="text-indigo-600 hover:underline">
            Shop now
          </Link>
          .
        </p>
      ) : (
        <>
          <AnimatePresence>
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </AnimatePresence>
          <div className="text-right mt-6">
            <p className="text-xl font-semibold">
              Total: <span className="text-indigo-600">${totalPrice.toFixed(2)}</span>
            </p>
            <button
              className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
              onClick={() => alert('Checkout functionality coming soon!')}
              aria-label="Proceed to checkout"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;