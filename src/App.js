import "./styles/App.css";

import {

  BrowserRouter as Router,
  Routes,
  Route

} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Bookings from "./pages/Bookings";
import History from "./pages/History";

function App() {

  return (

    <Router>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/flights"
          element={<Flights />}
        />

        <Route
          path="/bookings"
          element={<Bookings />}
        />

        <Route
          path="/history"
          element={<History />}
        />

      </Routes>

    </Router>

  );

}

export default App;