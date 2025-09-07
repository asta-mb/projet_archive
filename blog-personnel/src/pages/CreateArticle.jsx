import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CreateArticle() {
  const [form, setForm] = useState({
    title: '',
    content: '',
    isPublic: true,
    allowComments: true,
    scheduledAt: '',
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/articles', form);
      navigate('/dashboard');
    } catch {
      alert("Erreur lors de la création de l'article");
    }
  };

  return (
    <>
      <style>
        {`
          .container {
            max-width: 600px;
            margin: 3rem auto;
            padding: 2rem;
            background-color: #fff;
            border-radius: 0.75rem;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            font-family: Arial, sans-serif;
          }

          .form-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 1.5rem;
            text-align: center;
          }

          .input {
            width: 100%;
            padding: 0.75rem;
            margin-bottom: 1rem;
            border: 1px solid #ccc;
            border-radius: 0.5rem;
            font-size: 1rem;
            box-sizing: border-box;
          }

          .checkbox-group {
            display: flex;
            gap: 1rem;
            margin: 1rem 0;
            align-items: center;
          }

          .checkbox-group label {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #333;
          }

          .submit-btn {
            width: 100%;
            background-color: #2563eb;
            color: white;
            font-weight: bold;
            padding: 0.75rem;
            border: none;
            border-radius: 0.5rem;
            cursor: pointer;
            transition: background-color 0.2s;
            font-size: 1rem;
          }

          .submit-btn:hover {
            background-color: #1e40af;
          }
        `}
      </style>

      <form onSubmit={handleSubmit} className="container">
        <h2 className="form-title">Créer un article</h2>

        <input
          type="text"
          placeholder="Titre"
          className="input"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Contenu"
          className="input"
          rows="6"
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />

        <label style={{ color: '#333', display: 'block', marginBottom: '0.5rem' }}>
          Planifier :
        </label>
        <input
          type="datetime-local"
          className="input"
          onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
        />

        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={form.isPublic}
              onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
            />
            Public
          </label>

          <label>
            <input
              type="checkbox"
              checked={form.allowComments}
              onChange={(e) => setForm({ ...form, allowComments: e.target.checked })}
            />
            Autoriser les commentaires
          </label>
        </div>

        <button type="submit" className="submit-btn">Publier</button>
      </form>
    </>
  );
}
