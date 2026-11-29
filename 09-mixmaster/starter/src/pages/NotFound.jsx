import { Link } from "react-router-dom";
import img from "../assets/not-found.svg";

const NotFound = () => {
  return (
    <main className="flex flex-col items-center justify-center gap-6">
      <img src={img} alt="Page not found" className="w-full max-w-xs" />
      <h1 className="text-3xl font-bold text-red-500">Page not found</h1>
      <p className="text-slate-500">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn btn-primary">
        Go Home
      </Link>
    </main>
  );
};

export default NotFound;
