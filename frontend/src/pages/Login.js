import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [dark, setDark] = useState(true);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:5000/connexion', {
        username,
        mot_de_passe: motDePasse
      });
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('user_id', res.data.user_id);
      localStorage.setItem('username', res.data.username);
      localStorage.setItem('theme', dark ? 'dark' : 'light');
      navigate('/dashboard');
    } catch (err) {
      setErreur('Username ou mot de passe incorrect');
    }
  };

  const bg = dark ? '#0a0a1a' : '#f0f4ff';
  const cardBg = dark ? '#0d1b3e' : '#ffffff';
  const textColor = dark ? '#e0e8ff' : '#0a0a2e';
  const inputBg = dark ? '#112244' : '#f8faff';
  const borderColor = '#1a4aff';

  return (
    <div style={{
      minHeight: '100vh',
      background: dark
        ? 'linear-gradient(135deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)'
        : 'linear-gradient(135deg, #e8f0ff 0%, #f0f4ff 50%, #e8f0ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', sans-serif",
      transition: 'all 0.3s ease'
    }}>
      {/* Switch Dark/Light */}
      <div style={{ position: 'fixed', top: '20px', right: '20px' }}>
        <button onClick={() => setDark(!dark)} style={{
          background: dark ? '#1a4aff' : '#0a0a2e',
          color: '#fff',
          border: 'none',
          borderRadius: '20px',
          padding: '8px 16px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600'
        }}>
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <div style={{
        background: cardBg,
        borderRadius: '20px',
        padding: '50px 40px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: dark
          ? '0 0 60px rgba(26, 74, 255, 0.3), 0 20px 60px rgba(0,0,0,0.5)'
          : '0 20px 60px rgba(26, 74, 255, 0.15)',
        border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : 'rgba(26,74,255,0.2)'}`,
        transition: 'all 0.3s ease'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
            borderRadius: '15px',
            margin: '0 auto 15px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px',
            boxShadow: '0 10px 30px rgba(26,74,255,0.4)'
          }}>✍️</div>
          <h2 style={{ color: textColor, fontWeight: '700', margin: 0 }}>BlogSpace</h2>
          <p style={{ color: '#6888cc', margin: '5px 0 0', fontSize: '14px' }}>
            Connectez-vous à votre espace
          </p>
        </div>

        {erreur && (
          <div style={{
            background: 'rgba(255,50,50,0.1)',
            border: '1px solid rgba(255,50,50,0.3)',
            color: '#ff6666',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '20px',
            fontSize: '14px'
          }}>{erreur}</div>
        )}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ color: '#6888cc', fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
            USERNAME
          </label>
          <input
            type="text"
            placeholder="Votre username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{
              width: '100%', padding: '14px 16px',
              background: inputBg, border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
              borderRadius: '12px', color: textColor,
              fontSize: '15px', outline: 'none',
              boxSizing: 'border-box', transition: 'all 0.3s'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ color: '#6888cc', fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
            MOT DE PASSE
          </label>
          <input
            type="password"
            placeholder="Votre mot de passe"
            value={motDePasse}
            onChange={e => setMotDePasse(e.target.value)}
            style={{
              width: '100%', padding: '14px 16px',
              background: inputBg, border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
              borderRadius: '12px', color: textColor,
              fontSize: '15px', outline: 'none',
              boxSizing: 'border-box', transition: 'all 0.3s'
            }}
          />
        </div>

        <button onClick={handleLogin} style={{
          width: '100%', padding: '15px',
          background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
          border: 'none', borderRadius: '12px',
          color: '#fff', fontSize: '16px', fontWeight: '700',
          cursor: 'pointer', letterSpacing: '0.5px',
          boxShadow: '0 10px 30px rgba(26,74,255,0.4)',
          transition: 'all 0.3s'
        }}>
          Se connecter →
        </button>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#6888cc', fontSize: '14px' }}>
          Pas de compte ?{' '}
          <Link to="/register" style={{ color: '#4a7aff', fontWeight: '600', textDecoration: 'none' }}>
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;