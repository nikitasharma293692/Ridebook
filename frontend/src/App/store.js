import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../App/authSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});