import "../styles/FlightCard.css";
import { useNavigate } from "react-router-dom";

function FlightCard({ flight }) {

  const navigate = useNavigate();

  const bookFlight = () => {

    navigate("/bookings", {

      state: {

        flight: flight

      }

    });

  };

  // STAR RENDER
  const renderStars = (rating) => {

    const fullStars =
      Math.floor(rating);

    return "⭐".repeat(fullStars);

  };

  return (

    <div className="card">

      <h3>
        {flight.flightNo}
      </h3>

      <p>
        {flight.from}
        {" → "}
        {flight.to}
      </p>

      <p>
        Airline:
        {" "}
        {flight.airline}
      </p>

      <p>
        Duration:
        {" "}
        {flight.duration}
      </p>

      <p>
        Time:
        {" "}
        {flight.time}
      </p>

      <p>
        Price:
        {" ₹"}
        {flight.price}
      </p>

      <p>

        Rating:

        {" "}

        {renderStars(
          flight.rating
        )}

        {" ("}
        {flight.rating}
        {")"}

      </p>

      <button
        onClick={bookFlight}
      >

        Book Now

      </button>

    </div>

  );

}

export default FlightCard;