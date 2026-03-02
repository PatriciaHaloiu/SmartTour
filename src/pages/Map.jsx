import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';

import 'mapbox-gl/dist/mapbox-gl.css';
import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';

// Tokenul de acces Mapbox
mapboxgl.accessToken = ' ';

const Map = () => {
  const mapContainer = useRef(null);

  useEffect(() => {
    // Initializare harta
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [21.23, 45.75], // Pozitie implicita (Timisoara)
      zoom: 13,
    });

    // Adauga controlul pentru directii (rutare)
    const directions = new MapboxDirections({
      accessToken: mapboxgl.accessToken,
      unit: 'metric',
      profile: 'mapbox/driving',
    });

    map.addControl(directions, 'top-left');

    // Incearca sa obtina locatia curenta a utilizatorului
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userCoords = [position.coords.longitude, position.coords.latitude];

        // Adauga un marker pe locatia utilizatorului
        new mapboxgl.Marker({ color: 'red' }).setLngLat(userCoords).addTo(map);

        // Centreaza harta pe locatia utilizatorului
        map.setCenter(userCoords);
      },
      () => {
        // Daca nu se poate obtine locatia, pastreaza pozitia implicita
        map.setCenter([21.23, 45.75]);
      },
      { enableHighAccuracy: true }
    );
  }, []);

  return (
    <div style={{ height: 'calc(100vh - 80px)', width: '100%' }}>
      <div ref={mapContainer} style={{ height: '100%', width: '100%' }} />
    </div>
  );
};

export default Map;
