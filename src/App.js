import { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import SearchForm from "./components/SearchForm";
import MapView from "./components/MapView";

function App() {
  const [user, setUser] = useState(null);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => alert("Location access denied")
    );
  }, []);

  if (!user) {
    return <Login onLogin={(email) => setUser(email)} />;
  }

  const mockPlaces = [
    { name: "Cafe Coffee Day", rating: 4.2, status: "Open" },
    { name: "Urban Bistro", rating: 4.5, status: "Open" },
    { name: "Green Park Restaurant", rating: 4.0, status: "Closed" },
    { name: "River View Cafe", rating: 4.6, status: "Open" },
  ];

  return (
    <div className="app">
      {/* HERO */}
      <header className="hero">
        <nav className="navbar">
          <div className="logo">📍 SmartNearby</div>
          <button className="logout-btn" onClick={() => setUser(null)}>
            Logout
          </button>
        </nav>

        <div className="hero-content">
          <h1>
            Discover <span>Perfect Places</span> Around You
          </h1>
          <p>Personalized recommendations based on your mood & budget</p>
        </div>
      </header>

      {/* SEARCH */}
      <section className="search-wrapper">
        <SearchForm />
      </section>

      {/* MAP */}
      {location && (
        <section className="map-wrapper">
          <MapView location={location} />
        </section>
      )}

      {/* RESULTS */}
      <section className="results">
        <h2>Recommended Places</h2>

        <div className="cards">
          {mockPlaces.map((place, index) => (
            <div className="card" key={index}>
              <h3>{place.name}</h3>
              <p>⭐ Rating: {place.rating}</p>
              <p
                className={
                  place.status === "Open" ? "status open" : "status closed"
                }
              >
                {place.status}
              </p>
              <button className="card-btn">View Details</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
