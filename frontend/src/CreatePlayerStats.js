import React, { useState } from 'react';
import axios from 'axios';

function CreatePlayerStats({ onStatsCreated }) {
    const [playerId, setPlayerId] = useState('');
    const [matchId, setMatchId] = useState('');
    const [goals, setGoals] = useState(0);
    const [assists, setAssists] = useState(0);
    const [yellowCards, setYellowCards] = useState(0);
    const [redCards, setRedCards] = useState(0);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('access');
            const res = await axios.post(
                'http://127.0.0.1:8000/api/player-stats/',
                {
                    player: playerId,
                    match: matchId,
                    goals,
                    assists,
                    yellow_cards: yellowCards,
                    red_cards: redCards,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            // ✅ Ajoute la nouvelle stat dans la liste
            if (onStatsCreated) {
                onStatsCreated(res.data);
            }

            // Réinitialiser le formulaire
            setPlayerId('');
            setMatchId('');
            setGoals(0);
            setAssists(0);
            setYellowCards(0);
            setRedCards(0);
            setError(null);
        } catch (err) {
            console.error('Erreur lors de la création des stats:', err);
            setError("Impossible d'ajouter les statistiques");
        }
    };

    return (
        <div style={{ marginBottom: '20px' }}>
            <h3>Ajouter des statistiques</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Joueur ID :</label>
                    <input
                        type="text"
                        value={playerId}
                        onChange={(e) => setPlayerId(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Match ID :</label>
                    <input
                        type="text"
                        value={matchId}
                        onChange={(e) => setMatchId(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Buts :</label>
                    <input
                        type="number"
                        value={goals}
                        onChange={(e) => setGoals(Number(e.target.value))}
                    />
                </div>
                <div>
                    <label>Passes :</label>
                    <input
                        type="number"
                        value={assists}
                        onChange={(e) => setAssists(Number(e.target.value))}
                    />
                </div>
                <div>
                    <label>Cartons jaunes :</label>
                    <input
                        type="number"
                        value={yellowCards}
                        onChange={(e) => setYellowCards(Number(e.target.value))}
                    />
                </div>
                <div>
                    <label>Cartons rouges :</label>
                    <input
                        type="number"
                        value={redCards}
                        onChange={(e) => setRedCards(Number(e.target.value))}
                    />
                </div>
                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
}

export default CreatePlayerStats;
