import flightsData from "../data/flights";
import FlightCard from "../components/FlightCard";
import "../styles/App.css";

import { useState, useEffect } from "react";

function Flights() {

  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [airlineFilter, setAirlineFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // CITY LIST
  const cities = [

    ...new Set(

      flightsData.flatMap(
        f => [f.from, f.to]
      )

    )

  ];

  // AIRLINE LIST
  const airlines = [

    ...new Set(

      flightsData.map(
        f => f.airline
      )

    )

  ];

  // Normalize
  const normalize = (str) => {

    if (!str) return "";

    return str.charAt(0).toUpperCase() +
           str.slice(1).toLowerCase();

  };

  const normalizedFrom =
    normalize(fromCity);

  const normalizedTo =
    normalize(toCity);

  // LOAD FAVORITES
  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(saved);

  }, []);

  // LOADING SIMULATION
  useEffect(() => {

    if (normalizedFrom &&
        normalizedTo) {

      setLoading(true);

      const timer =
        setTimeout(() => {

          setLoading(false);

        }, 1500);

      return () =>
        clearTimeout(timer);

    }

  }, [normalizedFrom, normalizedTo]);

  // FILTER DIRECT FLIGHTS
  let filteredFlights =
    flightsData.filter((flight) => {

      return (

        (!normalizedFrom ||
          flight.from === normalizedFrom)

        &&

        (!normalizedTo ||
          flight.to === normalizedTo)

        &&

        (!airlineFilter ||
          flight.airline === airlineFilter)

      );

    });

  // SORT
  if (sortOption === "price") {

    filteredFlights.sort(
      (a, b) =>
        a.price - b.price
    );

  }

  if (sortOption === "rating") {

    filteredFlights.sort(
      (a, b) =>
        b.rating - a.rating
    );

  }

  // GRAPH BUILD
  const buildGraph = () => {

    const graph = {};

    flightsData.forEach((flight) => {

      if (!graph[flight.from]) {

        graph[flight.from] = [];

      }

      graph[flight.from].push({

        city: flight.to,
        price: flight.price

      });

    });

    return graph;

  };

  // DIJKSTRA ALGORITHM
  const findCheapestRoute =
    (start, end) => {

    const graph =
      buildGraph();

    const distances = {};
    const previous = {};
    const visited = new Set();

    cities.forEach(city => {

      distances[city] = Infinity;

    });

    distances[start] = 0;

    while (true) {

      let closestCity = null;
      let minDistance = Infinity;

      for (let city in distances) {

        if (!visited.has(city) &&
            distances[city] < minDistance) {

          minDistance =
            distances[city];

          closestCity =
            city;

        }

      }

      if (!closestCity)
        break;

      if (closestCity === end)
        break;

      visited.add(closestCity);

      const neighbors =
        graph[closestCity] || [];

      neighbors.forEach(neighbor => {

        const newDistance =
          distances[closestCity] +
          neighbor.price;

        if (newDistance <
            distances[neighbor.city]) {

          distances[neighbor.city] =
            newDistance;

          previous[neighbor.city] =
            closestCity;

        }

      });

    }

    // REBUILD PATH
    let path = [];
    let current = end;

    while (current) {

      path.unshift(current);
      current = previous[current];

    }

    if (path[0] !== start)
      return null;

    return {

      path,
      cost: distances[end]

    };

  };

  const cheapestRoute =

    normalizedFrom &&
    normalizedTo

      ? findCheapestRoute(
          normalizedFrom,
          normalizedTo
        )

      : null;

  // SAVE FAVORITE
  const saveFavoriteRoute = () => {

    if (!normalizedFrom ||
        !normalizedTo)
      return;

    const route =
      normalizedFrom +
      " → " +
      normalizedTo;

    if (favorites.includes(route))
      return;

    const updated =
      [...favorites, route];

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );

  };

  // LOAD FAVORITE
  const loadFavoriteRoute = (route) => {

    const parts =
      route.split(" → ");

    setFromCity(parts[0]);
    setToCity(parts[1]);

  };

  return (

    <div className="container">

      <h1>
        Available Flights
      </h1>

      {/* FROM */}

      <input
        list="fromCities"
        placeholder="From City"
        value={fromCity}
        onChange={(e) =>
          setFromCity(e.target.value)
        }
      />

      <datalist id="fromCities">

        {cities.map(
          (city, index) => (

          <option
            key={index}
            value={city}
          />

        ))}

      </datalist>

      {/* TO */}

      <input
        list="toCities"
        placeholder="To City"
        value={toCity}
        onChange={(e) =>
          setToCity(e.target.value)
        }
      />

      <datalist id="toCities">

        {cities.map(
          (city, index) => (

          <option
            key={index}
            value={city}
          />

        ))}

      </datalist>

      {/* SORT */}

      <select
        value={sortOption}
        onChange={(e) =>
          setSortOption(e.target.value)
        }
      >

        <option value="">
          Sort By
        </option>

        <option value="price">
          Price
        </option>

        <option value="rating">
          Rating
        </option>

      </select>

      {/* AIRLINE FILTER */}

      <select
        value={airlineFilter}
        onChange={(e) =>
          setAirlineFilter(e.target.value)
        }
      >

        <option value="">
          All Airlines
        </option>

        {airlines.map(
          (airline, index) => (

          <option
            key={index}
            value={airline}
          >

            {airline}

          </option>

        ))}

      </select>

      {/* BUTTONS */}

      <button
        onClick={() => {

          setFromCity("");
          setToCity("");

        }}
      >

        Clear Search

      </button>

      <button
        onClick={saveFavoriteRoute}
      >

        ⭐ Save Route

      </button>

      {/* FAVORITES */}

      <div className="card">

        <h3>
          Saved Routes
        </h3>

        {favorites.map(
          (route, index) => (

          <button
            key={index}
            onClick={() =>
              loadFavoriteRoute(route)
            }
            style={{
              margin: "5px"
            }}
          >

            {route}

          </button>

        ))}

      </div>

      {/* LOADING */}

      {loading && (

        <div className="card">

          <h3>
            Searching routes...
          </h3>

        </div>

      )}

      {/* DIRECT FLIGHTS */}

      {!loading &&
       filteredFlights.length > 0 ? (

        filteredFlights.map(
          (flight) => (

          <FlightCard
            key={flight.id}
            flight={flight}
          />

        ))

      ) : (

        !loading &&
        cheapestRoute && (

          <div className="card">

            <h3>
              Cheapest Route Found
            </h3>

            <p>

              {cheapestRoute.path.join(
                " → "
              )}

            </p>

            <h4>

              Total Cost: ₹

              {cheapestRoute.cost}

            </h4>

          </div>

        )

      )}

    </div>

  );

}

export default Flights;