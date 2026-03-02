import React from "react";
import "./CardUnitateCazare.css";

// Componenta pentru afisarea unei unitati de cazare sub forma de card
const CardUnitateCazare = ({ nume, localizare, link }) => {
  return (
    // Cand cardul este apasat, se deschide linkul intr-un tab nou
    <div className="card-cazare" onClick={() => window.open(link, "_blank")}>
      
      {/* Placeholder pentru imagine - se poate inlocui ulterior cu o imagine reala */}
      <div className="card-image">Imagine indisponibila</div>
      
      {/* Continutul text al cardului */}
      <div className="card-content">
        <h3>{nume}</h3>               {/* Numele unitatii de cazare */}
        <p>{localizare}</p>          {/* Localizarea (oras, zona etc.) */}
        <span className="detalii-link">Vezi detalii →</span> {/* Link vizual pentru detalii */}
      </div>
    </div>
  );
};

export default CardUnitateCazare;
