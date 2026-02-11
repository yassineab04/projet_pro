import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activites, setActivites] = useState([]);
  const enfantId = 1; // On teste avec l'enfant ID 1 inséré en SQL

  useEffect(() => {
    fetch(`http://localhost:5000/api/suivi/${enfantId}`)
      .then(res => res.json())
      .then(data => setActivites(data))
      .catch(err => console.error("Erreur API:", err));
  }, []);

  return (
    <div className="container">
      <header>
        <h1 className="header-title">Plateforme Éducative</h1>
        <p>Suivi de progression de l'enfant</p>
      </header>

      {activites.length > 0 ? (
        activites.map((act, index) => (
          <div key={index} className="card">
            <span style={{color: '#888', fontWeight: 'bold'}}>{act.categorie}</span>
            <h2>{act.titre}</h2>
            
            <p>Objectifs atteints : {act.avancement_score}%</p>
            <div className="progress-bg">
              <div className="progress-bar" style={{ width: `${act.avancement_score}%` }}></div>
            </div>

            <div className="grid-feedback">
              <div className="box box-green">
                <strong>💪 Points Forts</strong>
                <p>{act.points_forts}</p>
              </div>
              <div className="box box-yellow">
                <strong>🎯 Axes d'amélioration</strong>
                <p>{act.axes_amelioration}</p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>Chargement des données ou aucune activité trouvée...</p>
      )}
    </div>
  );
}

export default App;