import { createSlice } from "@reduxjs/toolkit";

// Monetary values are stored in cents.
const defaultState = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: 500,
  tax: 0,
  orderTotal: 0,
};

const calculateTotals = (state) => {
  state.numItemsInCart = 0;
  state.cartTotal = 0;
  for (const item of state.cartItems) {
    state.numItemsInCart += item.amount;
    state.cartTotal += Number(item.price) * item.amount;
  }
  state.tax = Math.round(state.cartTotal / 10);
  state.orderTotal = state.cartItems.length
    ? state.cartTotal + state.shipping + state.tax
    : 0;
};

const isValidCartItem = (item) =>
  typeof item?.cartID === "string" &&
  item.cartID.length > 0 &&
  Number.isSafeInteger(item.amount) &&
  item.amount > 0 &&
  (typeof item.price === "number" || typeof item.price === "string") &&
  /^\d+$/.test(item.price) &&
  Number.isSafeInteger(Number(item.price) * item.amount);

const getCartFromLocalStorage = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    const items = savedCart?.cartItems;
    if (!Array.isArray(items)) return defaultState;

    const cart = { ...defaultState, cartItems: items.filter(isValidCartItem) };
    calculateTotals(cart);
    return cart;
  } catch {
    return defaultState;
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: getCartFromLocalStorage,
  reducers: {
    addItem: (state, action) => {
      const { product } = action.payload;
      const item = state.cartItems.find((item) => item.cartID === product.cartID);

      if (item) {
        item.amount += product.amount;
      } else {
        state.cartItems.push(product);
      }

      calculateTotals(state);
    },
    clearCart: () => defaultState,
    removeItem: (state, action) => {
      const { cartID } = action.payload;
      const index = state.cartItems.findIndex((item) => item.cartID === cartID);
      if (index === -1) return;

      state.cartItems.splice(index, 1);
      calculateTotals(state);
    },
    editItem: (state, action) => {
      const { cartID, amount } = action.payload;
      const item = state.cartItems.find((item) => item.cartID === cartID);
      if (!item || item.amount === amount || !isValidCartItem({ ...item, amount })) return;

      item.amount = amount;
      calculateTotals(state);
    },
  },
});

export const { addItem, removeItem, editItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
