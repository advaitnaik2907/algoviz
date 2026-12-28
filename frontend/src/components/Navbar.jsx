import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearSession, getUserName, isLoggedIn } from "../utils/auth";
import BrandLogo from "./BrandLogo";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const loggedIn = isLoggedIn();
  const userName = getUserName();

  const handleLogout = () => {
    clearSession();
    navigate("/", { replace: true });
  };

  return (
    <header className="learn-navbar">
      <Link to="/" className="learn-logo" aria-label="AlgoViz Home">
        <BrandLogo size={34} />
      </Link>

      <nav>
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/data-structures"
          className={
            location.pathname.startsWith("/data-structures") ? "active" : ""
          }
        >
          Data Structures
        </Link>

        <Link
          to="/algorithms"
          className={
            location.pathname.startsWith("/algorithms") ||
            location.pathname.startsWith("/learn") ||
            location.pathname === "/visualizer"
              ? "active"
              : ""
          }
        >
          Algorithms
        </Link>

        <Link
          to="/battle"
          className={location.pathname === "/battle" ? "active" : ""}
        >
          Battle Arena
        </Link>

        <Link
          to="/quiz"
          className={location.pathname.startsWith("/quiz") ? "active" : ""}
        >
          Quiz
        </Link>

        <Link
          to="/progress"
          className={location.pathname === "/progress" ? "active" : ""}
        >
          Progress
        </Link>

        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          Dashboard
        </Link>
      </nav>

      <div className="learn-nav-auth">
        {loggedIn ? (
          <>
            {userName && (
              <span className="learn-nav-user">{userName}</span>
            )}

            <button
              type="button"
              className="learn-nav-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="learn-nav-login">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;
