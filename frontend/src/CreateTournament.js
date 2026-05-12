import React, { useState, useEffect } from 'react';
import { createTournament, getTeams } from './api';

function CreateTournament({ onTournamentCreated }) {
    const [title, setTitle] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [teamIds, setTeamIds] = useState([]);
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
        if (!title.trim() || !startDate || !endDate || teamIds.length === 0) {
            setError("Tous les champs sont obligatoires, y compris au moins une équipe.");
            return;
        }

        try {
            const newTournament = await createTournament(title, startDate, endDate, teamIds);
            setTitle('');
            setStartDate('');
            setEndDate('');
            setTeamIds([]);
            setError(null);
            if (onTournamentCreated) {
                onTournamentCreated(newTournament);
            }
        } catch (err) {
            console.error("Erreur lors de la création du tournoi:", err);
            setError("Impossible de créer le tournoi (vérifie le token JWT ou les permissions)");
        }
    };

    const handleTeamSelection = (e) => {
        const selectedId = parseInt(e.target.value);
        if (!teamIds.includes(selectedId)) {
            setTeamIds([...teamIds, selectedId]);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Titre du tournoi"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />
                <select onChange={handleTeamSelection}>
                    <option value="">-- Choisir une équipe --</option>
                    {teams.map((team) => (
                        <option key={team.id} value={team.id}>
                            {team.name}
                        </option>
                    ))}
                </select>
                <button type="submit">Créer le tournoi</button>
            </form>
            {teamIds.length > 0 && (
                <p>Équipes sélectionnées: {teamIds.join(', ')}</p>
            )}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default CreateTournament;
