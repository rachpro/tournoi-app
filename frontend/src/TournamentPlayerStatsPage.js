import React, { useEffect, useState } from 'react';
import { login, getTournaments } from './api';
import axios from 'axios';

function TournamentPlayerStatsPage() {
    const [tournaments, setTournaments] = useState([]);
    const [selectedTournament, setSelectedTournament] = useState(null);
    const [stats, setStats] = useState([]);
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
        const fetchStats = async () => {
            if (!selectedTournament) return;
            try {
                const token = localStorage.getItem('access');
                const res = await axios.get(`http://127.0.0.1:8000/api/tournaments/${selectedTournament}/player_stats/`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const sorted = res.data.sort((a, b) => {
                    if (a.total_goals !== b.total_goals) return b.total_goals - a.total_goals;
                    return b.total_assists - a.total_assists;
                });

                setStats(sorted);
            } catch (err) {
                console.error("Erreur lors du chargement des stats:", err);
                setError("Impossible de charger les statistiques du tournoi");
            }
        };
        fetchStats();
    }, [selectedTournament]);

    const renderRank = (index) => {
        if (index === 0) return "🥇 1er";
        if (index === 1) return "🥈 2e";
        if (index === 2) return "🥉 3e";
        return `${index + 1}e`;
    };

    return (
        <div>
            <h2>Statistiques par tournoi</h2>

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

            {stats.length > 0 && (
                <table border="1" style={{ marginTop: "20px" }}>
                    <thead>
                    <tr>
                        <th>Rang</th>
                        <th>Joueur</th>
                        <th>Équipe</th>
                        <th>Buts</th>
                        <th>Passes</th>
                        <th>Cartons jaunes</th>
                        <th>Cartons rouges</th>
                    </tr>
                    </thead>
                    <tbody>
                    {stats.map((p, index) => (
                        <tr key={p.player__id}>
                            <td>{renderRank(index)}</td>
                            <td>{p.player__name}</td>
                            <td>{p.player__team__name}</td>
                            <td>{p.total_goals || 0}</td>
                            <td>{p.total_assists || 0}</td>
                            <td>{p.total_yellow || 0}</td>
                            <td>{p.total_red || 0}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TournamentPlayerStatsPage;
