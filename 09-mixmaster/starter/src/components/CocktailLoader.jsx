const CocktailLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
      <div className="cocktail-loader" role="status">
        <svg
          className="cocktail-loader__glass"
          viewBox="0 0 100 120"
          aria-hidden="true"
        >
          <path
            className="cocktail-loader__liquid"
            d="M26 31 Q50 25 74 31 C71 47 64 55 50 59 C36 55 29 47 26 31Z"
          />
          <path
            className="cocktail-loader__outline"
            d="M22 14h56c0 24-11 44-28 49-17-5-28-25-28-49ZM50 63v35M36 99h28"
          />
          <path className="cocktail-loader__stirrer" d="m68 8-20 43" />
          <circle className="cocktail-loader__bubble" cx="41" cy="48" r="2" />
          <circle
            className="cocktail-loader__bubble cocktail-loader__bubble--delayed"
            cx="59"
            cy="46"
            r="1.5"
          />
        </svg>
        <span className="cocktail-loader__label">Mixing your cocktails...</span>
      </div>
    </div>
  );
};

export default CocktailLoader;
