import {
  Link,
  Route,
  RouterProvider,
  Routes,
  createBrowserRouter,
} from "react-router";
import {
  About,
  Error,
  Landing,
  HomeLayout,
  Products,
  Cart,
  Orders,
  SingleProduct,
  Checkout,
  Login,
  Register,
} from "./pages/index.js";

import { ErrorElement, Loading } from "./components/index.js";

// loaders

import { landingLoader } from "./pages/Landing.jsx";
import { productsLoader } from "./pages/Products.jsx";
import { singleProductLoader } from "./pages/SingleProduct.jsx";

// actions

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    HydrateFallback: Loading,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
        errorElement: <ErrorElement />,
        loader: landingLoader,
      },
      {
        path: "products",
        loader: productsLoader,
        errorElement: <ErrorElement />,
        element: <Products />,
      },
      {
        path: "products/:id",
        loader: singleProductLoader,
        errorElement: <ErrorElement />,
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <Error />,
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <Error />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
