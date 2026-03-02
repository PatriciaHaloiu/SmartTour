import React, { useEffect, useState } from 'react';
import './Cascade.css'; // Poti crea Biserici.css separat daca vrei

const Biserici = () => {
  const [biserici, setBiserici] = useState([]);
  const [selectedBiserica, setSelectedBiserica] = useState(null);

  // Incarca datele din fisierul JSON la montarea componentei
  useEffect(() => {
    fetch('/biserici_fortificate.json')
      .then(res => res.json())
      .then(data => setBiserici(data));
  }, []);

  // Seteaza biserica selectata pentru afisare in modal
  const handleCardClick = (biserica) => {
    setSelectedBiserica(biserica);
  };

  // Inchide modalul
  const closeModal = () => {
    setSelectedBiserica(null);
  };

  return (
    <div className="cascade-container">
      <h1 className="cascade-title">Biserici din Romania</h1>

      {/* Afisare carduri cu biserici */}
      <div className="cascade-grid">
        {biserici.map((biserica, index) => {
          const name = biserica["Nume biserica"] || biserica["Localitate"];
          const location = biserica["Localitate"];
          const image = biserica["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="cascade-card" onClick={() => handleCardClick(biserica)}>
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

      {/* Modal cu detalii despre biserica selectata */}
      {selectedBiserica && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2>{selectedBiserica["Nume biserica"]}</h2>
            <p><strong>📍 Locatie:</strong> {selectedBiserica["Localitate"]}</p>
            <p style={{ marginTop: '1rem' }}>{selectedBiserica["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Biserici;
