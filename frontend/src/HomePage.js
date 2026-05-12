import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <div className="home-page">
            <h2>Bienvenue sur Tournoi Manager 🎉</h2>
            <p>
                Gérez vos <strong>joueurs</strong>, <strong>équipes</strong>,
                <strong>tournois</strong>, <strong>matchs</strong> et <strong>statistiques</strong> facilement.
            </p>

            {/* Bouton Commencer */}
            <Link to="/players">
                <button className="start-button">Commencer</button>
            </Link>

            {/* Lien vers la page de connexion */}
            <p style={{ marginTop: "20px" }}>
                <Link to="/login">Se connecter / Créer un compte</Link>
            </p>
        </div>
    );
}

export default HomePage;
