import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <div className="text-center mt-8">Loading...</div>;
  if (error) return <div className="text-center mt-8 text-red-500">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Ecommerce</h1>
          <p className="text-xl mb-8">Discover amazing products at great prices</p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500">
            Shop Now
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="container mx-auto py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/category/electronics" className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">Electronics</h3>
          </Link>
          <Link to="/category/clothing" className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">Clothing</h3>
          </Link>
          <Link to="/category/home-garden" className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">Home & Garden</h3>
          </Link>
          <Link to="/category/sports" className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">Sports</h3>
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>

      {/* Deals Section */}
      <div className="bg-red-100 py-12">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Today's Deals</h2>
          <p className="text-lg mb-8">Up to 50% off on selected items</p>
          <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700">
            View Deals
          </button>
        </div>
      </div>

      {/* More Products */}
      <div className="container mx-auto py-12">
        <h2 className="text-3xl font-bold mb-8">More Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
