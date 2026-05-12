import React, { useEffect, useState } from 'react';
import { login, getTeams } from './api';
import CreateTeam from './CreateTeam';

function TeamsPage() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Charger les équipes au démarrage
    useEffect(() => {
        const fetchData = async () => {
            try {
                // 🔹 Connexion avec ton superuser (remplace par tes identifiants)
                await login('rachid', 'rachpro226');

                // 🔹 Récupération des équipes
                const data = await getTeams();
                console.log("Équipes récupérées:", data);
                setTeams(data);
            } catch (err) {
                console.error("Erreur lors du chargement des équipes:", err);
                setError("Impossible de charger les équipes");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Callback quand une équipe est créée
    const handleTeamCreated = (newTeam) => {
        console.log("Nouvelle équipe ajoutée:", newTeam);
        setTeams((prevTeams) => [...prevTeams, newTeam]);
    };

    if (loading) return <p>Chargement des équipes...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Liste des équipes</h1>
            <CreateTeam onTeamCreated={handleTeamCreated} />
            <ul>
                {teams.map((team) => (
                    <li key={team.id}>{team.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default TeamsPage;

