import { useSelector } from "react-redux";
import { formatPrice } from "../utils/index.js";

const CartTotals = () => {
  const { cartTotal, shipping, tax, orderTotal } = useSelector(
    (state) => state.cartState,
  );
  const charges = [
    { label: "Subtotal", amount: cartTotal },
    { label: "Shipping", amount: shipping },
    { label: "Tax", amount: tax },
  ];

  return (
    <div className="card bg-base-200">
      <dl className="card-body tabular-nums">
        {charges.map(({ label, amount }) => (
          <div
            key={label}
            className="flex justify-between gap-4 border-b border-base-300 pb-2 text-sm"
          >
            <dt>{label}</dt>
            <dd className="font-medium">{formatPrice(amount)}</dd>
          </div>
        ))}
        <div className="mt-4 flex justify-between gap-4 text-base font-bold">
          <dt>Order Total</dt>
          <dd>{formatPrice(orderTotal)}</dd>
        </div>
      </dl>
    </div>
  );
};

export default CartTotals;
