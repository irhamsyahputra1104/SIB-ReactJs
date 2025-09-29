import { NavLink } from "react-router-dom";
import { FaSearch, FaUser } from "react-icons/fa";

const Navbar = () => {
  const baseStyle = "hover:text-gray-200";
  const activeStyle = "text-yellow-300 font-bold";

  return (
    <nav className="bg-blue-500 shadow-md px-6 py-3 flex items-center justify-between fixed top-0 left-0 right-0 z-50">
      {/* Left Section*/}
      <div className="flex items-center space-x-8">
        <div className="text-xl font-bold text-white">HammLibrary</div>
        {/* Navigasi */}
        <div className="flex space-x-6 font-semibold text-white">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? activeStyle : baseStyle)}
          >
            Home
          </NavLink>
          <NavLink
            to="/team"
            className={({ isActive }) => (isActive ? activeStyle : baseStyle)}
          >
            Team
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? activeStyle : baseStyle)}
          >
            Contact
          </NavLink>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center bg-white rounded-md px-2 py-1">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="px-2 py-1 w-50 outline-none text-sm"
          />
        </div>
        <button className="bg-white text-blue-500 px-3 py-1 rounded-md hover:bg-gray-300">
          Sign Up
        </button>
        <button className="bg-blue-700 text-white px-3 py-1 rounded-md hover:bg-blue-800">
          Login
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white hover:bg-gray-200">
          <FaUser className="text-blue-500" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
