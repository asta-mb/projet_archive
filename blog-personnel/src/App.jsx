import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Home from './pages/Home'; 
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateArticle from './pages/CreateArticle';
import EditArticle from './pages/EditArticle';
import Friends from './pages/Friends';
import OTP from './pages/OTP';
import ArticleDetail from './pages/ArticleDetail';
import logo from './assets/logo.jpg';


function PrivateRoute({ children }) {
  const isAuth = !!localStorage.getItem("token");
  return isAuth ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <style>{`
        nav {
          width: '400%',             // prend toute la largeur
          maxWidth: '1000px',        // limite pour grands écrans
          margin: '0 auto',          // centre horizontalement
          padding: '1rem 2rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between', // espace entre logo et liens
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f3f4f6',
        }
        nav {
          display: flex;
          align-items: center; /* centre verticalement le logo et les liens */
          justify-content: center; /* centre horizontalement */
          gap: 2rem;
        }

        nav a {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
           margin-right: 2.3rem;
          transition: color 0.2s ease;
        }
        nav a:hover {
          color: #1e40af;
        }
        /* Style spécifique pour le lien déconnexion */
        nav a.logout {
          color: #ef4444;
          font-weight: 700;
        }
        nav a.logout:hover {
          color: #b91c1c;
        }
      `}</style>

      <nav>
        <Link to="/">
          <img src={logo} alt="Logo" style={{ height: '70px', marginRight: '1rem' }} />
        </Link>
        <Link to="/">Accueil</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/create">Créer d'article</Link>
        <Link to="/friends">Amis</Link>
        <Link to="/login" className="btn">Déconnexion</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><CreateArticle /></PrivateRoute>} />
        <Route path="/edit/:id" element={<PrivateRoute><EditArticle /></PrivateRoute>} />
        <Route path="/friends" element={<PrivateRoute><Friends /></PrivateRoute>} />
        <Route path="/article/:id" element={<PrivateRoute><ArticleDetail /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
