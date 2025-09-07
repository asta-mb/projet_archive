// === components/CommentBox.jsx ===
import { useState } from 'react';
import API from '../services/api';

export default function CommentBox({ articleId, onCommentAdded }) {
  const [text, setText] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/comments', { articleId, text });
      setText('');
      onCommentAdded();
    } catch {
      alert('Erreur ajout commentaire');
    }
  };

  return (
    <form onSubmit={submit} className="mt-4">
      <textarea className="input" placeholder="Ajouter un commentaire..." value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" className="btn mt-2">Commenter</button>
    </form>
  );
}