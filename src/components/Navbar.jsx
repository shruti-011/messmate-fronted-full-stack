import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const activeClass =
    "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1";

  const normalClass =
    "text-gray-600 hover:text-blue-600 transition duration-200";

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 tracking-wide">
          🍽 MessMate
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {user?.role === "admin" ? (
            <>
              <Link
                to="/admin/dashboard"
                className={
                  location.pathname === "/admin/dashboard"
                    ? activeClass
                    : normalClass
                }
              >
                Dashboard
              </Link>

              <Link
                to="/messes"
                className={
                  location.pathname === "/messes" ? activeClass : normalClass
                }
              >
                Messes
              </Link>

              <Link
                to="/today-menu"
                className={
                  location.pathname === "/today-menu"
                    ? activeClass
                    : normalClass
                }
              >
                Today Menu
              </Link>

              <Link
                to="/weekly-menu"
                className={
                  location.pathname === "/weekly-menu"
                    ? activeClass
                    : normalClass
                }
              >
                Weekly Menu
              </Link>

              <Link
                to="/manage-users"
                className={
                  location.pathname === "/manage-users"
                    ? activeClass
                    : normalClass
                }
              >
                Users
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/user/dashboard"
                className={
                  location.pathname === "/user/dashboard"
                    ? activeClass
                    : normalClass
                }
              >
                Dashboard
              </Link>

              <Link
                to="/messes"
                className={
                  location.pathname === "/messes" ? activeClass : normalClass
                }
              >
                Messes
              </Link>

              <Link
                to="/userprofile"
                className={
                  location.pathname === "/userprofile"
                    ? activeClass
                    : normalClass
                }
              >
                Profile
              </Link>
            </>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* User Info */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800">
                {user?.name}
              </p>

              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>

          {/* Logout Desktop */}
          <button
            onClick={handleLogout}
            className="hidden md:block bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-gray-700"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="flex flex-col p-5 space-y-4">
            {user?.role === "admin" ? (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/admin/dashboard"
                      ? activeClass
                      : normalClass
                  }
                >
                  Dashboard
                </Link>

                <Link
                  to="/messes"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/messes" ? activeClass : normalClass
                  }
                >
                  Messes
                </Link>

                <Link
                  to="/today-menu"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/today-menu"
                      ? activeClass
                      : normalClass
                  }
                >
                  Today Menu
                </Link>

                <Link
                  to="/weekly-menu"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/weekly-menu"
                      ? activeClass
                      : normalClass
                  }
                >
                  Weekly Menu
                </Link>

                <Link
                  to="/manage-users"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/manage-users"
                      ? activeClass
                      : normalClass
                  }
                >
                  Users
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/user/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/user/dashboard"
                      ? activeClass
                      : normalClass
                  }
                >
                  Dashboard
                </Link>

                <Link
                  to="/messes"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/messes" ? activeClass : normalClass
                  }
                >
                  Messes
                </Link>

                <Link
                  to="/userprofile"
                  onClick={() => setMenuOpen(false)}
                  className={
                    location.pathname === "/userprofile"
                      ? activeClass
                      : normalClass
                  }
                >
                  Profile
                </Link>
              </>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
