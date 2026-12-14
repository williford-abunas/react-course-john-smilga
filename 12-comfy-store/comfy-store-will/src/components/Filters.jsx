import { Form, Link, useLoaderData, useLocation } from "react-router";
import FormCheckbox from "./FormCheckbox.jsx";
import FormInput from "./FormInput.jsx";
import FormRange from "./FormRange.jsx";
import FormSelect from "./FormSelect.jsx";

const Filters = () => {
  const { meta, params } = useLoaderData();
  const { search, category, company, order, price, shipping } = params;

  // Reinitialise the fields on navigation, even when Reset targets the current URL.
  const location = useLocation();

  return (
    <Form
      key={location.key}
      aria-label="Product filters"
      className="grid grid-cols-1 items-center gap-x-4 gap-y-3 rounded-md bg-base-200 p-3 max-sm:-mx-6 sm:grid-cols-2 sm:gap-y-8 sm:px-8 sm:py-4 md:grid-cols-3 lg:grid-cols-4 [&_.input]:w-full [&_.range]:w-full [&_select]:w-full"
    >
      <FormInput
        type="search"
        label="Search product"
        name="search"
        defaultValue={search}
        size="input-sm"
      />
      <FormSelect
        label="Select category"
        name="category"
        defaultValue={category}
        list={meta.categories}
        size="select-sm"
      />
      <FormSelect
        label="Select company"
        name="company"
        defaultValue={company}
        list={meta.companies}
        size="select-sm"
      />
      <FormSelect
        label="Sort by"
        name="order"
        defaultValue={order}
        list={["a-z", "z-a", "high", "low"]}
        size="select-sm"
      />
      <FormRange label="Select price" name="price" price={price} size="range-sm" />
      <FormCheckbox
        label="Free shipping"
        name="shipping"
        defaultValue={shipping === "on"}
        size="checkbox-sm"
      />
      <button type="submit" className="btn btn-primary btn-sm">
        Search
      </button>
      <Link to="/products" className="btn btn-accent btn-sm text-black">
        Reset
      </Link>
    </Form>
  );
};

export default Filters;
