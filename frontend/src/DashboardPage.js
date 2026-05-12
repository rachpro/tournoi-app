import React from 'react';
import RankingPage from './RankingPage';
import TournamentPlayerStatsPage from './TournamentPlayerStatsPage';
import TournamentAwardsPage from './TournamentAwardsPage';

function DashboardPage({ tournamentId }) {
    return (
        <div>
            <h1>🏆 Dashboard du tournoi</h1>

            <section>
                <h2>Classement des équipes</h2>
                <RankingPage tournamentId={tournamentId} />
            </section>

            <section>
                <h2>Statistiques des joueurs</h2>
                <TournamentPlayerStatsPage tournamentId={tournamentId} />
            </section>

            <section>
                <h2>Récompenses</h2>
                <TournamentAwardsPage tournamentId={tournamentId} />
            </section>
        </div>
    );
}

export default DashboardPage;
