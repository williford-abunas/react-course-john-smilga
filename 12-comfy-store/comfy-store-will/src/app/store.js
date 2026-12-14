import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import cartReducer, {
  addItem,
  clearCart,
  editItem,
  removeItem,
} from "../features/cart/cartSlice.js";

const cartListener = createListenerMiddleware();

cartListener.startListening({
  matcher: isAnyOf(addItem, clearCart, editItem, removeItem),
  effect: (action, { getState, getOriginalState }) => {
    const { cartState } = getState();
    if (cartState === getOriginalState().cartState && !clearCart.match(action)) return;

    try {
      localStorage.setItem("cart", JSON.stringify(cartState));
    } catch {
      toast.warning("The cart changed, but could not be saved on this device.");
      return;
    }

    if (addItem.match(action)) toast.success("Item added to cart");
    if (editItem.match(action)) toast.success("Cart updated");
    if (removeItem.match(action)) toast.error("Item removed from cart");
  },
});

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(cartListener.middleware),
  reducer: {
    cartState: cartReducer,
  },
});
