import { Link, useLocation } from "react-router-dom";

const CocktailCard = ({ drink }) => {
  const { name, image, info, glass } = drink;
  const { search } = useLocation();

  return (
    <article className="grid grid-rows-[auto_1fr] rounded bg-white shadow-md transition-all duration-300 hover:shadow-xl">
      <img
        className="h-60 w-full rounded-t object-cover"
        src={image}
        alt={name}
      />
      <div className="cocktail-card-content p-6">
        <h4 className="font-bold">{name}</h4>
        <h5>{glass}</h5>
        <p>{info}</p>
        <Link
          to={`/cocktail/${drink.id}${search}`}
          className="btn btn-primary"
        >
          Details
        </Link>
      </div>
    </article>
  );
};

export default CocktailCard;
