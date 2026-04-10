import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Amis() {
  const [recherche, setRecherche] = useState('');
  const [resultats, setResultats] = useState([]);
  const [demandes, setDemandes] = useState([]);
  const [message, setMessage] = useState('');
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const cardBg = dark ? '#0d1b3e' : '#ffffff';
  const textColor = dark ? '#e0e8ff' : '#0a0a2e';
  const inputBg = dark ? '#112244' : '#f8faff';
  const subText = '#6888cc';

  useEffect(() => {
    if (!token) navigate('/');
    chargerDemandes();
  }, []);

  const chargerDemandes = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/amis/demandes', { headers });
      setDemandes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const rechercherUtilisateur = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:5000/utilisateurs/recherche?username=${recherche}`, { headers });
      setResultats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const envoyerDemande = async (receveur_id) => {
    try {
      await axios.post('http://127.0.0.1:5000/amis/demande', { receveur_id }, { headers });
      setMessage('Demande envoyée avec succès !');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const accepterDemande = async (demande_id) => {
    try {
      await axios.put(`http://127.0.0.1:5000/amis/accepter/${demande_id}`, {}, { headers });
      setMessage('Demande acceptée !');
      chargerDemandes();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const supprimerAmi = async (ami_id) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/amis/${ami_id}`, { headers });
      setMessage('Ami supprimé.');
      chargerDemandes();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const bloquerUtilisateur = async (user_id) => {
    try {
      await axios.post(`http://127.0.0.1:5000/amis/bloquer/${user_id}`, {}, { headers });
      setMessage('Utilisateur bloqué.');
      setResultats([]);
      chargerDemandes();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: dark
        ? 'linear-gradient(135deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)'
        : 'linear-gradient(135deg, #e8f0ff 0%, #f0f4ff 100%)',
      fontFamily: "'Segoe UI', sans-serif",
      transition: 'all 0.3s ease'
    }}>

      {/* Navbar */}
      <nav style={{
        background: dark ? 'rgba(13,27,62,0.95)' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : 'rgba(26,74,255,0.15)'}`,
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>✍️</div>
          <span style={{ color: textColor, fontWeight: '700', fontSize: '18px' }}>BlogSpace</span>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={() => navigate('/dashboard')} style={{
            background: 'rgba(26,74,255,0.15)',
            color: '#4a7aff', border: '1px solid rgba(26,74,255,0.3)',
            borderRadius: '20px', padding: '6px 16px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            📝 Articles
          </button>
          <button onClick={() => setDark(!dark)} style={{
            background: dark ? '#1a4aff' : '#0a0a2e',
            color: '#fff', border: 'none',
            borderRadius: '20px', padding: '6px 14px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button onClick={() => { localStorage.clear(); navigate('/'); }} style={{
            background: 'rgba(255,50,50,0.15)',
            color: '#ff6666', border: '1px solid rgba(255,50,50,0.3)',
            borderRadius: '20px', padding: '6px 14px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            Déconnexion
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>

        <h1 style={{ color: textColor, fontWeight: '700', marginBottom: '30px' }}>
          👥 Gestion des amis
        </h1>

        {message && (
          <div style={{
            background: 'rgba(26,74,255,0.15)',
            border: '1px solid rgba(26,74,255,0.3)',
            color: '#4a7aff', borderRadius: '10px',
            padding: '12px', marginBottom: '20px', fontSize: '14px'
          }}>{message}</div>
        )}

        {/* Recherche */}
        <div style={{
          background: cardBg, borderRadius: '16px', padding: '24px',
          marginBottom: '24px',
          border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : 'rgba(26,74,255,0.15)'}`,
          boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 5px 20px rgba(26,74,255,0.08)'
        }}>
          <h4 style={{ color: textColor, marginTop: 0 }}>🔍 Rechercher un utilisateur</h4>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input
              type="text"
              placeholder="Entrez un username..."
              value={recherche}
              onChange={e => setRecherche(e.target.value)}
              style={{
                flex: 1, padding: '12px 16px',
                background: inputBg,
                border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
                borderRadius: '10px', color: textColor,
                fontSize: '15px', outline: 'none'
              }}
            />
            <button onClick={rechercherUtilisateur} style={{
              background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
              color: '#fff', border: 'none',
              borderRadius: '10px', padding: '12px 24px',
              cursor: 'pointer', fontSize: '15px', fontWeight: '600'
            }}>
              Rechercher
            </button>
          </div>

          {resultats.map(u => (
            <div key={u.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginTop: '12px', padding: '12px 16px',
              background: inputBg, borderRadius: '10px'
            }}>
              <div>
                <span style={{ color: textColor, fontWeight: '600' }}>{u.nom_complet}</span>
                <span style={{ color: subText, fontSize: '13px', marginLeft: '8px' }}>@{u.username}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => envoyerDemande(u.id)} style={{
                  background: 'rgba(26,74,255,0.15)',
                  color: '#4a7aff', border: '1px solid rgba(26,74,255,0.3)',
                  borderRadius: '8px', padding: '6px 16px',
                  cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                }}>
                  ➕ Ajouter
                </button>
                <button onClick={() => bloquerUtilisateur(u.id)} style={{
                  background: 'rgba(255,50,50,0.1)',
                  color: '#ff6666', border: '1px solid rgba(255,50,50,0.2)',
                  borderRadius: '8px', padding: '6px 16px',
                  cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                }}>
                  🚫 Bloquer
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Demandes reçues */}
        <div style={{
          background: cardBg, borderRadius: '16px', padding: '24px',
          border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : 'rgba(26,74,255,0.15)'}`,
          boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 5px 20px rgba(26,74,255,0.08)'
        }}>
          <h4 style={{ color: textColor, marginTop: 0 }}>📬 Demandes reçues</h4>
          {demandes.length === 0 ? (
            <p style={{ color: subText, fontSize: '14px' }}>Aucune demande en attente.</p>
          ) : (
            demandes.map(d => (
              <div key={d.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 16px', background: inputBg,
                borderRadius: '10px', marginBottom: '10px'
              }}>
                <span style={{ color: textColor }}>
                  Demande de l'utilisateur <strong>#{d.demandeur_id}</strong>
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => accepterDemande(d.id)} style={{
                    background: 'rgba(26,255,100,0.15)',
                    color: '#4aff88', border: '1px solid rgba(26,255,100,0.3)',
                    borderRadius: '8px', padding: '6px 14px',
                    cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                  }}>
                    ✅ Accepter
                  </button>
                  <button onClick={() => supprimerAmi(d.demandeur_id)} style={{
                    background: 'rgba(255,50,50,0.1)',
                    color: '#ff6666', border: '1px solid rgba(255,50,50,0.2)',
                    borderRadius: '8px', padding: '6px 14px',
                    cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                  }}>
                    🗑️ Refuser
                  </button>
                  <button onClick={() => bloquerUtilisateur(d.demandeur_id)} style={{
                    background: 'rgba(255,100,0,0.1)',
                    color: '#ff8800', border: '1px solid rgba(255,100,0,0.2)',
                    borderRadius: '8px', padding: '6px 14px',
                    cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                  }}>
                    🚫 Bloquer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Amis;