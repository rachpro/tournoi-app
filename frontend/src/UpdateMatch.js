import React, { useState } from 'react';
import { updateMatch } from './api';

function UpdateMatch({ match, onMatchUpdated }) {
    const [scoreA, setScoreA] = useState(match.score_a || 0);
    const [scoreB, setScoreB] = useState(match.score_b || 0);
    const [played, setPlayed] = useState(match.played || false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const updated = await updateMatch(match.id, scoreA, scoreB, played);
            onMatchUpdated(updated);
        } catch (err) {
            console.error("Erreur lors de la mise à jour du match:", err);
            setError("Impossible de mettre à jour le match");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="number"
                value={scoreA}
                onChange={(e) => setScoreA(parseInt(e.target.value))}
            />
            <input
                type="number"
                value={scoreB}
                onChange={(e) => setScoreB(parseInt(e.target.value))}
            />
            <label>
                <input
                    type="checkbox"
                    checked={played}
                    onChange={(e) => setPlayed(e.target.checked)}
                />
                Match joué
            </label>
            <button type="submit">Mettre à jour</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
}

export default UpdateMatch;
