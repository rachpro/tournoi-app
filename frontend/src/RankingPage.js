import React, { useEffect, useState } from 'react';
import { login, getTournaments } from './api';
import axios from 'axios';

function RankingPage() {
    const [tournaments, setTournaments] = useState([]);
    const [selectedTournament, setSelectedTournament] = useState(null);
    const [ranking, setRanking] = useState([]);
    const [error, setError] = useState(null);

    // Charger la liste des tournois
    useEffect(() => {
        const fetchTournaments = async () => {
            try {
                await login('rachid', 'rachpro226'); // 🔹 tes identifiants
                const data = await getTournaments();
                setTournaments(data);
            } catch (err) {
                console.error("Erreur lors du chargement des tournois:", err);
                setError("Impossible de charger les tournois");
            }
        };
        fetchTournaments();
    }, []);

    // Charger le classement du tournoi sélectionné
    useEffect(() => {
        const fetchRanking = async () => {
            if (!selectedTournament) return;
            try {
                const token = localStorage.getItem('access');
                const res = await axios.get(`http://127.0.0.1:8000/api/tournaments/${selectedTournament}/ranking/`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                // 🔹 Tri automatique côté frontend
                const sorted = res.data.sort((a, b) => {
                    if (a.points !== b.points) return b.points - a.points; // points
                    if (a.goal_diff !== b.goal_diff) return b.goal_diff - a.goal_diff; // différence de buts
                    return b.goals_for - a.goals_for; // buts marqués
                });

                setRanking(sorted);
            } catch (err) {
                console.error("Erreur lors du chargement du classement:", err);
                setError("Impossible de charger le classement");
            }
        };
        fetchRanking();
    }, [selectedTournament]);

    // Fonction pour afficher le rang avec médailles
    const renderRank = (index) => {
        if (index === 0) return "🥇 1er";
        if (index === 1) return "🥈 2e";
        if (index === 2) return "🥉 3e";
        return `${index + 1}e`;
    };

    return (
        <div>
            <h2>Classement des tournois</h2>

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

            {ranking.length > 0 && (
                <table border="1" style={{ marginTop: "20px" }}>
                    <thead>
                    <tr>
                        <th>Rang</th>
                        <th>Équipe</th>
                        <th>Points</th>
                        <th>Victoires</th>
                        <th>Nuls</th>
                        <th>Défaites</th>
                        <th>Buts pour</th>
                        <th>Buts contre</th>
                        <th>Différence</th>
                    </tr>
                    </thead>
                    <tbody>
                    {ranking.map((team, index) => (
                        <tr key={index}>
                            <td>{renderRank(index)}</td>
                            <td>{team.team}</td>
                            <td>{team.points}</td>
                            <td>{team.wins}</td>
                            <td>{team.draws}</td>
                            <td>{team.losses}</td>
                            <td>{team.goals_for}</td>
                            <td>{team.goals_against}</td>
                            <td>{team.goal_diff}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default RankingPage;
