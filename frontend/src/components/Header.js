import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const { user } = useSelector((state) => state.user);
  const { cartItems } = useSelector((state) => state.cart);
  const [searchTerm, setSearchTerm] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    // Implement search functionality later
    console.log('Search:', searchTerm);
  };

  return (
    <header className="bg-gray-900 text-white">
      {/* Top bar */}
      <div className="bg-gray-800 py-1">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📍 Deliver to India</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Hello, {user ? user.name : 'Sign in'}</span>
            <Link to="/account" className="hover:underline">Account & Lists</Link>
            <Link to="/orders" className="hover:underline">Returns & Orders</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-gray-900 py-4">
        <div className="container mx-auto flex items-center space-x-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-white">
            Ecommerce
          </Link>

          {/* Search bar */}
          <form onSubmit={submitHandler} className="flex-1 max-w-2xl">
            <div className="flex">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 text-black"
              />
              <button
                type="submit"
                className="bg-yellow-400 px-4 py-2 hover:bg-yellow-500"
              >
                🔍
              </button>
            </div>
          </form>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <div className="flex flex-col">
              <span className="text-xs">Hello, {user ? user.name : 'Sign in'}</span>
              <span className="font-bold">Account & Lists</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs">Returns</span>
              <span className="font-bold">& Orders</span>
            </div>
            <Link to="/cart" className="flex items-center space-x-2 relative">
              <span className="text-2xl">🛒</span>
              <span className="font-bold">Cart</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.reduce((qty, item) => qty + item.qty, 0)}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="bg-gray-700 py-2">
        <div className="container mx-auto">
          <nav className="flex space-x-6 text-sm">
            <Link to="/" className="hover:underline">All</Link>
            <Link to="/deals" className="hover:underline">Today's Deals</Link>
            <Link to="/customer-service" className="hover:underline">Customer Service</Link>
            <Link to="/registry" className="hover:underline">Registry</Link>
            <Link to="/gift-cards" className="hover:underline">Gift Cards</Link>
            <Link to="/sell" className="hover:underline">Sell</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
