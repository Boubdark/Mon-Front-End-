import React from 'react';

// props : trajets = liste de tous les trajets
// chauffeurConnecte = nom du chauffeur actuellement connecté
function ChauffeurDashboard({ trajets = [], chauffeurConnecte }) {

  // Filtrer les trajets assignés à ce chauffeur
  const trajetsAssignes = trajets.filter(t => t.chauffeur === chauffeurConnecte);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        Dashboard Chauffeur
      </h1>

      {trajetsAssignes.length === 0 ? (
        <p style={{ color: '#777', textAlign: 'center' }}>
          Aucun trajet assigné pour le moment.
        </p>
      ) : (
        trajetsAssignes.map((t, i) => (
          <div key={i} style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            marginBottom: '20px'
          }}>
            <h2 style={{ color: '#007bff', marginBottom: '10px' }}>
              {t.depart} → {t.arrivee} ({t.date})
            </h2>
            <p style={{ marginBottom: '5px' }}>
              Places totales : {t.placesTotal} | Places réservées : {t.placesReservees} | Restantes : {t.placesTotal - t.placesReservees}
            </p>

            <h3 style={{ marginTop: '15px', color: '#555' }}>Passagers</h3>
            {t.passagers.length === 0 ? (
              <p style={{ color: '#777' }}>Aucun passager pour le moment.</p>
            ) : (
              <ul>
                {t.passagers.map((p, index) => (
                  <li key={index}>
                    {p.nom} | {p.nbPlaces} place(s) réservée(s)
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ChauffeurDashboard;
