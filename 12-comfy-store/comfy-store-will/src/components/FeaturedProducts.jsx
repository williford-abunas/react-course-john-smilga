import ProductsGrid from "./ProductsGrid.jsx";
import SectionTitle from "./SectionTitle.jsx";

const FeaturedProducts = () => {
  return (
    <section className="pt-24">
      <SectionTitle text="featured products" />
      <ProductsGrid />
    </section>
  );
};

export default FeaturedProducts;
