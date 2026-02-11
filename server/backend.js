const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connexion à XAMPP MariaDB
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Vide par défaut sur XAMPP
    database: 'kids_activities'
});

db.connect(err => {
    if (err) console.error('Erreur SQL:', err);
    else console.log('Connecté à MariaDB via XAMPP');
});

// Route pour voir le suivi d'un enfant
app.get('/api/suivi/:enfantId', (req, res) => {
    const query = `
        SELECT a.titre, a.categorie, r.avancement_score, r.points_forts, r.axes_amelioration 
        FROM reservations r 
        JOIN activites a ON r.activite_id = a.id 
        WHERE r.enfant_id = ?`;
    
    db.query(query, [req.params.enfantId], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.listen(5000, () => console.log('Serveur API sur le port 5000'));