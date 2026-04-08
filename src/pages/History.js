import { useEffect, useState } from "react";
import "../styles/App.css";

function History() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    const savedBookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    setBookings(savedBookings);

  }, []);

  // Total Bookings
  const totalBookings =
    bookings.length;

  // Total Money Spent
  const totalSpent =
    bookings.reduce(
      (sum, b) =>
        sum + (b.price || 0),
      0
    );

  // Most Common Route
  const getMostCommonRoute = () => {

    if (bookings.length === 0)
      return "None";

    const routeCount = {};

    bookings.forEach((b) => {

      const route =
        b.from + " → " + b.to;

      routeCount[route] =
        (routeCount[route] || 0) + 1;

    });

    let maxRoute = "";
    let maxCount = 0;

    for (let route in routeCount) {

      if (routeCount[route] > maxCount) {

        maxCount =
          routeCount[route];

        maxRoute =
          route;

      }

    }

    return maxRoute;

  };

  return (

    <div className="container">

      <h1>Booking History</h1>

      {/* STATISTICS */}

      <div className="card">

        <h3>Statistics</h3>

        <p>
          Total Bookings:
          {" "}
          {totalBookings}
        </p>

        <p>
          Total Money Spent:
          {" ₹"}
          {totalSpent}
        </p>

        <p>
          Most Booked Route:
          {" "}
          {getMostCommonRoute()}
        </p>

      </div>

      {/* BOOKING LIST */}

      <h2>All Bookings</h2>

      {bookings.length === 0 ? (

        <p>
          No bookings available.
        </p>

      ) : (

        bookings.map((b, index) => (

          <div
            className="card"
            key={index}
          >

            <p>
              {b.name}
              {" — "}
              {b.flightNo}
            </p>

            <p>
              {b.from}
              {" → "}
              {b.to}
            </p>

            <p>
              Seats:
              {" "}
              {b.seats?.join(", ")}
            </p>

            <p>
              Type:
              {" "}
              {b.passengerType}
            </p>

            <p>
              Paid:
              {" ₹"}
              {b.price}
            </p>

          </div>

        ))

      )}

    </div>

  );

}

export default History;