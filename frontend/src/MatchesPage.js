import React, { useEffect, useState } from 'react';
import { login, getMatches } from './api';
import CreateMatch from './CreateMatch';
import UpdateMatch from './UpdateMatch'; // 🔹 importer le composant séparé

function MatchesPage() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                await login('rachid', 'rachpro226'); // 🔹 mets tes vrais identifiants
                const data = await getMatches();
                setMatches(data);
            } catch (err) {
                console.error("Erreur lors du chargement des matchs:", err);
                setError("Impossible de charger les matchs");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleMatchCreated = (newMatch) => {
        setMatches((prev) => [...prev, newMatch]);
    };

    const handleMatchUpdated = (updatedMatch) => {
        setMatches((prev) =>
            prev.map((m) => (m.id === updatedMatch.id ? updatedMatch : m))
        );
    };

    if (loading) return <p>Chargement des matchs...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Liste des matchs</h1>
            <CreateMatch onMatchCreated={handleMatchCreated} />
            <ul>
                {matches.map((match) => (
                    <li key={match.id}>
                        {match.team_a?.name} vs {match.team_b?.name} — {match.date}
                        <br />
                        Tournoi: {match.tournament?.title}
                        <br />
                        Score: {match.score_a} - {match.score_b} {match.played ? "(joué)" : "(à venir)"}
                        <UpdateMatch match={match} onMatchUpdated={handleMatchUpdated} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MatchesPage;
