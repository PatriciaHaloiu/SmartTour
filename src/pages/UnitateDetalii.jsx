import React from "react";
import { useParams } from "react-router-dom";
import unitati from "../data/unitati_complet.json";

const UnitateDetalii = () => {
  const { id } = useParams(); // primim indexul
  const unitate = unitati[id];

  if (!unitate) return <p>Unitatea nu a fost găsită.</p>;

  return (
    <div className="detalii-container">
      <h1>{unitate.nume}</h1>
      <p><strong>Localizare:</strong> {unitate.localizare}</p>
      {unitate.imagine && <img src={unitate.imagine} alt={unitate.nume} className="detalii-img" />}
      {unitate.scor && <p><strong>Scor:</strong> {unitate.scor}</p>}
      <p><strong>Descriere:</strong> {unitate.descriere}</p>
      <a href={unitate.link} target="_blank" rel="noreferrer">Vezi pe TuristInfo.ro</a>
    </div>
  );
};

export default UnitateDetalii;
