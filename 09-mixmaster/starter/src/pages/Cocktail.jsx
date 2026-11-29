import { useLoaderData, Link, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryClient } from "../queryClient";

const singleCocktailUrl =
  "https://www.thecocktaildb.com/api/json/v1/1/lookup.php";

const cocktailQuery = (id) => ({
  queryKey: ["cocktail", id],
  queryFn: async () => {
    const { data } = await axios.get(singleCocktailUrl, {
      params: { i: id },
    });
    const drink = data.drinks?.[0];

    if (!drink) {
      throw new Response("Cocktail not found", {
        status: 404,
        statusText: "Cocktail not found",
      });
    }

    return drink;
  },
});

export const loader = async ({ params }) => {
  await queryClient.ensureQueryData(cocktailQuery(params.id));
  return { id: params.id };
};

const Cocktail = () => {
  const { id } = useLoaderData();
  const { search } = useLocation();
  const {
    data: drink,
    isError,
    error,
  } = useQuery(cocktailQuery(id));

  const ingredients = Array.from({ length: 15 }, (_, index) => {
    const number = index + 1;
    const ingredient = drink[`strIngredient${number}`]?.trim();

    return ingredient
      ? {
          name: ingredient,
          measure: drink[`strMeasure${number}`]?.trim(),
        }
      : null;
  }).filter(Boolean);

  return (
    <main className="mx-auto max-w-5xl">
      <header className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-(--primary-700)">
          The perfect pour
        </p>
        <h1 className="font-bold text-slate-900">{drink.strDrink}</h1>
        <div className="title-underline" />
      </header>

      <article className="grid items-start gap-8 rounded-lg bg-white p-5 shadow-lg sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        {isError && (
          <p role="alert" className="text-center text-red-500 lg:col-span-2">
            {error instanceof Error
              ? error.message
              : "Unable to refresh this cocktail. Please try again."}
          </p>
        )}
        <img
          src={drink.strDrinkThumb}
          alt={drink.strDrink}
          className="img aspect-square rounded-lg shadow-md"
        />

        <div className="space-y-8">
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ["Category", drink.strCategory],
              ["Type", drink.strAlcoholic],
              ["Glass", drink.strGlass],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label}>
                  <dt className="mb-2 text-xs font-bold uppercase tracking-widest text-(--primary-800)">
                    {label}
                  </dt>
                  <dd className="inline-flex rounded bg-(--primary-100) px-3 py-2 font-semibold text-(--primary-900)">
                    {value}
                  </dd>
                </div>
              ))}
          </dl>

          {ingredients.length > 0 && (
            <section
              aria-labelledby="ingredients-heading"
              className="grid gap-4"
            >
              <h2
                id="ingredients-heading"
                className="text-lg! font-bold! text-slate-900"
              >
                Ingredients
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {ingredients.map(({ name, measure }) => (
                  <li
                    key={name}
                    className="rounded border border-(--primary-100) bg-(--primary-100)/40 px-4 py-3 text-slate-700"
                  >
                    {measure && (
                      <span className="mr-2 font-semibold text-(--primary-800)">
                        {measure}
                      </span>
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {drink.strInstructions && (
            <section
              aria-labelledby="instructions-heading"
              className="grid gap-3"
            >
              <h2
                id="instructions-heading"
                className="text-lg! font-bold! text-slate-900"
              >
                Instructions
              </h2>
              <p className="leading-7 text-slate-600">
                {drink.strInstructions}
              </p>
            </section>
          )}
        </div>
      </article>
      <div className="mt-8 text-center">
        <Link
          to={`/${search}`}
          className="btn btn-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary-700)"
        >
          <span aria-hidden="true" className="mr-2">
            &larr;
          </span>
          Back home
        </Link>
      </div>
    </main>
  );
};

export default Cocktail;
