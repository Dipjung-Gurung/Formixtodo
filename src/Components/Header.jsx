import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">

        <h2 className="text-xl font-bold hover:text-yellow-400">
          MyApp
        </h2>

        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-400 font-semibold"
                : "text-white hover:text-yellow-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/newcomponent"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-400 font-semibold"
                : "text-white hover:text-yellow-300"
            }
          >
            Add Courses
          </NavLink>

        </div>
      </div>
    </nav>
  );
};

export default Header;