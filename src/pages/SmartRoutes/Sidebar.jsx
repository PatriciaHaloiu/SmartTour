import React, { useState } from "react";
import "./Sidebar.css";
import { predefinedRoutes } from "./trasee";
import { useSmartRecommendations } from "./useSmartRecommendations";

// Lista de categorii disponibile
const categories = ["All", "Sights", "Outdoors", "Restaurants", "Shopping", "Muzeu"];

const Sidebar = ({
  selectedCategory,
  setSelectedCategory,
  selectedPOIs,
  setSelectedPOIs,
  resetRoute,
  setActiveRoute,
}) => {
  // State-uri pentru afisarea sectiunilor extinse
  const [showCategories, setShowCategories] = useState(false);
  const [showPredefinedRoutes, setShowPredefinedRoutes] = useState(false);
  const [showSmartRecs, setShowSmartRecs] = useState(false);

  // Locatie fictiva implicita (fallback)
  const userLocation = { lat: 45.75, lng: 21.23 };

  // Hook pentru recomandari inteligente
  const { recommendations, addRecommendationToRoute } = useSmartRecommendations(
    userLocation,
    selectedPOIs,
    setSelectedPOIs
  );

  // Adauga locatia utilizatorului ca punct de start
  const handleAddCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;

        const userAsPOI = {
          name: "Locația mea",
          lat: latitude,
          lng: longitude,
          category: "User",
          description: "Punctul tău de plecare",
          image: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
        };

        setSelectedPOIs((prev) => [userAsPOI, ...prev]);
      });
    } else {
      alert("Geolocația nu este suportată de acest browser.");
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-scroll">
        <h2>Explorează</h2>

        {/* CATEGORII */}
        <button onClick={() => setShowCategories(!showCategories)}>
          📂 Categorii {showCategories ? "▲" : "▼"}
        </button>
        {showCategories && (
          <>
            {categories.map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveRoute(null); // Deselecteaza orice traseu predefinit
                }}
              >
                {cat}
              </button>
            ))}
          </>
        )}

        {/*  TRASEE PREDEFINITE */}
        <button onClick={() => setShowPredefinedRoutes(!showPredefinedRoutes)}>
          🧭 Trasee predefinite {showPredefinedRoutes ? "▲" : "▼"}
        </button>
        {showPredefinedRoutes && (
          <>
            {predefinedRoutes.map((route) => (
              <button key={route.name} onClick={() => setActiveRoute(route.name)}>
                {route.name}
              </button>
            ))}
          </>
        )}

        {/*  TRASEUL  */}
        <hr />
        <h4>📌 Traseul tău:</h4>
        <ul>
          {selectedPOIs.map((p, i) => (
            <li key={i}>{p.name}</li>
          ))}
        </ul>

        <button onClick={handleAddCurrentLocation}>📍 Începe de la locația mea</button>
        <button onClick={() => localStorage.setItem("savedRoute", JSON.stringify(selectedPOIs))}>
          💾 Salvează traseul
        </button>
        <button onClick={() => setSelectedPOIs((prev) => prev.slice(0, -1))}>
          ↩️ Șterge ultimul punct
        </button>
        <button
          onClick={() => {
            setSelectedPOIs([]);
            setActiveRoute(null);
            if (resetRoute) resetRoute();
          }}
        >
          🪹 Resetează traseul
        </button>

        {/* RECOMANDARI SMART */}
        <hr />
        <button onClick={() => setShowSmartRecs(!showSmartRecs)}>
          💡 Recomandări smart {showSmartRecs ? "▲" : "▼"}
        </button>
        {showSmartRecs && (
          <>
            {recommendations.length === 0 ? (
              <p>Nicio sugestie în apropiere</p>
            ) : (
              recommendations.map((r, i) => (
                <div key={i}>
                  <strong>{r.name}</strong>
                  <button onClick={() => addRecommendationToRoute(r)}>
                    ➕ Adaugă la traseu
                  </button>
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
