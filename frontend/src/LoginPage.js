import React, { useState } from 'react';
import { login, signup } from './api';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isSignup, setIsSignup] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isSignup) {
                await signup(username, password);
                alert("Compte créé avec succès !");
            }
            await login(username, password);
            alert("Connexion réussie !");
            navigate("/players"); // 🔹 redirige vers la gestion des joueurs
        } catch (err) {
            console.error("Erreur:", err);
            setError("Échec de la connexion ou de l'inscription");
        }
    };

    return (
        <div className="login-page">
            <h2>{isSignup ? "Créer un compte" : "Connexion"}</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nom d’utilisateur :</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Mot de passe :</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">
                    {isSignup ? "Créer un compte" : "Se connecter"}
                </button>
            </form>
            <p style={{ marginTop: "15px" }}>
                {isSignup ? (
                    <span onClick={() => setIsSignup(false)} style={{ cursor: "pointer", color: "blue" }}>
            Déjà inscrit ? Se connecter
          </span>
                ) : (
                    <span onClick={() => setIsSignup(true)} style={{ cursor: "pointer", color: "blue" }}>
            Pas de compte ? Créez-en un
          </span>
                )}
            </p>
        </div>
    );
}

export default LoginPage;
