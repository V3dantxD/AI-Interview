import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <nav className="bg-gray-900 border-b border-gray-800 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-white text-2xl font-bold tracking-tight">
            MyApp
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/register"
              className="px-5 py-2 rounded-lg text-sm font-semibold text-gray-300 border border-gray-700 hover:border-gray-500 hover:text-white transition-all duration-200"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-all duration-200 shadow-md"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
