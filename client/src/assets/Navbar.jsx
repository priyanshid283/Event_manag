/*import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">EventHub</h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
/** */
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">
        EventHub
      </h1>

      {/* Nav Links */}
      <div className="flex items-center gap-6 text-lg">
        <Link 
          to="/" 
          className="hover:text-gray-300 transition"
        >
          Home
        </Link>

        {!isLoggedIn ? (
          <>
            <Link 
              to="/login"
              className="hover:text-gray-300 transition"
            >
              Login
            </Link>

            <Link 
              to="/register"
              className="hover:text-gray-300 transition"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/create-event">
              <button className="bg-black-500 hover:bg-black-600 px-4 py-2 rounded-lg font-semibold transition">
                Create Event
              </button>
            </Link>

            <button
              onClick={handleLogout}
              className="bg-black-500 hover:bg-black-600 px-4 py-2 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;