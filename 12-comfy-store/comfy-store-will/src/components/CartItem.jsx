import { useDispatch } from "react-redux";
import { editItem, removeItem } from "../features/cart/cartSlice.js";
import { formatPrice } from "../utils/index.js";
import AmountOptions from "./AmountOptions.jsx";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const { cartID, title, company, productColor, image, price, amount } = item;
  const variant = `${title}, color ${productColor}`;

  const handleAmount = (event) => {
    dispatch(editItem({ cartID, amount: Number(event.target.value) }));
  };

  return (
    <li className="py-5 first:pt-0">
      <article className="grid grid-cols-[auto_1fr] gap-4 sm:grid-cols-[auto_1fr_auto_auto]">
        <img
          src={image}
          alt={title}
          className="size-20 rounded-lg object-cover sm:size-32"
        />
        <div>
          <h3 className="font-medium capitalize">{title}</h3>
          <p className="mt-1 text-sm text-base-content/80">{company}</p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            Color
            <span
              className="size-4 rounded-full border border-base-content/30"
              style={{ backgroundColor: productColor }}
              role="img"
              aria-label={productColor}
            />
          </p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <label htmlFor={`amount-${cartID}`} className="text-sm">Amount</label>
          <select
            id={`amount-${cartID}`}
            name="amount"
            aria-label={`Amount for ${variant}`}
            className="select select-sm w-20"
            value={amount}
            onChange={handleAmount}
          >
            <AmountOptions max={amount + 5} />
          </select>
          <button
            type="button"
            className="link text-sm"
            aria-label={`Remove ${variant}`}
            onClick={() => dispatch(removeItem({ cartID }))}
          >
            Remove
          </button>
        </div>
        <p className="justify-self-end font-medium tabular-nums">
          {formatPrice(price)} each
        </p>
      </article>
    </li>
  );
};

export default CartItem;
