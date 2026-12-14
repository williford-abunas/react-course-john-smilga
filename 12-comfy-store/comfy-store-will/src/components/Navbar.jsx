import { BsCart3, BsMoonFill, BsSunFill } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import NavLinks from "./NavLinks.jsx";

const themes = {
  forest: "forest",
  retro: "retro",
};

const getThemeFromLocalStorage = () => {
  const storedTheme = localStorage.getItem("theme");
  return Object.values(themes).includes(storedTheme) ? storedTheme : themes.retro;
};

const Navbar = () => {
  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);
  const [theme, setTheme] = useState(getThemeFromLocalStorage);

  const handleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === themes.forest ? themes.retro : themes.forest,
    );
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <nav className="bg-base-200">
      <div className="navbar align-element ">
        <div className="navbar-start">
          {/* Title */}
          <NavLink
            to="/"
            className="hidden lg:flex btn btn-primary text-3xl items-center "
          >
            C
          </NavLink>
          {/* DROPDOWN */}
          <div
            className="dropdown lg:hidden"
            onPointerLeave={(event) => {
              const focused = document.activeElement;
              if (event.pointerType === "mouse" && event.currentTarget.contains(focused)) {
                focused.blur();
              }
            }}
          >
            <button
              type="button"
              tabIndex={0}
              aria-label="Navigation menu"
              className="btn btn-ghost"
              onClick={(event) => event.currentTarget.focus()}
            >
              <FaBarsStaggered className="h-6 w-6" />
            </button>
            <div className="dropdown-content z-10 w-52 pt-3">
              <ul
                className="menu menu-sm w-full rounded-box bg-base-200 p-2 shadow"
                onClick={(event) => event.target.closest("a")?.blur()}
              >
                <NavLinks />
              </ul>
            </div>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal ">
            <NavLinks />
          </ul>
        </div>
        <div className="navbar-end">
          {/* THEME ICONS */}
          <label className="swap swap-rotate text-base-content">
            <input
              type="checkbox"
              aria-label="Toggle theme"
              checked={theme === themes.forest}
              onChange={handleTheme}
            />
            <BsSunFill className="swap-on h-6 w-6" />
            <BsMoonFill className="swap-off h-6 w-6" />
          </label>
          {/* CART LINK*/}
          <NavLink to="cart" className="btn btn-ghost btn-circle btn-md ml-4">
            <div className="indicator">
              <BsCart3 className="h-6 w-6" />
              <span className="badge badge-sm badge-primary indicator-item">
                {numItemsInCart}
              </span>
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
