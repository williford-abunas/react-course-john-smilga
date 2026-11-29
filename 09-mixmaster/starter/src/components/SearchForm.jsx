import { useEffect, useState } from "react";
import { Form, useNavigation } from "react-router-dom";

const SearchForm = ({ searchTerm }) => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [value, setValue] = useState(searchTerm);

  useEffect(() => {
    setValue(searchTerm);
  }, [searchTerm]);

  return (
    <div className="mb-24">
      <Form
        method="get"
        className="mx-auto my-12 grid w-full max-w-150 grid-cols-[1fr_auto] rounded bg-white px-10 py-8 shadow-md"
      >
        <label htmlFor="search" className="sr-only">
          Search cocktails
        </label>
        <input
          id="search"
          type="search"
          name="search"
          className="w-full rounded-l border border-slate-200 bg-slate-50 px-3 py-1.5"
          placeholder="e.g. margarita"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded-r bg-(--primary-500) px-3 py-1.5 text-white shadow-sm transition-all hover:bg-(--primary-700) hover:shadow-lg"
        >
          Search
        </button>
      </Form>
    </div>
  );
};

export default SearchForm;
