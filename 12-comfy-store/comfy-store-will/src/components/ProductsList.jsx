import { Link, useLoaderData } from "react-router";
import { formatPrice } from "../utils/index.js";

const ProductsList = () => {
  const { products } = useLoaderData();

  return (
    <div className="mt-6 grid grid-cols-1 gap-y-2 max-sm:-mx-6 sm:mt-12 sm:gap-y-8">
      {products.map((product) => {
        const { title, price, image, company } = product.attributes;

        return (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="group flex items-center gap-2 rounded-lg bg-base-100 p-2 shadow-sm transition-shadow duration-300 hover:shadow-2xl sm:items-start sm:gap-8 sm:p-8 sm:shadow-xl lg:gap-16"
          >
            <img
              src={image}
              alt={title}
              className="size-12 shrink-0 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105 sm:size-32"
            />
            <div className="min-w-0">
              <h3 className="text-sm font-medium capitalize max-sm:truncate sm:text-lg">{title}</h3>
              <p className="text-xs text-base-content/80 capitalize max-sm:truncate sm:text-base">{company}</p>
            </div>
            <p className="ml-auto shrink-0 text-sm font-medium sm:text-lg">{formatPrice(price)}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductsList;
