import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">

      <Link
        to="/"
        className="text-2xl font-bold flex items-center gap-2 hover:text-orange-400 transition"
      >
        🍽 RecipeFinder
      </Link>

      <div className="flex gap-8 text-lg">

        <Link to="/" className="hover:text-orange-400 transition">
          Home
        </Link>

        <Link to="/favorites" className="hover:text-orange-400 transition">
          Favorites
        </Link>

      </div>

    </nav>

  );
}

export default Navbar;