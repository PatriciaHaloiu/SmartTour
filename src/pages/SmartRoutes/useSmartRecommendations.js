// useSmartRecommendations.js
import { useEffect, useState } from "react";
import { pois } from "./trasee";

// Functie pentru calcularea distantei dintre doua puncte geografice (Haversine)
const getDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 6371; // Raza Pamantului in kilometri
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Hook care returneaza puncte de interes apropiate si o functie de adaugare
export const useSmartRecommendations = (
  userLocation,
  selectedPOIs,
  setSelectedPOIs
) => {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (!userLocation) return;

    // Filtrare POI-uri aflate in apropiere (sub 1.5km) si care nu sunt deja selectate
    const nearbyPOIs = pois.filter((poi) => {
      const dist = getDistance(
        userLocation.lat,
        userLocation.lng,
        poi.lat,
        poi.lng
      );
      return dist < 1.5 && !selectedPOIs.find((p) => p.name === poi.name);
    });

    setRecommendations(nearbyPOIs);
  }, [userLocation, selectedPOIs]);

  // Adauga un POI recomandat in traseu
  const addRecommendationToRoute = (poi) => {
    setSelectedPOIs((prev) => [...prev, poi]);
  };

  return { recommendations, addRecommendationToRoute };
};
