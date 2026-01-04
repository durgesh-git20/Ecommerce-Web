# Ecommerce Website

A full-stack ecommerce website built with React, Node.js, Express, and MongoDB. Features product browsing, shopping cart, user authentication, and a responsive design.

## 🚀 Features

- **Product Catalog**: Browse products by category (Electronics, Sports, Clothing, Home & Garden)
- **Shopping Cart**: Add/remove items, update quantities, persistent cart state
- **Product Details**: Detailed product pages with images and specifications
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **State Management**: Redux Toolkit for global state management
- **Backend API**: RESTful API with Express.js and MongoDB
- **Authentication**: JWT-based user authentication (backend ready)
- **Image Handling**: Product images served from external URLs (Unsplash)

## 🛠️ Tech Stack

### Frontend

- **React** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling framework

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
ama/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── productController.js  # Product operations
│   │   ├── orderController.js    # Order management
│   │   └── userController.js     # User operations
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT authentication
│   │   ├── adminMiddleware.js    # Admin authorization
│   │   └── errorMiddleware.js    # Error handling
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Product.js           # Product schema
│   │   └── Order.js             # Order schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── productRoutes.js     # Product endpoints
│   │   ├── orderRoutes.js       # Order endpoints
│   │   └── userRoutes.js        # User endpoints
│   ├── utils/
│   │   ├── generateToken.js     # JWT token generation
│   │   └── uploadImage.js       # Image upload utility
│   ├── .env                     # Environment variables
│   ├── package.json
│   ├── server.js                # Main server file
│   └── seeder.js                # Database seeding script
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js        # Navigation header
│   │   │   ├── Footer.js        # Site footer
│   │   │   └── ProductCard.js   # Product display card
│   │   ├── pages/
│   │   │   ├── HomeScreen.js    # Product listing
│   │   │   ├── ProductScreen.js # Product details
│   │   │   ├── CartScreen.js    # Shopping cart
│   │   │   ├── LoginScreen.js   # User login
│   │   │   └── CategoryScreen.js # Category products
│   │   ├── redux/
│   │   │   ├── store.js         # Redux store
│   │   │   ├── productSlice.js  # Product state
│   │   │   ├── userSlice.js     # User state
│   │   │   └── cartSlice.js     # Cart state
│   │   ├── services/
│   │   │   └── api.js           # API configuration
│   │   ├── App.js               # Main app component
│   │   └── index.js             # App entry point
│   ├── .env                     # Frontend environment
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ama
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   ```

   Create/update `.env` file in backend directory:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_here
   PORT=5001
   ```

3. **Frontend Setup**

   ```bash
   cd ../frontend
   npm install
   ```

   The frontend `.env` file should already contain:

   ```env
   REACT_APP_API_URL=http://localhost:5001
   ```

### Database Setup

1. **Seed the database** (run this after starting the backend server):

   ```bash
   cd backend
   node seeder.js
   ```

   This will populate your database with sample products across different categories.

## 🏃‍♂️ Running the Application

### Development Mode

1. **Start Backend Server**

   ```bash
   cd backend
   npm start
   ```

   Server will run on `http://localhost:5001`

2. **Start Frontend**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

### Production Build

1. **Build Frontend**

   ```bash
   cd frontend
   npm run build
   ```

2. **Start Backend in Production**
   ```bash
   cd backend
   npm start
   ```

## 📡 API Endpoints

### Products

- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get product categories

### Cart (Frontend State)

- Cart state is managed in Redux store
- No backend cart persistence (can be added later)

### Authentication (Backend Ready)

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

## 🎨 Features in Detail

### Product Browsing

- View products in grid layout
- Filter by category
- Search functionality (can be added)
- Product ratings and reviews count

### Shopping Cart

- Add products to cart
- Update item quantities
- Remove items from cart
- Persistent cart state (survives page refresh)
- Cart subtotal calculation

### Responsive Design

- Mobile-first approach
- Tailwind CSS utility classes
- Adaptive layouts for different screen sizes

## 🔧 Configuration

### Environment Variables

**Backend (.env)**

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_super_secret_jwt_key
PORT=5001
```

**Frontend (.env)**

```env
REACT_APP_API_URL=http://localhost:5001
```

### Database

The application uses MongoDB with three main collections:

- **Products**: Store product information, images, pricing
- **Users**: User accounts and authentication
- **Orders**: Order history and details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] User authentication UI implementation
- [ ] Checkout process and payment integration
- [ ] Order history and tracking
- [ ] Product search functionality
- [ ] Admin panel for product management
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Inventory management
- [ ] Email notifications

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- **Your Name** - _Initial work_

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons and UI inspiration from various design resources
- Built with modern web technologies
