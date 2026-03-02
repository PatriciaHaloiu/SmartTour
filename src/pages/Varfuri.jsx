import React, { useEffect, useState } from 'react';
import './Cascade.css'; // folosește același CSS dacă vrei

const Varfuri = () => {
  const [vrfuri, setVrfuri] = useState([]);
  const [selectedVrf, setSelectedVrf] = useState(null);

  useEffect(() => {
    fetch('/varfuri_montane.json')
      .then(res => res.json())
      .then(data => setVrfuri(data));
  }, []);

  const handleCardClick = (vrf) => {
    setSelectedVrf(vrf);
  };

  const closeModal = () => {
    setSelectedVrf(null);
  };

  return (
    <div className="cascade-container">
      <h1 className="cascade-title">Vârfuri montane din România</h1>

      <div className="cascade-grid">
        {vrfuri.map((vrf, index) => {
          const name = vrf["Nume obiectiv"];
          const location = vrf["Masiv"];
          const image = vrf["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="cascade-card" onClick={() => handleCardClick(vrf)}>
              <img src={image} alt={name} className="cascade-image" />
              <div className="cascade-content">
                <h3 className="cascade-name">{name}</h3>
                <p className="cascade-location">{location}</p>
              </div>
            </div>
          );
        })}
      </div>

      {selectedVrf && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2>{selectedVrf["Nume obiectiv"]}</h2>
            <p><strong>📍 Masiv:</strong> {selectedVrf["Masiv"]}</p>
            <p><strong>🗻 Altitudine:</strong> {selectedVrf["Altitudine"]}</p>
            <p><strong>📍 Județ:</strong> {selectedVrf["Județ"]}</p>
            <p style={{ marginTop: '1rem' }}>{selectedVrf["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Varfuri;
