import { NavLink } from "react-router-dom";

const navLinkClassName = ({ isActive }) =>
  `py-2 pr-2 tracking-[2px] transition-all duration-300 ease-in-out font-medium hover:text-[var(--primary-500)] ${
    isActive ? "text-[var(--primary-500)]" : "text-[var(--grey-900)]"
  }`;

const Navbar = () => {
  return (
    <nav className="bg-white">
      <div className="mx-auto flex w-(--view-width) max-w-(--max-width) flex-col px-8 py-6 md:flex-row md:items-center md:justify-between">
        <span className="text-[clamp(1.5rem,3vw,3rem)] font-bold tracking-[2px] text-(--primary-500)">
          TropiTonic
        </span>
        <div className="mt-4 flex flex-col gap-2 md:mt-0 md:flex-row">
          <NavLink to="/" className={navLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClassName}>
            About
          </NavLink>
          <NavLink to="/newsletter" className={navLinkClassName}>
            Newsletter
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
