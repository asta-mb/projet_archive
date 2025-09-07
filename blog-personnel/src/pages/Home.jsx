import { motion } from "framer-motion";
import { Newspaper, Users, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <>
      <style>{`
        /* Container principal */
        .home-container {
          max-width: 900px;
          margin: 6rem auto;
          padding: 2rem;
          text-align: center;
          font-family: Arial, sans-serif;
          color: #333;
          background: #f9fafb;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        /* Titre et sous-titre */
        .home-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          font-weight: bold;
          color: #2563eb;
        }
        .home-subtitle {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #555;
        }

        /* Boutons */
        .btn-primary {
          background-color: #2563eb;
          color: white;
          padding: 1rem 8.0rem;
          font-weight: bold;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.3s ease;
          text-decoration: none;
          display: inline-block;
          margin: 0 0.5rem;
        }
        .btn-primary:hover {
          background-color: #417bfaff;
        }

        /* Section fonctionnalités */
        #features {
          padding: 4rem 2rem;
          background-color: #f1f5f9;
        }
        .features-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
        }
        .feature-card {
          flex: 1 1 250px;
          max-width: 300px;
          background-color: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .feature-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .feature-icon {
          width: 48px;
          height: 48px;
          margin-bottom: 1rem;
          color: #2563eb;
        }
        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .feature-desc {
          color: #555;
        }

        /* Footer */
        footer {
          margin-top: 3rem;
          background-color: #2563eb;
          color: white;
          padding: 2rem 1rem;
          border-radius: 10px;
        }
        .footer-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          max-width: 900px;
          margin: 0 auto;
          gap: 1rem;
        }
        .footer-section {
          flex: 1 1 200px;
          min-width: 200px;
        }
        .footer-section h4 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          font-weight: bold;
        }
        .footer-section p, .footer-section a {
          font-size: 0.9rem;
          color: white;
          text-decoration: none;
        }
        .footer-section a:hover {
          text-decoration: underline;
        }
        
      `}</style>

      <div className="home-container">
        <h1 className="home-title">Bienvenue sur mon blog personnel</h1>
        <p className="home-subtitle">
          Partagez vos idées, échangez avec vos amis et découvrez des articles inspirants dans un espace moderne et sécurisé.
        </p>

        <div>
          <a href="/login" className="btn-primary">Se connecter</a>
          <a href="/register" className="btn-primary">S'inscrire</a>
        </div>

        {/* Features Section */}
        <section id="features">
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem" }}>
            Fonctionnalités principales
          </h2>
          <div className="features-grid">
            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="feature-card">
                <Newspaper className="feature-icon" />
                <h3 className="feature-title">Articles</h3>
                <p className="feature-desc">Créez, modifiez et partagez vos articles avec vos amis ou en public.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="feature-card">
                <Users className="feature-icon" />
                <h3 className="feature-title">Amis</h3>
                <p className="feature-desc">Ajoutez des amis, gérez vos relations et explorez leur contenu.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="feature-card">
                <MessageCircle className="feature-icon" />
                <h3 className="feature-title">Commentaires</h3>
                <p className="feature-desc">Participez aux discussions et partagez vos avis sur les articles.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer Section */}
        <footer>
          <div className="footer-container">
            <div className="footer-section">
              <h4>Mon_Blog</h4>
              <p>Votre plateforme pour <br></br> partager vos idées et <br></br>interagir avec vos amis.</p>
            </div>
            <div className="footer-section">
              <h4>Liens utiles</h4>
              <p><a href="/login">Connexion</a></p>
              <p><a href="/register">Inscription</a></p>
              <p><a href="#features">Fonctionnalités</a></p>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>Email: contact@monblog.com</p>
              <p>Téléphone: +221 77 000 0000</p>
            </div>
          </div>
          
          
        </footer>
      </div>
    </>
  );
}
