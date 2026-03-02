import React, { useEffect, useRef, useState } from "react";
import Sidebar from "./Sidebar";
import MapContainer from "./MapContainer";
import { pois } from "./trasee";
import "./Smart.css";

function SmartRoutes() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPOIs, setSelectedPOIs] = useState([]);
  const [activeRoute, setActiveRoute] = useState(null);
  const resetRouteRef = useRef(null);

  // La incarcare: verifica daca exista traseu din URL sau localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const routeParam = params.get("route");

    if (routeParam) {
      // Daca exista parametru in URL, extrage punctele de interes
      const names = routeParam.split(",").map(decodeURIComponent);
      const matchedPOIs = names
        .map((name) => pois.find((p) => p.name === name))
        .filter(Boolean);

      if (matchedPOIs.length) {
        setSelectedPOIs(matchedPOIs);
      }
    } else {
      // Daca nu exista in URL, verifica daca exista in localStorage
      const saved = localStorage.getItem("savedRoute");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setSelectedPOIs(parsed);
          }
        } catch (err) {
          console.error("Eroare la citirea traseului salvat:", err);
        }
      }
    }
  }, []);

  return (
    <div className="app">
      <Sidebar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedPOIs={selectedPOIs}
        setSelectedPOIs={setSelectedPOIs}
        resetRoute={() => resetRouteRef.current?.()}
        setActiveRoute={setActiveRoute}
      />

      <MapContainer
        selectedCategory={selectedCategory}
        selectedPOIs={selectedPOIs}
        setSelectedPOIs={setSelectedPOIs}
        onResetRoute={(fn) => (resetRouteRef.current = fn)}
        activeRoute={activeRoute}
      />
    </div>
  );
}

export default SmartRoutes;
