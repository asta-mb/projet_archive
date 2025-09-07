// === components/CommentList.jsx ===
import { useEffect, useState } from 'react';
import API from '../services/api';

export default function CommentList({ articleId }) {
  const [comments, setComments] = useState([]);

  const loadComments = () => {
    API.get(`/comments/article/${articleId}`)
      .then(res => setComments(res.data))
      .catch(() => alert("Erreur chargement commentaires"));
  };

  useEffect(() => {
    loadComments();
  }, [articleId]);

  const deleteComment = async (id) => {
    try {
      await API.delete(`/comments/${id}`);
      loadComments();
    } catch {
      alert("Erreur suppression commentaire");
    }
  };

  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold mb-2">Commentaires</h3>
      {comments.map((c) => (
        <div key={c.id} className="border p-2 mb-2 rounded">
          <p className="text-sm text-gray-600">{c.author}</p>
          <p>{c.text}</p>
          <button onClick={() => deleteComment(c.id)} className="text-red-500 text-xs">Supprimer</button>
        </div>
      ))}
    </div>
  );
}
