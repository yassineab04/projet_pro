import React from 'react';
import SimpleActivities from './SimpleActivities'; // Importation de ta page d'activités
import './App.css'; // Importation des styles pour le centrage

function App() {
  return (
    /* La classe 'app-container' ici travaille avec le CSS (#root) 
       que nous avons corrigé pour forcer le contenu au milieu.
    */
    <div className="app-container">
      <SimpleActivities />
    </div>
  );
}

// La fonction d'exportation indispensable pour que main.jsx puisse lancer l'app
export default App;