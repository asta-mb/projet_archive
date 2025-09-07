import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';

export default function EditArticle() {
  const [form, setForm] = useState({
    title: '',
    content: '',
    isPublic: true,
    allowComments: true,
  });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/articles/${id}`)
      .then(res => setForm(res.data))
      .catch(() => alert("Erreur chargement article"));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/articles/${id}`, form);
      navigate('/dashboard');
    } catch {
      alert("Erreur modification article");
    }
  };

  return (
    <>
      <style>{`
        .edit-container {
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

        .btn {
          width: 100%;
          background-color: #2563eb;
          color: white;
          font-weight: bold;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background-color 0.2s ease;
          font-size: 1rem;
        }

        .btn:hover {
          background-color: #1e40af;
        }
      `}</style>

      <form onSubmit={handleUpdate} className="edit-container">
        <h2 className="form-title">Modifier l'article</h2>

        <input
          type="text"
          className="input"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Titre"
        />

        <textarea
          className="input"
          rows="5"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Contenu"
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
            Autoriser commentaires
          </label>
        </div>

        <button type="submit" className="btn">Mettre à jour</button>
      </form>
    </>
  );
}
