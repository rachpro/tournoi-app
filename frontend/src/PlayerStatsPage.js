import React, { useEffect, useState } from 'react';
import { login } from './api';
import axios from 'axios';
import CreatePlayerStats from './CreatePlayerStats';

function PlayerStatsPage() {
    const [stats, setStats] = useState([]);   // ✅ initialisé avec un tableau
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                await login('rachid', 'rachpro226');
                const token = localStorage.getItem('access');
                const res = await axios.get('http://127.0.0.1:8000/api/player-stats/', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                console.log("Réponse API:", res.data);

                // ✅ Vérifie si la réponse est bien un tableau
                if (Array.isArray(res.data)) {
                    setStats(res.data);
                } else if (res.data.results && Array.isArray(res.data.results)) {
                    setStats(res.data.results);
                } else {
                    setStats([]); // fallback si ce n’est pas un tableau
                }
            } catch (err) {
                console.error("Erreur lors du chargement des stats:", err);
                setError("Impossible de charger les statistiques");
            }
        };
        fetchStats();
    }, []);

    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h2>Statistiques des joueurs</h2>

            {/* Formulaire pour ajouter des stats */}
            <CreatePlayerStats onStatsCreated={(newStats) => setStats((prev) => [...prev, newStats])} />

            {/* Tableau des stats */}
            {Array.isArray(stats) && stats.length > 0 ? (
                <table>
                    <thead>
                    <tr>
                        <th>Joueur</th>
                        <th>Match</th>
                        <th>Buts</th>
                        <th>Passes</th>
                        <th>Cartons jaunes</th>
                        <th>Cartons rouges</th>
                    </tr>
                    </thead>
                    <tbody>
                    {stats.map((s) => (
                        <tr key={s.id}>
                            <td data-label="Joueur">{s.player?.name}</td>
                            <td data-label="Match">{s.match?.tournament?.title}</td>
                            <td data-label="Buts">{s.goals}</td>
                            <td data-label="Passes">{s.assists}</td>
                            <td data-label="Cartons jaunes">{s.yellow_cards}</td>
                            <td data-label="Cartons rouges">{s.red_cards}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            ) : (
                <p>Aucune statistique disponible</p>
            )}
        </div>
    );
}

export default PlayerStatsPage;
