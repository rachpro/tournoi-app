import React, { useEffect, useState } from 'react';
import { login, getPlayers } from './api';
import CreatePlayer from './CreatePlayer';

function PlayersPage() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 🔹 Connexion avec ton superuser
                await login('admin', 'ton_mot_de_passe');

                // 🔹 Récupération des joueurs
                const data = await getPlayers();
                console.log("Joueurs récupérés:", data);
                setPlayers(data);
            } catch (err) {
                console.error("Erreur lors du chargement des joueurs:", err);
                setError("Impossible de charger les joueurs");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handlePlayerCreated = (newPlayer) => {
        console.log("Nouveau joueur ajouté:", newPlayer);
        setPlayers((prevPlayers) => [...prevPlayers, newPlayer]);
    };

    if (loading) return <p>Chargement des joueurs...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Liste des joueurs</h1>
            <CreatePlayer onPlayerCreated={handlePlayerCreated} />
            <ul>
                {players.map((player) => (
                    <li key={player.id}>
                        {player.name} — {player.team ? player.team.name : "Sans équipe"}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PlayersPage;
