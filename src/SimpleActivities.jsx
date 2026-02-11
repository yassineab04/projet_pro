import React, { useState } from 'react';

// 1. Nos données de test (remplaceront l'appel API pour l'instant)
const fakeActivities = [
  { id: 1, title: "Atelier Peinture", category: "Culturelle", age: "6-10 ans" },
  { id: 2, title: "Découverte de la robotique", category: "Éducative", age: "10-15 ans" },
  { id: 3, title: "Créer son petit stand de limonade", category: "Entrepreneuriale", age: "8-12 ans" }
];

export default function SimpleActivities() {
  // 2. La mémoire du composant (l'état)
  const [searchText, setSearchText] = useState('');

  // 3. La logique de filtrage
  const filteredActivities = fakeActivities.filter(activity => {
    // Si la barre de recherche est vide, on garde tout.
    // Sinon, on regarde si le titre contient le texte tapé (en ignorant les majuscules).
    return activity.title.toLowerCase().includes(searchText.toLowerCase());
  });

  // 4. L'interface (ce qui s'affiche à l'écran)
  return (
    <div className="p-8 max-w-4xl mx-auto bg-slate-50 min-h-screen">
      
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Nos Activités</h1>

      {/* La barre de recherche */}
      <div className="mb-8">
        <input 
          type="text" 
          placeholder="Rechercher une activité..." 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full p-3 border border-slate-300 rounded-lg shadow-sm"
        />
      </div>

      {/* La liste des résultats */}
      <div className="grid sm:grid-cols-2 gap-4">
        {filteredActivities.length > 0 ? (
          filteredActivities.map((activity) => (
            <div key={activity.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-semibold text-slate-800 mb-2">{activity.title}</h2>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-md">
                  {activity.category}
                </span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-sm rounded-md">
                  {activity.age}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-slate-500">Aucune activité trouvée avec ce nom.</p>
        )}
      </div>

    </div>
  );
}