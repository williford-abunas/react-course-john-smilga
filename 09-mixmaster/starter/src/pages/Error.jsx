import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <main
      role="alert"
      className="flex min-h-screen flex-col items-center justify-start gap-6 pt-12 text-center"
    >
      <h1 className="text-3xl font-bold text-red-500">Something went wrong</h1>
      <p className="text-slate-500">
        {error.statusText || error.message || "Unknown error"}
      </p>
      <Link
        to="/"
        replace
        className="btn btn-primary"
      >
        Back to homepage
      </Link>
    </main>
  );
};

export default Error;
