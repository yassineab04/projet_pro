import React, { useState } from 'react';
import './App.css';

// 1. Vos données fixes avec les images et détails
const activities = [
  {
    id: "a1",
    title: "Dessin & Peinture",
    description: "Créativité et imagination",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350",
    location: "Salle peinture",
    date: "2026-02-15",
    price: "15€"
  },
  {
    id: "a2",
    title: "Puzzle & Logique",
    description: "Réflexion et concentration",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1RE6SCWzG8izz0FvbCBAC-632_pmM_dnLSA&s",
    location: "Salle jeux",
    date: "2026-02-16",
    price: "12€"
  },
  {
    id: "a3",
    title: "Musique",
    description: "Découverte des sons",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzLD9KIu0v7DIgeC3qpE3HAerlFZxWkOvieA&s",
    location: "Salle musique",
    date: "2026-02-17",
    price: "18€"
  },
  {
    id: "a4",
    title: "Sport & Mouvement",
    description: "Apprendre en bougeant",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO3oHENlseCVflk9JvQEgbUHwJI9IRlRXeCQ&s",
    location: "Gymnase",
    date: "2026-02-18",
    price: "14€"
  },
  {
    id: "a5",
    title: "Danse",
    description: "Expression corporelle et rythme",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSzRXJT3cs2rNFMqalm-cCw9mDbpydl0YdRQ&s",
    location: "Salle danse",
    date: "2026-02-19",
    price: "16€"
  },
  {
    id: "a6",
    title: "Robotique",
    description: "Découverte de la robotique et programmation",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdAXi1egGma0NezhLslyyG_pZae5vVp0ddaw&s",
    location: "Salle robotique",
    date: "2026-02-20",
    price: "20€"
  }
];

export default function SimpleActivities() {
  const [searchText, setSearchText] = useState('');

  // 2. Filtrage sécurisé basé sur la propriété 'title'
  const filteredActivities = activities.filter(activity => {
    const titre = activity.title || ""; 
    return titre.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div className="container">
      <header>
        <h1 className="header-title">Activités</h1>
        <p>Découvrez nos ateliers créatifs, ludiques et sportifs</p>
      </header>

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Rechercher une activité..." 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="card-grid">
        {filteredActivities.length > 0 ? (
          filteredActivities.map((act) => (
            /* J'ai ajouté overflow: hidden et padding: 0 ici pour que l'image touche les bords */
            <div key={act.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              
              {/* L'image de l'activité */}
              <img 
                src={act.image} 
                alt={act.title} 
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              
              {/* Le reste du contenu avec un padding intérieur */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div className="card-header">
                  <h2 style={{ margin: 0 }}>{act.title}</h2>
                  <span className="card-price" style={{ color: '#6366f1' }}>{act.price}</span>
                </div>
                
                <p className="card-description">{act.description}</p>
                
                <div className="card-meta" style={{ marginTop: 'auto' }}>
                  <span>📅 {act.date}</span>
                  <span>📍 {act.location}</span>
                </div>

                <button className="btn-primary" style={{ marginTop: '1rem' }}>
                  Réserver
                </button>
              </div>

            </div>
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#666' }}>
            Aucune activité ne correspond à votre recherche.
          </p>
        )}
      </div>
    </div>
  );
}