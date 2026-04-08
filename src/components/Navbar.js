import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <h2 className="logo">
        Airline Booking System
      </h2>

      <ul className="nav-links">

        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/flights">
            Flights
          </Link>
        </li>

        <li>
          <Link to="/bookings">
            Bookings
          </Link>
        </li>

        <li>
          <Link to="/history">
            History
          </Link>
        </li>

      </ul>

    </nav>

  );

}

export default Navbar;