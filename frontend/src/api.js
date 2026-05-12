import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

const api = axios.create({
    baseURL: API_URL,
});

// 🔹 Intercepteur pour ajouter automatiquement le token JWT
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// --- Auth ---
// Connexion
export const login = async (username, password) => {
    const res = await axios.post(`${API_URL}token/`, { username, password });
    localStorage.setItem('access', res.data.access);
    localStorage.setItem('refresh', res.data.refresh);
    return res.data;
};

// Rafraîchir le token
export const refreshToken = async () => {
    const refresh = localStorage.getItem('refresh');
    if (!refresh) throw new Error('No refresh token found');
    const res = await axios.post(`${API_URL}token/refresh/`, { refresh });
    localStorage.setItem('access', res.data.access);
    return res.data;
};

// Inscription (signup)
export const signup = async (username, password) => {
    const res = await axios.post(`${API_URL}signup/`, { username, password });
    return res.data;
};

// Vérifier si utilisateur est connecté
export const isAuthenticated = () => {
    return !!localStorage.getItem("access");
};

// Déconnexion
export const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
};

// --- Teams ---
export const getTeams = async () => {
    const res = await api.get('teams/');
    return res.data.results || res.data;
};

export const createTeam = async (teamName) => {
    const res = await api.post('teams/', { name: teamName });
    return res.data;
};

// --- Players ---
export const getPlayers = async () => {
    const res = await api.get('players/');
    return res.data.results || res.data;
};

export const createPlayer = async (name, teamId) => {
    const res = await api.post('players/', { name, team_id: teamId });
    return res.data;
};

// --- Tournaments ---
export const getTournaments = async () => {
    const res = await api.get('tournaments/');
    return res.data.results || res.data;
};

export const createTournament = async (title, startDate, endDate, teamIds) => {
    const res = await api.post('tournaments/', {
        title,
        start_date: startDate,
        end_date: endDate,
        team_ids: teamIds,
    });
    return res.data;
};

// --- Matches ---
export const getMatches = async () => {
    const res = await api.get('matches/');
    return res.data.results || res.data;
};

export const createMatch = async (tournamentId, teamAId, teamBId, date) => {
    const res = await api.post('matches/', {
        tournament_id: tournamentId,
        team_a_id: teamAId,
        team_b_id: teamBId,
        date,
    });
    return res.data;
};

// --- Update Match ---
export async function updateMatch(matchId, scoreA, scoreB, played) {
    const token = localStorage.getItem('access');
    const res = await axios.patch(`${API_URL}matches/${matchId}/`, {
        score_a: scoreA,
        score_b: scoreB,
        played: played,
    }, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.data;
}
