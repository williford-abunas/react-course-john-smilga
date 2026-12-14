import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLoaderData } from "react-router";
import AmountOptions from "../components/AmountOptions.jsx";
import { addItem } from "../features/cart/cartSlice.js";
import { customFetch, formatPrice } from "../utils/index.js";

export const singleProductLoader = async ({ params }) => {
  const response = await customFetch(`/products/${params.id}`);
  return { product: response.data.data };
};

const SingleProduct = () => {
  const dispatch = useDispatch();
  const { product } = useLoaderData();
  const { image, title, company, price, description, colors } = product.attributes;
  const [productColor, setProductColor] = useState(colors[0]);
  const [amount, setAmount] = useState(1);

  const handleAddToBag = () => {
    const cartProduct = {
      cartID: `${product.id}${productColor}`,
      productID: product.id,
      image,
      title,
      price,
      amount,
      productColor,
      company,
    };

    dispatch(addItem({ product: cartProduct }));
  };

  return (
    <section>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
        </ul>
      </nav>

      <div className="mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16">
        <img
          src={image}
          alt={title}
          className="h-96 w-full rounded-lg object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold capitalize">{title}</h1>
          <p className="mt-2 text-xl font-semibold text-base-content/80">{company}</p>
          <p className="mt-3 text-xl">{formatPrice(price)}</p>
          <p className="mt-6 leading-8">{description}</p>

          <fieldset className="mt-6">
            <legend className="font-medium tracking-wider">Colors</legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Color ${color}`}
                  aria-pressed={color === productColor}
                  className="size-8 cursor-pointer rounded-full border border-base-content/30 aria-pressed:ring-2 aria-pressed:ring-base-content aria-pressed:ring-offset-2 aria-pressed:ring-offset-base-100"
                  style={{ backgroundColor: color }}
                  onClick={() => setProductColor(color)}
                />
              ))}
            </div>
          </fieldset>

          <label className="mt-6 block font-medium tracking-wider" htmlFor="amount">
            Amount
          </label>
          <select
            id="amount"
            className="select mt-2 block h-12 w-full max-w-xs border-base-content/70 py-[11px] text-left text-base font-bold leading-6 text-base-content focus:outline-base-content"
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
          >
            <AmountOptions max={10} />
          </select>

          <button
            type="button"
            className="btn mt-10 border-emerald-700 bg-emerald-700 font-bold text-white hover:border-emerald-800 hover:bg-emerald-800"
            onClick={handleAddToBag}
          >
            Add to bag
          </button>
        </div>
      </div>
    </section>
  );
};

export default SingleProduct;
