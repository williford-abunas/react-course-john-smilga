import { Link, useLoaderData } from "react-router";
import { formatPrice } from "../utils/index.js";

const ProductsGrid = () => {
  const { products } = useLoaderData();

  return (
    <div className="grid grid-cols-1 gap-4 pt-12 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const { title, price, image } = product.attributes;

        return (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="card w-full shadow-xl transition-shadow duration-300 hover:shadow-2xl"
          >
            <figure className="px-4 pt-4">
              <img
                src={image}
                alt={title}
                className="h-64 w-full rounded-xl object-cover md:h-48"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title tracking-wider capitalize">{title}</h3>
              <span className="text-base-content">{formatPrice(price)}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductsGrid;
