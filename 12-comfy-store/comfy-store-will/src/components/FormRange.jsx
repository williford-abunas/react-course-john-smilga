import { useState } from "react";
import { formatPrice } from "../utils/index.js";

const maxPrice = 100000;
const step = 1000;

const FormRange = ({ label, name, price, size = "" }) => {
  const [selectedPrice, setSelectedPrice] = useState(Number(price ?? maxPrice));
  const displayPrice = formatPrice(selectedPrice);

  return (
    <div className="form-control">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2">
        <label htmlFor={name} className="label capitalize">{label}</label>
        <span className="font-medium tabular-nums">{displayPrice}</span>
      </div>
      <input
        id={name}
        name={name}
        type="range"
        min={0}
        max={maxPrice}
        step={step}
        value={selectedPrice}
        aria-valuetext={displayPrice}
        onChange={(event) => setSelectedPrice(event.target.valueAsNumber)}
        className={`range range-primary ${size}`.trim()}
      />
      <div className="mt-2 flex justify-between px-2 text-xs font-bold">
        <span>{formatPrice(0)}</span>
        <span>Max {formatPrice(maxPrice)}</span>
      </div>
    </div>
  );
};

export default FormRange;
