import React from "react";
import { useParams } from "react-router-dom";
import unitati from "../data/unitati_completP.json";
import CardUnitateCazare from "../components/CardUnitateCazare";
import "./Unitati.css";

const normalize = (str) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_]/g, "");

const Unitati = () => {
  const { localitate } = useParams(); 

  const unitatiFiltrate = unitati.filter((u) =>
    normalize(u.localitate || "") === localitate
  );

  return (
    <div className="unitati-container">
      <h1>Unități de cazare în {localitate.replace(/_/g, " ")}</h1>
      <div className="unitati-grid">
        {unitatiFiltrate.length > 0 ? (
          unitatiFiltrate.map((u, idx) => (
            <CardUnitateCazare key={idx} {...u} />
          ))
        ) : (
          <p style={{ marginTop: 20 }}>
            Momentan nu avem date pentru această localitate.
          </p>
        )}
      </div>
    </div>
  );
};

export default Unitati;
