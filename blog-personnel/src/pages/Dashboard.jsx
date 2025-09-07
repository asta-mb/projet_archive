import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/articles/dashboard')
      .then(res => setArticles(res.data))
      .catch(() => alert("Erreur de chargement des articles"));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;
    try {
      await API.delete(`/articles/${id}`);
      setArticles(prev => prev.filter(a => a.id !== id));
    } catch {
      alert("Erreur suppression article");
    }
  };

  return (
    <>
      <style>{`
        .dashboard-container {
          max-width: 800px;
          margin: 2.5rem auto;
          padding: 0 1rem;
          font-family: Arial, sans-serif;
        }

        .dashboard-title {
          font-size: 1.75rem;
          font-weight: bold;
          margin-bottom: 2rem;
          color: #1f2937;
        }

        .card {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          padding: 1rem;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 0.25rem;
        }

        .card p {
          margin: 0.25rem 0;
          color: #374151;
        }

        .card small {
          color: #6b7280;
        }

        .btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.375rem;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .btn-edit {
          background-color: #f59e0b;
        }

        .btn-edit:hover {
          background-color: #d97706;
        }

        .btn-delete {
          background-color: #ef4444;
        }

        .btn-delete:hover {
          background-color: #b91c1c;
        }

        .button-group {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }
      `}</style>

      <div className="dashboard-container">
        <h2 className="dashboard-title">Fil d'actualité</h2>

        {articles.map((article) => (
          <div key={article.id} className="card mb-4">
            <h3>{article.title}</h3>
            <p><small>Par {article.author}</small></p>
            <p>{article.content}</p>
            <div className="button-group">
              <button
                onClick={() => navigate(`/edit/${article.id}`)}
                className="btn btn-edit"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(article.id)}
                className="btn btn-delete"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
