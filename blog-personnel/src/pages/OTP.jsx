import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OTP() {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    if (code === '1111') {
      navigate('/login');
    } else {
      alert("Code invalide");
    }
  };

  return (
    <>
      <style>{`
        body {
          background-color: #f9fafb;
          font-family: Arial, sans-serif;
        }

        .otp-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }

        .otp-form {
          background-color: #fff;
          padding: 2rem;
          border-radius: 0.75rem;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }

        .otp-form h2 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: #111827;
        }

        .otp-form input {
          width: 100%;
          padding: 0.75rem;
          margin-bottom: 1.25rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
        }

        .otp-form button {
          width: 100%;
          padding: 0.75rem;
          background-color: #2563eb;
          color: white;
          font-weight: bold;
          font-size: 1rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .otp-form button:hover {
          background-color: #1e40af;
        }
      `}</style>

      <div className="otp-container">
        <form onSubmit={handleVerify} className="otp-form">
          <h2>Validation OTP</h2>
          <input
            type="text"
            placeholder="Code OTP"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit">Valider</button>
        </form>
      </div>
    </>
  );
}
