import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logo/Ansena-Logo.png";

function Navbar() {
  const location = useLocation();

  return (
    <div className="navbar">

      <div className="logo-container">
        <img src={logo} alt="Ansena Logo" className="logo-img" />
        <h2 className="logo">Ansena Electronics</h2>
      </div>

      <ul>
        <li>
          <Link className={location.pathname === "/" ? "active" : ""} to="/">
            Home
          </Link>
        </li>

        <li>
          <Link className={location.pathname === "/repair" ? "active" : ""} to="/repair">
            Services
          </Link>
        </li>

        <li>
          <Link className={location.pathname === "/booking" ? "active" : ""} to="/booking">
            Book Service
          </Link>
        </li>
      </ul>

    </div>
  );
}

export default Navbar;