import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    API.get(`/articles/${id}`).then(res => setArticle(res.data));
    API.get(`/articles/${id}/comments`).then(res => setComments(res.data));
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/articles/${id}/comments`, { content: comment });
      setComments([...comments, res.data]);
      setComment('');
    } catch {
      alert("Erreur envoi commentaire");
    }
  };

  if (!article) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <>
      <style>{`
        .container {
          max-width: 700px;
          margin: 40px auto;
          padding: 20px;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 3px 10px rgba(0,0,0,0.1);
          font-family: Arial, sans-serif;
          color: #333;
        }

        .title {
          font-size: 28px;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .author {
          font-size: 14px;
          color: #777;
          margin-bottom: 20px;
        }

        .content {
          font-size: 16px;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .badge {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 12px;
          color: #fff;
          margin-bottom: 30px;
        }

        .badge.public {
          background-color: #28a745;
        }

        .badge.private {
          background-color: #6c757d;
        }

        .comments-section {
          border-top: 1px solid #eee;
          padding-top: 20px;
        }

        .comments-section h3 {
          margin-bottom: 15px;
        }

        .comment-form textarea {
          width: 100%;
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
          resize: vertical;
          margin-bottom: 10px;
        }

        .comment-form button {
          background-color: #007bff;
          color: white;
          padding: 8px 18px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }

        .comment-form button:hover {
          background-color: #0056b3;
        }

        .comments-list .comment-card {
          background: #f8f9fa;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 10px;
        }

        .comment-author {
          font-weight: bold;
          margin-bottom: 4px;
          font-size: 14px;
        }

        .no-comments {
          font-style: italic;
          color: #666;
        }

        .loading {
          text-align: center;
          padding: 20px;
          color: #666;
        }
      `}</style>

      <div className="container">
        <h2 className="title">{article.title}</h2>
        <p className="author">Par {article.author}</p>
        <p className="content">{article.content}</p>
        <span className={`badge ${article.isPublic ? 'public' : 'private'}`}>
          {article.isPublic ? 'Public' : 'Privé'}
        </span>

        {article.allowComments && (
          <div className="comments-section">
            <h3>Commentaires</h3>
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <textarea
                rows="3"
                placeholder="Ajouter un commentaire..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
              <button type="submit">Envoyer</button>
            </form>

            <div className="comments-list">
              {comments.length === 0 && <p className="no-comments">Aucun commentaire.</p>}
              {comments.map((c, i) => (
                <div key={i} className="comment-card">
                  <p className="comment-author">{c.author}</p>
                  <p>{c.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
