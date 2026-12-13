import { useRouteError, Link } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.error(error);

  if (error.status === 404) {
    return (
      <main className="grid min-h-[calc(100vh-10rem)] place-items-center px-8">
        <div className="text-center">
          <p className="text-9xl font-semibold text-primary">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-6 text-lg leading-7 text-muted-foreground">
            Sorry, we couldn't find the page you're looking for.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-3">
            <Link className="btn btn-primary mt-6" to="/">
              Back home
            </Link>
          </div>
        </div>
      </main>
    );
  }
  return (
    <main className="grid min-h-[calc(100vh-10rem)] place-items-center px-8">
      <h4 className="text-4xl font-bold text-center">there was an error...</h4>
    </main>
  );
};

export default Error;
