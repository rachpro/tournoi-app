import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import TeamsPage from './TeamsPage';
import TournamentsPage from './TournamentsPage';
import MatchesPage from './MatchesPage';
import PlayersPage from './PlayersPage';
import RankingPage from './RankingPage';
import TournamentPlayerStatsPage from "./TournamentPlayerStatsPage";
import PlayerRankingPage from "./PlayerRankingPage";
import PlayerStatsPage from "./PlayerStatsPage";
import TournamentAwardsPage from "./TournamentAwardsPage";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import './App.css';

function App() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <Router>
            <div className="app-container">
                {/* Header */}
                <header className="app-header">
                    <h1>🏆 Tournoi Manager</h1>
                    <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                        ☰
                    </div>
                    <nav className={menuOpen ? "open" : ""}>
                        <Link to="/" onClick={() => setMenuOpen(false)}><span>🏠</span> Accueil</Link>
                        <Link to="/players" onClick={() => setMenuOpen(false)}><span>👤</span> Joueurs</Link>
                        <Link to="/teams" onClick={() => setMenuOpen(false)}><span>⚽</span> Équipes</Link>
                        <Link to="/tournaments" onClick={() => setMenuOpen(false)}><span>🏆</span> Tournois</Link>
                        <Link to="/matches" onClick={() => setMenuOpen(false)}><span>📅</span> Matchs</Link>
                        <Link to="/ranking" onClick={() => setMenuOpen(false)}><span>📊</span> Classement</Link>
                        <Link to="/stats" onClick={() => setMenuOpen(false)}><span>📈</span> Stats joueurs</Link>
                        <Link to="/player-ranking" onClick={() => setMenuOpen(false)}><span>🥇</span> Classement joueurs</Link>
                        <Link to="/tournament-stats" onClick={() => setMenuOpen(false)}><span>📊</span> Stats par tournoi</Link>
                        <Link to="/awards" onClick={() => setMenuOpen(false)}><span>🎖️</span> Récompenses</Link>
                        <Link to="/login" onClick={() => setMenuOpen(false)}><span>🔑</span> Connexion</Link>
                    </nav>
                </header>

                {/* Contenu principal */}
                <main className="app-main">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/players" element={<PlayersPage />} />
                        <Route path="/teams" element={<TeamsPage />} />
                        <Route path="/tournaments" element={<TournamentsPage />} />
                        <Route path="/matches" element={<MatchesPage />} />
                        <Route path="/ranking" element={<RankingPage />} />
                        <Route path="/stats" element={<PlayerStatsPage />} />
                        <Route path="/player-ranking" element={<PlayerRankingPage />} />
                        <Route path="/tournament-stats" element={<TournamentPlayerStatsPage />} />
                        <Route path="/awards" element={<TournamentAwardsPage />} />
                    </Routes>
                </main>

                {/* Footer */}
                <footer className="app-footer">
                    <p>© 2026 Tournoi Manager</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
