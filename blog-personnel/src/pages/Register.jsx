import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Register() {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    phone: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', form);
      localStorage.setItem('otp_phone', form.phone);
      navigate('/otp');
    } catch (err) {
      alert("Erreur lors de l'inscription");
    }
  };

  return (
    <>
      <style>{`
        .register-container {
          max-width: 400px;
          margin: 5rem auto;
          padding: 2rem;
          background-color: #fff;
          border-radius: 0.75rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }

        .register-title {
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
        }

        .btn:hover {
          background-color: #1e40af;
        }
      `}</style>

      <form onSubmit={handleSubmit} className="register-container">
        <h2 className="register-title">Créer un compte</h2>

        <input
          type="text"
          placeholder="Nom complet"
          className="input"
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />

        <input
          type="text"
          placeholder="Email"
          className="input"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="text"
          placeholder="Téléphone"
          className="input"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="input"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button type="submit" className="btn">S'inscrire</button>
      </form>
    </>
  );
}
