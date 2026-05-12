import React, { useEffect, useState } from 'react';
import { login } from './api';
import axios from 'axios';

function PlayerRankingPage() {
    const [ranking, setRanking] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRanking = async () => {
            try {
                await login('rachid', 'rachpro226');
                const token = localStorage.getItem('access');
                const res = await axios.get('http://127.0.0.1:8000/api/players/stats/', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                // 🔹 tri côté frontend (par buts puis passes)
                const sorted = res.data.sort((a, b) => {
                    if (a.total_goals !== b.total_goals) return b.total_goals - a.total_goals;
                    return b.total_assists - a.total_assists;
                });

                setRanking(sorted);
            } catch (err) {
                console.error("Erreur lors du chargement du classement des joueurs:", err);
                setError("Impossible de charger le classement des joueurs");
            }
        };
        fetchRanking();
    }, []);

    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h2>Classement des joueurs</h2>
            <table border="1">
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
                {ranking.map((p, index) => (
                    <tr key={p.player__id}>
                        <td>
                            {index === 0 ? "🥇 1er" :
                                index === 1 ? "🥈 2e" :
                                    index === 2 ? "🥉 3e" :
                                        `${index + 1}e`}
                        </td>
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
        </div>
    );
}

export default PlayerRankingPage;
