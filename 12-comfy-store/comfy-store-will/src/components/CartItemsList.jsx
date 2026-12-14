import { useSelector } from "react-redux";
import CartItem from "./CartItem.jsx";

const CartItemsList = () => {
  const items = useSelector((state) => state.cartState.cartItems);

  return (
    <ul className="divide-y divide-base-300">
      {items.map((item) => (
        <CartItem key={item.cartID} item={item} />
      ))}
    </ul>
  );
};

export default CartItemsList;
