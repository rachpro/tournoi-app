import React, { useEffect, useState } from 'react';
import { login, getTournaments } from './api';
import axios from 'axios';

function TournamentAwardsPage() {
    const [tournaments, setTournaments] = useState([]);
    const [selectedTournament, setSelectedTournament] = useState(null);
    const [awards, setAwards] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTournaments = async () => {
            try {
                await login('rachid', 'rachpro226');
                const data = await getTournaments();
                setTournaments(data);
            } catch (err) {
                console.error("Erreur lors du chargement des tournois:", err);
                setError("Impossible de charger les tournois");
            }
        };
        fetchTournaments();
    }, []);

    useEffect(() => {
        const fetchAwards = async () => {
            if (!selectedTournament) return;
            try {
                const token = localStorage.getItem('access');
                const res = await axios.get(`http://127.0.0.1:8000/api/tournaments/${selectedTournament}/awards/`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setAwards(res.data);
            } catch (err) {
                console.error("Erreur lors du chargement des récompenses:", err);
                setError("Impossible de charger les récompenses");
            }
        };
        fetchAwards();
    }, [selectedTournament]);

    return (
        <div>
            <h2>Récompenses du tournoi</h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <label>
                Choisir un tournoi :
                <select
                    value={selectedTournament || ""}
                    onChange={(e) => setSelectedTournament(e.target.value)}
                >
                    <option value="">-- Sélectionner --</option>
                    {tournaments.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.title}
                        </option>
                    ))}
                </select>
            </label>

            {awards && (
                <div style={{ marginTop: "20px" }}>
                    <h3>🏆 Récompenses attribuées</h3>
                    <ul>
                        <li><strong>Meilleur buteur :</strong> {awards["Meilleur buteur"].joueur} ({awards["Meilleur buteur"].équipe}) – {awards["Meilleur buteur"].buts} buts</li>
                        <li><strong>Meilleur passeur :</strong> {awards["Meilleur passeur"].joueur} ({awards["Meilleur passeur"].équipe}) – {awards["Meilleur passeur"].passes} passes</li>
                        <li><strong>Fair-play :</strong> {awards["Fair-play"].joueur} ({awards["Fair-play"].équipe}) – {awards["Fair-play"].cartons} cartons</li>
                        <li><strong>Meilleur joueur :</strong> {awards["Meilleur joueur"].joueur} ({awards["Meilleur joueur"].équipe}) – Score combiné {awards["Meilleur joueur"].score_combiné}</li>
                        <li><strong>Meilleure défense :</strong> {awards["Meilleure défense"].équipe} – {awards["Meilleure défense"].buts_encaissés} buts encaissés</li>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default TournamentAwardsPage;
