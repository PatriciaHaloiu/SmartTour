import React from 'react';
import './ListaLocalitati.css';

const ListaLocalitati = ({ localitati, judet }) => {
  // Daca lista este goala sau nedefinita, nu afisa nimic
  if (!localitati || localitati.length === 0) return null;

  return (
    <div className="localitati-container">
      <h3>Localitati in judetul {judet}:</h3>

      {/* Afiseaza localitatile ca linkuri externe */}
      <div className="localitati-scroll">
        {localitati.map((loc, index) => (
          <a
            key={index}
            className="localitate-badge"
            href={loc.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {loc.nume} ({loc.unitati})
          </a>
        ))}
      </div>
    </div>
  );
};

export default ListaLocalitati;
