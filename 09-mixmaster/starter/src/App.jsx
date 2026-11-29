import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { loader as landingLoader } from "./pages/Landing";
import { loader as singleCocktailLoader } from "./pages/Cocktail";
import { action as newsletterAction } from "./pages/Newsletter";
import { queryClient } from "./queryClient";

import {
  About,
  HomeLayout,
  Landing,
  Cocktail,
  Error,
  Newsletter,
  NotFound,
} from "./pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        loader: landingLoader,
        element: <Landing />,
        errorElement: <Error />,
      },
      {
        path: "cocktail/:id",
        element: <Cocktail />,
        errorElement: <Error />,
        loader: singleCocktailLoader,
      },
      {
        path: "newsletter",
        action: newsletterAction,
        element: <Newsletter />,
        errorElement: <Error />,
      },
      {
        path: "about",
        element: <About />,
        errorElement: <Error />,
      },
      {
        path: "*",
        element: <NotFound />,
        errorElement: <Error />,
      },
    ],
  },
]);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
};
export default App;
