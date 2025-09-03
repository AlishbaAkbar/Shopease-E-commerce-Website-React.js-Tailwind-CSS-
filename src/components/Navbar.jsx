import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CartContext } from '../App';
import { motion } from 'framer-motion';

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
<nav className="bg-white sticky top-0 z-50 border-b-1 border-indigo-200 shadow-md shadow-indigo-600/50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800">
          ShopEase
        </Link>

        <div className="hidden md:flex space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700 hover:text-indigo-600'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700 hover:text-indigo-600'
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? 'text-indigo-600 font-semibold flex items-center' : 'text-gray-700 hover:text-indigo-600 flex items-center'
            }
          >
            Cart
            {cartItems.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-1 bg-red-500 text-white rounded-full px-2 text-xs font-bold"
              >
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </motion.span>
            )}
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 rounded"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-white shadow-md"
        >
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-100"
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-100"
          >
            Products
          </NavLink>
          <NavLink
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-100 flex items-center"
          >
            Cart
            {cartItems.length > 0 && (
              <span className="ml-2 bg-red-500 text-white rounded-full px-2 text-xs font-bold">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </NavLink>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;