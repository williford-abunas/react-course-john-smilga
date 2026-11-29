import CocktailCard from "./CocktailCard";

const CocktailList = ({ drinks }) => {
  if (drinks.length === 0) {
    return <h4 className="text-center text-slate-500">No cocktails found.</h4>;
  }

  const formattedDrinks = drinks.map((drink) => {
    const {
      idDrink: id,
      strDrink: name,
      strDrinkThumb: image,
      strAlcoholic: info,
      strGlass: glass,
    } = drink;

    return {
      id,
      name,
      image,
      info,
      glass,
    };
  });

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
      {formattedDrinks.map((drink) => (
        <CocktailCard key={drink.id} drink={drink} />
      ))}
    </div>
  );
};

export default CocktailList;
