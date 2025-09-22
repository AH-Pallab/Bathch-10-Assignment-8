import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="mx-4 mt-4 ">
      <div className="navbar px-4 rounded-t-xl bg-[#9538E2] text-white">
        <div className="navbar-start">
          <div className="dropdown bg-">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#651aa2] rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <NavLink
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "font-bold text-[#9538E2] bg-white rounded px-2"
                      : ""
                  }`
                }
                to="/"
              >
                Home
              </NavLink>
              <NavLink to="/statistics">Statistics</NavLink>
              <NavLink to="/dashboard">Dashboard</NavLink>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Gadget Heaven</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "font-bold text-[#9538E2] bg-white rounded px-2"
                    : ""
                }`
              }
              to="/"
            >
              Home
            </NavLink>
            <NavLink to="/statistics">Statistics</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
