import { configureStore } from '@reduxjs/toolkit';
import productSlice from './productSlice';
import userSlice from './userSlice';
import cartSlice from './cartSlice';

export const store = configureStore({
  reducer: {
    products: productSlice,
    user: userSlice,
    cart: cartSlice,
  },
});

export default store;
