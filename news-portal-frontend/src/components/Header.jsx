import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link to="/">News Portal</Link>
        </h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/news" className="hover:underline">News</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>

          {isLoggedIn ? (
            <>
              <Link to="/create-news" className="hover:underline">Create News</Link>
              <Link to="/dashboard" className="hover:underline">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="ml-2 bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
              <Link to="/contact" className="px-4 py-2 hover:text-blue-600">Contact</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
