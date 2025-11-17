import React from "react";
import DestCard from "./components/DestCard";

const destinations = [
  {
    name: "Paris, France",
    region: "Europe",
    attraction: "Eiffel Tower",
    why: "I want to experience the art, café culture, and see the city lights from the Eiffel Tower at night.",
  },
  {
    name: "Kyoto, Japan",
    region: "Asia",
    attraction: "Fushimi Inari Shrine & historic temples",
    why: "To walk through the torii gates, attend a tea ceremony, and explore traditional wooden townhouses.",
  },
  {
    name: "Reykjavík / Iceland",
    region: "Europe (Arctic)",
    attraction: "Northern Lights & geothermal landscapes",
    why: "I want to witness the aurora borealis and explore glaciers, waterfalls and volcanic landscapes.",
  },
  {
    name: "Machu Picchu, Peru",
    region: "South America",
    attraction: "Incan citadel & Andean views",
    why: "I’m drawn to the history, hiking the Inca Trail, and panoramic mountain ruins.",
  },
];

const goals = [
  "Visit at least 30 countries over the next 10 years",
  "See the Northern Lights in Iceland or Norway",
  "Try local signature dishes in 20 countries",
  "Learn basic phrases in 5 languages",
];

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>My Dream Destinations</h1>
        <p className="tagline">Exploring the World, One Dream at a Time</p>
      </header>

      <section className="about card">
        <h2>About My Travel Dreams</h2>
        <p>
          I’ve always been curious about new cultures and landscapes. Travel gives me fresh perspectives,
          unforgettable food, and stories to carry forward. Exploring places helps me learn more about
          myself and the world.
        </p>
      </section>

      <section className="destinations card">
        <h2>Destinations</h2>
        <div className="dest-grid">
          {destinations.map((d) => (
            <DestCard key={d.name} dest={d} />
          ))}
        </div>
      </section>

      <section className="goals card">
        <h2>Travel Goals</h2>
        <ol>
          {goals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ol>
      </section>

      <footer className="footer">
        <p>Built with React + Vite • Good luck on your submission!</p>
      </footer>
    </div>
  );
}
