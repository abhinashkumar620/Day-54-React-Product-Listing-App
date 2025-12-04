// src/slices/CartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const exist = state.find((product) => product.id === item.id);

      if (exist) {
        // if product already in cart, increase quantity
        return state.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + 1 }
            : product
        );
      } else {
        // if not in cart, add with quantity 1
        state.push({ ...item, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
      return state.filter((product) => product.id !== action.payload);
    },

    clearCart: () => {
      return [];
    },

    decreaseQuantity: (state, action) => {
      return state
        .map((product) =>
          product.id === action.payload
            ? { ...product, quantity: product.quantity - 1 }
            : product
        )
        .filter((product) => product.quantity > 0);
    },
  },
});

export const { addToCart, removeFromCart, clearCart, decreaseQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;
