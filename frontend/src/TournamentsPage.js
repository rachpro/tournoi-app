import React, { useEffect, useState } from 'react';
import { login, getTournaments } from './api';
import CreateTournament from './CreateTournament';

function TournamentsPage() {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 🔹 Connexion avec ton superuser
                await login('rachid', 'rachpro226');

                // 🔹 Récupération des tournois
                const data = await getTournaments();
                setTournaments(data);
            } catch (err) {
                console.error("Erreur lors du chargement des tournois:", err);
                setError("Impossible de charger les tournois");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleTournamentCreated = (newTournament) => {
        setTournaments((prev) => [...prev, newTournament]);
    };

    if (loading) return <p>Chargement des tournois...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Liste des tournois</h1>
            <CreateTournament onTournamentCreated={handleTournamentCreated} />
            <ul>
                {tournaments.map((tournament) => (
                    <li key={tournament.id}>
                        {tournament.title} — du {tournament.start_date} au {tournament.end_date}
                        <br />
                        Équipes: {tournament.teams && tournament.teams.length > 0
                        ? tournament.teams.map((team) => team.name).join(', ')
                        : "Aucune équipe"}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TournamentsPage;
