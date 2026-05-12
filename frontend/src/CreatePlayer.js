import React, { useState, useEffect } from 'react';
import { createPlayer, getTeams } from './api';

function CreatePlayer({ onPlayerCreated }) {
    const [playerName, setPlayerName] = useState('');
    const [teamId, setTeamId] = useState('');
    const [teams, setTeams] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const data = await getTeams();
                setTeams(data);
            } catch (err) {
                console.error("Erreur lors du chargement des équipes:", err);
            }
        };
        fetchTeams();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!playerName.trim() || !teamId) return;

        try {
            const newPlayer = await createPlayer(playerName, teamId);
            console.log("Joueur créé:", newPlayer);
            setPlayerName('');
            setTeamId('');
            setError(null);
            if (onPlayerCreated) {
                onPlayerCreated(newPlayer);
            }
        } catch (err) {
            console.error("Erreur lors de la création du joueur:", err);
            setError("Impossible de créer le joueur (vérifie le token JWT ou les permissions)");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nom du joueur"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                />
                <select value={teamId} onChange={(e) => setTeamId(e.target.value)}>
                    <option value="">-- Choisir une équipe --</option>
                    {teams.map((team) => (
                        <option key={team.id} value={team.id}>
                            {team.name}
                        </option>
                    ))}
                </select>
                <button type="submit">Ajouter</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default CreatePlayer;
