import React, { useEffect, useState } from "react";
import "./Objectives.css";
import Cascade from "./Cascade";
import Castele from "./Castele";
import Muzee from "./Muzee";
import Lacuri from "./Lacuri";
import Varfuri from "./Varfuri";
import Biserici from "./Biserici";

export default function Objectives() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [counts, setCounts] = useState({
    Castele: 0,
    "Biserici fortificate": 0,
    "Lacuri si pesteri": 0,
    "Varfuri montane": 0,
    Cascade: 0,
    Muzee: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [
          castele,
          biserici,
          lacuri,
          varfuri,
          cascade,
          muzee
        ] = await Promise.all([
          fetch("/castele_romania.json").then(res => res.json()),
          fetch("/biserici_fortificate.json").then(res => res.json()),
          fetch("/lacuri_si_pesteri.json").then(res => res.json()),
          fetch("/varfuri_montane.json").then(res => res.json()),
          fetch("/cascade_romania.json").then(res => res.json()),
          fetch("/muzee_romania.json").then(res => res.json()),
        ]);

        setCounts({
          Castele: castele.length,
          "Biserici fortificate": biserici.length,
          "Lacuri si pesteri": lacuri.length,
          "Varfuri montane": varfuri.length,
          Cascade: cascade.length,
          Muzee: muzee.length,
        });
      } catch (err) {
        console.error("Eroare la incarcarea fisierelor JSON:", err);
      }
    };

    fetchCounts();
  }, []);

  const renderCategoryComponent = () => {
    switch (activeCategory) {
      case "Cascade":
        return <Cascade />;
      case "Castele":
        return <Castele />;
      case "Muzee":
        return <Muzee />;
      case "Biserici fortificate":
        return <Biserici />;
      case "Lacuri si pesteri":
        return <Lacuri />;
      case "Varfuri montane":
        return <Varfuri />;
      default:
        return null;
    }
  };

  return (
    <div className="objectives-page">
      {/* Hero section */}
      <section className="hero-section">
        <div className="hero-box">
          <div className="hero-image-wrapper">
            <img
              src={require("../assets/home.jpg")}
              alt="Castelul Corvinilor"
              className="hero-image"
            />
          </div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Lucruri de facut in Romania</h1>
        </div>
      </section>

      {/* Categories section */}
      <section className="categories-container">
        <h2>Exploreaza experiente populare</h2>
        <p>
          Vezi ce le place altor calatori sa faca, bazat pe recenzii si numar de rezervari.
        </p>

        <div className="categories-buttons">
          {Object.entries(counts).map(([name, count], index) => (
            <button
              key={index}
              className={`category-button ${activeCategory === name ? "active" : ""}`}
              onClick={() => setActiveCategory(name)}
            >
              <span>{name}</span>
              <span>({count})</span>
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic content section */}
      <section className="dynamic-section">
        {renderCategoryComponent()}
      </section>
    </div>
  );
}
