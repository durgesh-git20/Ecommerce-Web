const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/db');
require('dotenv').config();

const products = [
  {
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with advanced camera system and A17 Pro chip',
    price: 999,
    category: 'Electronics',
    brand: 'Apple',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
    countInStock: 50,
    rating: 4.8,
    numReviews: 1250,
    reviews: []
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android smartphone with S Pen and 200MP camera',
    price: 1199,
    category: 'Electronics',
    brand: 'Samsung',
    images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400'],
    countInStock: 30,
    rating: 4.7,
    numReviews: 890,
    reviews: []
  },
  {
    name: 'MacBook Pro 16"',
    description: 'Powerful laptop for professionals with M3 chip',
    price: 2499,
    category: 'Electronics',
    brand: 'Apple',
    images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400'],
    countInStock: 15,
    rating: 4.9,
    numReviews: 567,
    reviews: []
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling wireless headphones',
    price: 349,
    category: 'Electronics',
    brand: 'Sony',
    images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'],
    countInStock: 75,
    rating: 4.6,
    numReviews: 2100,
    reviews: []
  },
  {
    name: 'Nike Air Max 270',
    description: 'Comfortable running shoes with Air Max technology',
    price: 150,
    category: 'Sports',
    brand: 'Nike',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'],
    countInStock: 100,
    rating: 4.4,
    numReviews: 340,
    reviews: []
  },
  {
    name: 'Adidas Ultraboost 23',
    description: 'High-performance running shoes with Boost technology',
    price: 180,
    category: 'Sports',
    brand: 'Adidas',
    images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'],
    countInStock: 80,
    rating: 4.5,
    numReviews: 290,
    reviews: []
  },
  {
    name: 'Levi\'s 501 Original Jeans',
    description: 'Classic straight fit jeans, the original since 1873',
    price: 89,
    category: 'Clothing',
    brand: 'Levi\'s',
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
    countInStock: 200,
    rating: 4.3,
    numReviews: 450,
    reviews: []
  },
  {
    name: 'H&M Cotton T-Shirt',
    description: 'Soft cotton t-shirt, perfect for everyday wear',
    price: 19,
    category: 'Clothing',
    brand: 'H&M',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
    countInStock: 500,
    rating: 4.1,
    numReviews: 120,
    reviews: []
  },
  {
    name: 'IKEA Billy Bookcase',
    description: 'Classic bookcase with adjustable shelves',
    price: 79,
    category: 'Home & Garden',
    brand: 'IKEA',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'],
    countInStock: 60,
    rating: 4.2,
    numReviews: 180,
    reviews: []
  },
  {
    name: 'Philips Air Fryer',
    description: 'Healthy cooking with little to no oil',
    price: 129,
    category: 'Home & Garden',
    brand: 'Philips',
    images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'],
    countInStock: 40,
    rating: 4.4,
    numReviews: 320,
    reviews: []
  },
  {
    name: 'Dell XPS 13 Laptop',
    description: 'Ultra-portable laptop with stunning display',
    price: 1299,
    category: 'Electronics',
    brand: 'Dell',
    images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'],
    countInStock: 25,
    rating: 4.5,
    numReviews: 678,
    reviews: []
  },
  {
    name: 'Canon EOS R5 Camera',
    description: 'Professional mirrorless camera for photography enthusiasts',
    price: 3899,
    category: 'Electronics',
    brand: 'Canon',
    images: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400'],
    countInStock: 10,
    rating: 4.8,
    numReviews: 234,
    reviews: []
  }
];

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}