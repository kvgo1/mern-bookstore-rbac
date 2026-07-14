import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";



function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

const token = localStorage.getItem("token");
const name = localStorage.getItem("name");

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");

  navigate("/login");
};
if (
  location.pathname === "/login" ||
  location.pathname === "/register"
) {
  return null;
}

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          📚 BookStore
        </Link>

        <div className="navbar-nav ms-auto">
  <Link className="nav-link" to="/">
    Home
  </Link>

  {!token ? (
    <>
      <Link className="nav-link" to="/login">
        Login
      </Link>

      <Link className="nav-link" to="/register">
        Register
      </Link>
    </>
  ) : (
    <>
      <Link className="nav-link" to="/books">
        Books
      </Link>

      <span className="navbar-text text-white me-3">
        Welcome, {name}
      </span>

      <button
        className="btn btn-outline-light btn-sm"
        onClick={handleLogout}
      >
        Logout
      </button>
    </>
  )}
</div>
      </div>
    </nav>
  );
}

export default Navbar;