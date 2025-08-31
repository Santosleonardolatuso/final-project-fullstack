import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import productsReducer from './slices/productsSlice'

export default configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer
  }
})
