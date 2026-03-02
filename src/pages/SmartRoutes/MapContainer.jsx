import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { pois, predefinedRoutes } from "./trasee"; 
import "./MapContainer.css";

// Token pentru acces Mapbox
mapboxgl.accessToken = " ";

const MapContainer = ({
  selectedCategory,
  selectedPOIs,
  setSelectedPOIs,
  mapRef,
  onResetRoute,
  activeRoute,
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markersRef = useRef([]);

  // Initializare harta si pozitie utilizator
  useEffect(() => {
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [23.59, 46.77], // Centru implicit (Cluj)
      zoom: 12,
    });

    if (mapRef) {
      mapRef.current = map.current;
    }

    // Preia pozitia utilizatorului si seteaza pe harta
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const userLoc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };

        new mapboxgl.Marker({ color: "red" })
          .setLngLat([userLoc.lng, userLoc.lat])
          .setPopup(new mapboxgl.Popup().setText("Locatia mea"))
          .addTo(map.current);

        map.current.setCenter([userLoc.lng, userLoc.lat]);

        setSelectedPOIs((prev) => {
          const exists = prev.some((p) => p.name === "Locatia mea");
          if (exists) return prev;

          return [
            {
              name: "Locatia mea",
              lat: userLoc.lat,
              lng: userLoc.lng,
              category: "User",
              description: "Punctul tau de plecare",
              image: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
            },
            ...prev,
          ];
        });
      });
    }
  }, [mapRef, setSelectedPOIs]);

  // Functie pentru resetarea traseului (din exterior)
  const resetRoute = () => {
    if (map.current.getSource("route")) {
      map.current.removeLayer("route");
      map.current.removeSource("route");
    }
  };

  // Leaga functia de resetare la prop-ul onResetRoute
  useEffect(() => {
    if (onResetRoute) {
      onResetRoute(() => resetRoute());
    }
  }, [onResetRoute]);

  // Afisare markere pentru punctele de interes (POIs)
  useEffect(() => {
    if (!map.current) return;

    const updateMarkers = () => {
      // Sterge markerele existente
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      // Filtreaza POI-urile in functie de categorie
      const filtered = pois.filter(
        (p) => selectedCategory === "All" || p.category === selectedCategory
      );

      // Creeaza si afiseaza markerele
      filtered.forEach((poi) => {
        const el = document.createElement("div");
        el.className = "poi-marker";
        el.style.width = "20px";
        el.style.height = "20px";
        el.style.borderRadius = "50%";
        el.style.backgroundColor = "#0074D9";
        el.style.cursor = "pointer";

        const marker = new mapboxgl.Marker(el)
          .setLngLat([poi.lng, poi.lat])
          .setPopup(
            new mapboxgl.Popup().setHTML(`
              <div style="max-width: 250px;">
                <img src="${poi.image}" alt="${poi.name}" style="width: 100%; height: auto; border-radius: 8px; margin-bottom: 8px;" />
                <strong>${poi.name}</strong>
                <p style="margin: 4px 0;">${poi.description}</p>
              </div>
            `)
          )
          .addTo(map.current);

        // Adauga POI-ul in traseu la click
        el.addEventListener("click", () => {
          setSelectedPOIs((prev) => [...prev, poi]);
        });

        markersRef.current.push(marker);
      });
    };

    if (!map.current.isStyleLoaded()) {
      map.current.once("style.load", updateMarkers);
    } else {
      updateMarkers();
    }
  }, [selectedCategory, setSelectedPOIs]);

  // Genereaza traseul optimizat folosind Mapbox Directions API
  useEffect(() => {
    if (selectedPOIs.length < 2) return;

    const fetchOptimizedRoute = async () => {
      const coordinates = selectedPOIs.map((p) => [p.lng, p.lat]);
      const coordsString = coordinates.map((c) => `${c[0]},${c[1]}`).join(";");

      const url = `https://api.mapbox.com/optimized-trips/v1/mapbox/driving/${coordsString}?geometries=geojson&overview=full&roundtrip=false&source=first&destination=last&access_token=${mapboxgl.accessToken}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!data.trips || data.trips.length === 0) return;
      const trip = data.trips[0];

      // Daca exista deja traseu, se actualizeaza
      if (map.current.getSource("route")) {
        map.current.getSource("route").setData({
          type: "Feature",
          geometry: trip.geometry,
        });
      } else {
        // Altfel, se adauga sursa si stratul pentru traseu
        map.current.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            geometry: trip.geometry,
          },
        });

        map.current.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": "#2ecc71", "line-width": 4 },
        });
      }

      // Afiseaza popup cu durata si distanta traseului
      const durationMin = Math.round(trip.duration / 60);
      const km = (trip.distance / 1000).toFixed(1);

      new mapboxgl.Popup()
        .setLngLat(coordinates[0])
        .setHTML(`
          <strong>Traseu optimizat</strong><br/>
          <strong>Durata:</strong> ${durationMin} min<br/>
          <strong>Distanta:</strong> ${km} km
        `)
        .addTo(map.current);
    };

    fetchOptimizedRoute();
  }, [selectedPOIs]);

  // Activeaza traseele predefinite (din meniul de selectie)
  useEffect(() => {
    if (!activeRoute) return;

    const route = predefinedRoutes.find((r) => r.name === activeRoute);
    if (!route) return;

    // Se extrag POI-urile corespunzatoare traseului activ
    const matched = pois.filter((p) => route.pois.includes(p.name));
    setSelectedPOIs(matched);
  }, [activeRoute, setSelectedPOIs]);

  return (
    <div
      ref={mapContainer}
      className="map-container"
      style={{ height: "100vh", width: "100%" }}
    />
  );
};

export default MapContainer;
