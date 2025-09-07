import { useEffect, useState } from 'react';
import API from '../services/api';

export default function Friends() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [friends, setFriends] = useState([]);

  const handleSearch = async () => {
    try {
      const res = await API.get(`/users/search?query=${search}`);
      setResults(res.data);
    } catch {
      alert('Erreur de recherche');
    }
  };

  const handleAddFriend = async (id) => {
    try {
      await API.post(`/friends/request`, { userId: id });
      alert('Demande envoyée');
    } catch {
      alert('Erreur ajout ami');
    }
  };

  useEffect(() => {
    API.get('/friends')
      .then(res => setFriends(res.data))
      .catch(() => alert('Erreur chargement amis'));
  }, []);

  return (
    <>
      <style>{`
        .friends-container {
          max-width: 700px;
          margin: 3rem auto;
          padding: 2rem;
          background-color: #fff;
          border-radius: 0.75rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          font-family: Arial, sans-serif;
        }

        .friends-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #1f2937;
        }

        .input {
          width: 100%;
          padding: 0.75rem;
          margin-top: 0.5rem;
          border: 1px solid #ccc;
          border-radius: 0.5rem;
          font-size: 1rem;
          box-sizing: border-box;
        }

        .btn {
          margin-top: 0.75rem;
          background-color: #2563eb;
          color: white;
          font-weight: bold;
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .btn:hover {
          background-color: #1e40af;
        }

        .user-list, .friend-list {
          list-style: none;
          padding: 0;
          margin-top: 1rem;
        }

        .user-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .user-item:last-child {
          border-bottom: none;
        }

        .add-btn {
          background-color: #2563eb;
          font-size: 0.875rem;
          padding: 0.35rem 0.75rem;
          border-radius: 0.375rem;
        }

        .add-btn:hover {
          background-color:  #1e40af;
        }

        .friend-item {
          padding: 0.5rem 0;
          color: #374151;
        }
      `}</style>

      <div className="friends-container">
        <h2 className="friends-title">Mes amis</h2>

        <ul className="friend-list">
          {friends.map((f) => (
            <li key={f.id} className="friend-item">{f.username}</li>
          ))}
        </ul>

        <input
          type="text"
          className="input"
          placeholder="Rechercher utilisateur"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn" onClick={handleSearch}>Rechercher</button>

        <ul className="user-list">
          {results.map((u) => (
            <li key={u.id} className="user-item">
              <span>{u.username}</span>
              <button
                onClick={() => handleAddFriend(u.id)}
                className="btn add-btn"
              >
                Ajouter
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
