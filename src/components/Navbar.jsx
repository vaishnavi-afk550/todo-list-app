import { FaMoon, FaSun } from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 rounded-t-3xl flex justify-between items-center">
      <h1 className="text-4xl font-bold">
        📝 Todo Master
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="text-2xl hover:scale-110 transition"
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  );
}

export default Navbar;