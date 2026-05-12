import React, { useState, useEffect } from 'react';
import { createMatch, getTournaments, getTeams } from './api';

function CreateMatch({ onMatchCreated }) {
    const [tournamentId, setTournamentId] = useState('');
    const [teamAId, setTeamAId] = useState('');
    const [teamBId, setTeamBId] = useState('');
    const [date, setDate] = useState('');
    const [tournaments, setTournaments] = useState([]);
    const [teams, setTeams] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const tData = await getTournaments();
                setTournaments(tData);
                const teamData = await getTeams();
                setTeams(teamData);
            } catch (err) {
                console.error("Erreur lors du chargement:", err);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!tournamentId || !teamAId || !teamBId || !date) {
            setError("Tous les champs sont obligatoires.");
            return;
        }
        if (teamAId === teamBId) {
            setError("Un match doit opposer deux équipes différentes.");
            return;
        }

        try {
            const newMatch = await createMatch(tournamentId, teamAId, teamBId, date);
            setTournamentId('');
            setTeamAId('');
            setTeamBId('');
            setDate('');
            setError(null);
            if (onMatchCreated) {
                onMatchCreated(newMatch);
            }
        } catch (err) {
            console.error("Erreur lors de la création du match:", err);
            setError("Impossible de créer le match (vérifie le token JWT ou les permissions)");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <select value={tournamentId} onChange={(e) => setTournamentId(e.target.value)}>
                    <option value="">-- Choisir un tournoi --</option>
                    {tournaments.map((t) => (
                        <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                </select>

                <select value={teamAId} onChange={(e) => setTeamAId(e.target.value)}>
                    <option value="">-- Équipe A --</option>
                    {teams.map((team) => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                </select>

                <select value={teamBId} onChange={(e) => setTeamBId(e.target.value)}>
                    <option value="">-- Équipe B --</option>
                    {teams.map((team) => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                </select>

                <input
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <button type="submit">Créer le match</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default CreateMatch;
