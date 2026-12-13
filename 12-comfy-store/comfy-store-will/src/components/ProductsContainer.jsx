import { useState } from "react";
import { BsFillGridFill, BsList } from "react-icons/bs";
import { useLoaderData } from "react-router";
import ProductsGrid from "./ProductsGrid.jsx";
import ProductsList from "./ProductsList.jsx";

const ProductsContainer = () => {
  const { meta } = useLoaderData();
  const totalProducts = meta.pagination.total;
  const [layout, setLayout] = useState("list");

  const buttonStyles = (view) =>
    `btn btn-circle btn-sm text-xl ${layout === view ? "btn-primary" : "btn-ghost"}`;

  return (
    <>
      <header className="mt-3 flex items-center justify-between border-b border-base-300 pb-2 max-sm:-mx-6 sm:mt-8 sm:pb-5">
        <h2 className="font-medium">
          {totalProducts} {totalProducts === 1 ? "product" : "products"}
        </h2>
        <div className="flex gap-2" role="group" aria-label="Product layout">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={layout === "grid"}
            className={buttonStyles("grid")}
            onClick={() => setLayout("grid")}
          >
            <BsFillGridFill />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={layout === "list"}
            className={buttonStyles("list")}
            onClick={() => setLayout("list")}
          >
            <BsList />
          </button>
        </div>
      </header>
      {totalProducts === 0 ? (
        <p role="status" className="mt-16 text-2xl">
          No products matched your search. Try a different search term.
        </p>
      ) : layout === "grid" ? (
        <ProductsGrid />
      ) : (
        <ProductsList />
      )}
    </>
  );
};

export default ProductsContainer;
