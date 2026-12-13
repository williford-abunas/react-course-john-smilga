import { Outlet, useNavigation } from "react-router";
import { Header, Loading, Navbar } from "../components/index.js";

const HomeLayout = () => {
  const navigation = useNavigation();
  const isPageLoading = navigation.state === "loading";

  return (
    <>
      <Header />
      <Navbar />
      {isPageLoading && <Loading />}
      <section hidden={isPageLoading} className="align-element py-20">
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
