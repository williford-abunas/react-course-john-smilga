import { useSelector } from "react-redux";
import { Link } from "react-router";
import { CartItemsList, CartTotals, SectionTitle } from "../components";

const Cart = () => {
  // Use guest checkout navigation until authentication is connected.
  const user = null;
  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);

  if (numItemsInCart === 0) {
    return <SectionTitle text="Your cart is empty" />;
  }

  return (
    <>
      <SectionTitle text="Shopping Cart" />
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CartItemsList />
        </div>
        <div className="lg:col-span-4 lg:pl-4">
          <CartTotals />
          <Link
            to={user ? "/checkout" : "/login"}
            className="btn btn-primary btn-block mt-8"
          >
            {user ? "Proceed to checkout" : "Log in to checkout"}
          </Link>
        </div>
      </div>
    </>
  );
};

export default Cart;
