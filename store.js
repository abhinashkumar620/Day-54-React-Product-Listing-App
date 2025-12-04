import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./src/slices/ProductSlice";
import cartReducer from "./src/slices/CartSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
  },
});
