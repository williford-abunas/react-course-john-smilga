import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar";
import CocktailLoader from "../components/CocktailLoader";

const HomeLayout = () => {
  const navigation = useNavigation();
  const isPageLoading = navigation.state === "loading";
  return (
    <>
      <Navbar />
      <section className="mx-auto w-[90vw] max-w-280 px-8 py-20">
        {isPageLoading && (
          <CocktailLoader />
        )}
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
