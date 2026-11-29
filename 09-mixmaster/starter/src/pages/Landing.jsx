import { useLoaderData } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CocktailList from "../components/CocktailList";
import CocktailLoader from "../components/CocktailLoader";
import SearchForm from "../components/SearchForm";

const cocktailApiUrl = "https://www.thecocktaildb.com/api/json/v1/1/search.php";
const defaultSearchTerm = "margarita";

export const loader = async ({ request }) => {
  const url = new URL(request.url);
  const searchTerm = url.searchParams.get("search")?.trim() ?? "";

  return { searchTerm };
};

const cocktailsQuery = (searchTerm) => {
  const normalizedSearchTerm =
    searchTerm.trim().toLowerCase() || defaultSearchTerm;

  return {
    queryKey: ["cocktails", normalizedSearchTerm],
    queryFn: async () => {
      const response = await axios.get(cocktailApiUrl, {
        params: { s: normalizedSearchTerm },
      });
      const drinks = response.data?.drinks;

      if (drinks == null) {
        return [];
      }

      if (!Array.isArray(drinks)) {
        throw new Error(
          "Unexpected response from the cocktail API: drinks must be an array.",
        );
      }

      return drinks;
    },
  };
};

const Landing = () => {
  const { searchTerm } = useLoaderData();
  const {
    data: drinks = [],
    isLoading,
    isError,
    error,
  } = useQuery(cocktailsQuery(searchTerm));

  return (
    <>
      <SearchForm searchTerm={searchTerm} />
      {isLoading && <CocktailLoader />}
      {isError && (
        <p role="alert" className="text-center text-red-500">
          {error instanceof Error
            ? error.message
            : "Unable to load cocktails. Please try again."}
        </p>
      )}
      {!isLoading && <CocktailList drinks={drinks} />}
    </>
  );
};

export default Landing;
