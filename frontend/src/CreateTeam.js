import React, { useState } from 'react';
import { createTeam } from './api';

function CreateTeam({ onTeamCreated }) {
    const [teamName, setTeamName] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!teamName.trim()) return;

        try {
            // 🔹 Création de l’équipe via l’API sécurisée
            const newTeam = await createTeam(teamName);
            console.log("Équipe créée:", newTeam);

            // 🔹 Réinitialiser le champ
            setTeamName('');
            setError(null);

            // 🔹 Mettre à jour la liste dans TeamsPage
            if (onTeamCreated) {
                onTeamCreated(newTeam);
            }
        } catch (err) {
            console.error("Erreur lors de la création de l’équipe:", err);
            setError("Impossible de créer l’équipe (vérifie le token JWT ou les permissions)");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nom de l’équipe"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                />
                <button type="submit">Ajouter</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default CreateTeam;
