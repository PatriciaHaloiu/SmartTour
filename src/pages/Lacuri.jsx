import React, { useEffect, useState } from 'react';
import './Cascade.css'; // poti copia in Lacuri.css daca vrei separat

const Lacuri = () => {
  const [lacuri, setLacuri] = useState([]);
  const [selectedLac, setSelectedLac] = useState(null);

  // Incarca datele din fisierul JSON la montarea componentei
  useEffect(() => {
    fetch('/lacuri_si_pesteri.json')
      .then(res => res.json())
      .then(data => setLacuri(data));
  }, []);

  // Seteaza lacul selectat pentru afisare in modal
  const handleCardClick = (lac) => {
    setSelectedLac(lac);
  };

  // Inchide modalul
  const closeModal = () => {
    setSelectedLac(null);
  };

  return (
    <div className="cascade-container">
      <h1 className="cascade-title">Lacuri si pesteri din Romania</h1>

      {/* Afiseaza cardurile cu lacuri/pesteri */}
      <div className="cascade-grid">
        {lacuri.map((lac, index) => {
          const name = lac["Nume obiectiv"];
          const location = lac["Localitate"];
          const image = lac["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="cascade-card" onClick={() => handleCardClick(lac)}>
              <img
                src={image}
                alt={name}
                className="cascade-image"
              />
              <div className="cascade-content">
                <h3 className="cascade-name">{name}</h3>
                <p className="cascade-location">{location}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal cu detalii despre lacul/pestera selectat(a) */}
      {selectedLac && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2>{selectedLac["Nume obiectiv"]}</h2>
            <p><strong>📍 Locatie:</strong> {selectedLac["Localitate"]}</p>
            <p style={{ marginTop: '1rem' }}>{selectedLac["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Lacuri;
