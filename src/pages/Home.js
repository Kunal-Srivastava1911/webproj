import React from "react";
import "../styles/App.css";
// Ensure your image is named 'hero-image.jpg' inside the src/assets folder
import heroImage from "../assets/hero-image.jpg"; 

function Home() {
  return (
    <div className="home-main-container">
      {/* Left Column: Welcome and Company Information */}
      <div className="home-text-side">
        <section className="welcome-section">
          <h1>Welcome to SkyBook</h1>
          <p>
            Your gateway to seamless air travel. Book flights easily using our 
            modern reservation system.
          </p>
        </section>

        <section className="about-section">
          <h2>About SkyBook</h2>
          <p>
            Founded in 2026, SkyBook is a travel technology platform (just a project )dedicated 
            to modernizing the flight reservation process. We offer a curated 
            network of global routes and transparent pricing, with a focus on 
            simplicity, reliability, and user-centric design. Our mission is to 
            connect travelers seamlessly to the world.
          </p>
        </section>
      </div>

      {/* Right Column: Display Image */}
      <div className="home-image-side">
        <img 
          src={heroImage} 
          alt="Airplane view from window" 
          className="hero-img" 
        />
      </div>
    </div>
  );
}

export default Home;