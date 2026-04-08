import { useState } from "react";
import "../styles/App.css";

function SeatSelection({ onSeatSelect }) {

  const rows = ["A", "B", "C", "D"];
  const cols = [1, 2, 3, 4];

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {

    let updatedSeats;

    if (selectedSeats.includes(seat)) {

      updatedSeats =
        selectedSeats.filter(
          s => s !== seat
        );

    } else {

      updatedSeats =
        [...selectedSeats, seat];

    }

    setSelectedSeats(updatedSeats);

    if (onSeatSelect) {
      onSeatSelect(updatedSeats);
    }

  };

  return (

    <div className="card">

      <h3>Select Seats</h3>

      {rows.map(row => (

        <div key={row}>

          {cols.map(col => {

            const seat = row + col;

            const isSelected =
              selectedSeats.includes(seat);

            return (

              <button
                key={seat}
                onClick={() =>
                  toggleSeat(seat)
                }
                style={{

                  margin: "5px",

                  backgroundColor:
                    isSelected
                      ? "green"
                      : "lightgray"

                }}
              >

                {seat}

              </button>

            );

          })}

        </div>

      ))}

    </div>

  );
}

export default SeatSelection;