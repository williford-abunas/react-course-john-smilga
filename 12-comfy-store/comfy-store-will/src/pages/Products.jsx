import { Filters, ProductsContainer, PaginationContainer } from "../components";
import { customFetch } from "../utils/index.js";

const url = "/products";

export const productsLoader = async () => {
  const response = await customFetch(url);
  const products = response.data.data;
  const meta = response.data.meta;
  return { products, meta };
};

const Products = () => {
  return (
    <div className="max-sm:-mt-12">
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </div>
  );
};

export default Products;
