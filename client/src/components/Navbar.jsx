import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api"; // make sure api.js exports a me() function

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  async function loadUser() {
    const token = localStorage.getItem("token");
    if (!token) return setUser(null);

    try {
      const response = await api.me(); // should return { user: { ... } }
      setUser(response.user);
    } catch (err) {
      console.error("Failed to load user:", err);
      localStorage.removeItem("token");
      setUser(null);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-10 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">BlogApp</Link>
        <div className="flex items-center gap-3 font-medium">
          <Link to="/" className="hover:underline">Home</Link>
          {user ? (
            <>
              <Link
                to="/create"
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
              >
                New Post
              </Link>
              <Link to="/profile" className="hover:underline">My Posts</Link>
              <button
                onClick={logout}
                className="bg-gray-200 px-3 py-1 rounded text-sm hover:bg-gray-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
