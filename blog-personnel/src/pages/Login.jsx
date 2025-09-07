import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert('Identifiants invalides');
    }
  };

  return (
    <>
      <style>{`
        .login-container {
          max-width: 400px;
          margin: 5rem auto;
          padding: 2rem;
          background-color: #ffffff;
          border-radius: 0.75rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }

        .login-title {
          text-align: center;
          font-size: 1.75rem;
          font-weight: bold;
          margin-bottom: 2rem;
          color: #1f2937;
        }

        .input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 0.5rem;
          font-size: 1rem;
          margin-bottom: 1rem;
          box-sizing: border-box;
        }

        .btn {
          width: 100%;
          background-color: #2563eb;
          color: white;
          font-weight: bold;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.2s ease;
          margin-top: 0.75rem; /* espace au-dessus */
        }

        .btn:hover {
          background-color: #1e40af;
        }
      `}</style>

      <form onSubmit={handleLogin} className="login-container">
        <h2 className="login-title">Connexion</h2>

        <input
          type="text"
          placeholder="Nom d'utilisateur"
          className="input"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="btn">Se connecter</button>
      </form>
    </>
  );
}
