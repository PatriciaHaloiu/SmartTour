import React, { useState, useEffect } from 'react';
import './RomaniaMap.css';
import { ReactComponent as HartaRomania } from '../assets/ro.svg';

const RomaniaMap = ({ onCountyClick }) => {
  // State pentru judetul selectat
  const [selectedCounty, setSelectedCounty] = useState(null);

  // Functie apelata cand se face click pe un judet din harta SVG
  const handleClick = (e) => {
    const countyId = e.target.id;       // Se preia ID-ul judetului (ex: "BV", "CJ", etc.)
    setSelectedCounty(countyId);        // Se seteaza ca judet selectat
    onCountyClick(countyId);            // Se trimite catre componenta parinte
  };

  // Efect pentru colorarea dinamica a judetelor selectate
  useEffect(() => {
    const paths = document.querySelectorAll('.svg-map path'); // Selecteaza toate path-urile SVG

    paths.forEach((path) => {
      if (path.id) {
        // Coloreaza judetul selectat diferit de celelalte
        path.style.fill = path.id === selectedCounty ? '#38a169' : '#4a7c59';
        path.style.cursor = 'pointer'; // Seteaza cursor pointer pentru interactiune
      }
    });
  }, [selectedCounty]);

  return (
    <div className="romania-map-wrapper">
      <div className="romania-map">
        {/* SVG-ul interactiv cu harta Romaniei */}
        <HartaRomania className="svg-map" onClick={handleClick} />
      </div>
    </div>
  );
};

export default RomaniaMap;
