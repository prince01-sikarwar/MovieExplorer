



import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-linear-to-r from-gray-800 via-black to-gray-800 shadow-xl sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link
            to="#"
            className=" text-blue-400  text-3xl font-extrabold font-sans tracking-wide hover:scale-105 transition duration-400"
          >
            🎬Movies Explorer
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-400 hover:text-black transition-all duration-400"
            >
              Home
            </Link>
            <Link
              to="/movies"
              className="text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-400 hover:text-black transition-all duration-400"
            >
              Movies
            </Link>
            <Link
              to="/favorite"
              className="text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-400 hover:text-black transition-all duration-400"
            >
              Favorite
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;