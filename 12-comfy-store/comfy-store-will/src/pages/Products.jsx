import { replace } from "react-router";
import { Filters, ProductsContainer, PaginationContainer } from "../components";
import { customFetch } from "../utils/index.js";

const url = "/products";

export const productsLoader = async ({ request }) => {
  const { pathname, searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams);

  const firstPage = () => {
    searchParams.delete("page");
    const query = searchParams.toString();
    return replace(query ? `${pathname}?${query}` : pathname);
  };

  const page = params.page ?? "1";
  if (!/^[1-9]\d*$/.test(page) || !Number.isSafeInteger(Number(page))) {
    return firstPage();
  }

  const response = await customFetch(url, { params });
  const products = response.data.data;
  const meta = response.data.meta;
  if (Number(page) > Math.max(1, meta.pagination.pageCount)) {
    return firstPage();
  }

  return { products, meta, params };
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
