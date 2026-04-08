import React, { Component } from "react";
import "../styles/App.css";
import SeatSelection from "../components/SeatSelection";

class Bookings extends Component {

  constructor(props) {

    super(props);

    this.state = {

      name: "",
      passengerType: "Regular",
      bookings: [],
      flight: null,
      seats: []

    };

  }

  componentDidMount() {

    // Load saved bookings
    const savedBookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];

    // Get flight from navigation
    const flight =
      window.history.state?.usr?.flight || null;

    this.setState({

      bookings: savedBookings,
      flight: flight

    });

  }

  handleChange = (e) => {

    this.setState({

      name: e.target.value

    });

  };

  handlePassengerTypeChange = (e) => {

    this.setState({

      passengerType: e.target.value

    });

  };

  // Handle seat selection
  handleSeatSelection = (seats) => {

    this.setState({

      seats: seats

    });

  };

  // Calculate discounted price
  calculatePrice = () => {

    const {
      flight,
      passengerType
    } = this.state;

    if (!flight) return 0;

    let price =
      flight.price || 0;

    if (passengerType === "Student") {

      price =
        price * 0.9;

    }

    if (passengerType === "Military") {

      price =
        price * 0.8;

    }

    return Math.round(price);

  };

  // Save booking
  handleSaveBooking = () => {

    const {

      name,
      flight,
      bookings,
      passengerType,
      seats

    } = this.state;

    if (!flight || name === "") return;

    const finalPrice =
      this.calculatePrice();

    const newBooking = {

      name: name,
      flightNo: flight.flightNo,
      from: flight.from,
      to: flight.to,
      time: flight.time,
      passengerType: passengerType,
      price: finalPrice,
      seats: seats

    };

    const updatedBookings =

      [...bookings, newBooking];

    this.setState({

      bookings: updatedBookings,
      name: "",
      seats: []

    });

    localStorage.setItem(

      "bookings",

      JSON.stringify(updatedBookings)

    );

  };

  // Cancel booking
  handleCancelBooking = (indexToRemove) => {

    const updatedBookings =

      this.state.bookings.filter(

        (_, index) =>
          index !== indexToRemove

      );

    this.setState({

      bookings: updatedBookings

    });

    localStorage.setItem(

      "bookings",

      JSON.stringify(updatedBookings)

    );

  };

  render() {

    const {

      name,
      bookings,
      flight,
      passengerType,
      seats

    } = this.state;

    const finalPrice =
      this.calculatePrice();

    return (

      <div className="container">

        <h1>Your Booking</h1>

        {/* CURRENT BOOKING */}

        {flight && (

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

              Base Price: ₹
              {flight.price}

            </p>

            {/* Passenger Name */}

            <input

              type="text"

              placeholder="Enter Passenger Name"

              value={name}

              onChange={
                this.handleChange
              }

            />

            <br /><br />

            {/* Passenger Type */}

            <select

              value={passengerType}

              onChange={
                this.handlePassengerTypeChange
              }

            >

              <option value="Regular">

                Regular

              </option>

              <option value="Student">

                Student (10% Discount)

              </option>

              <option value="Military">

                Military (20% Discount)

              </option>

            </select>

            <br /><br />

            {/* Seat Selection */}

            <SeatSelection

              onSeatSelect={
                this.handleSeatSelection
              }

            />

            {/* Price */}

            <p>

              Final Price: ₹
              {finalPrice}

            </p>

            {/* Confirm */}

            <button

              onClick={
                this.handleSaveBooking
              }

            >

              Confirm Booking

            </button>

          </div>

        )}

        {/* SAVED BOOKINGS */}

        <h2>Saved Bookings</h2>

        {bookings.length === 0 ? (

          <p>

            No bookings yet.

          </p>

        ) : (

          bookings.map(

            (b, index) => (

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

                  Type:
                  {" "}
                  {b.passengerType}

                </p>

                <p>

                  Seats:

                  {" "}

                  {b.seats?.join(", ")}

                </p>

                <p>

                  Paid: ₹
                  {b.price}

                </p>

                <button

                  onClick={() =>
                    this.handleCancelBooking(index)
                  }

                >

                  Cancel Booking

                </button>

              </div>

            )

          )

        )}

      </div>

    );

  }

}

export default Bookings;