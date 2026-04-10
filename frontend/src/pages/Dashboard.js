import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [articlesAmis, setArticlesAmis] = useState([]);
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [estPublic, setEstPublic] = useState(true);
  const [commentairesActives, setCommentairesActives] = useState(true);
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark');
  const [showForm, setShowForm] = useState(false);
  const [onglet, setOnglet] = useState('mes_articles');
  const [articleEnEdition, setArticleEnEdition] = useState(null);
  const [titreMod, setTitreMod] = useState('');
  const [contenuMod, setContenuMod] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  const headers = { Authorization: `Bearer ${token}` };

  const cardBg = dark ? '#0d1b3e' : '#ffffff';
  const textColor = dark ? '#e0e8ff' : '#0a0a2e';
  const inputBg = dark ? '#112244' : '#f8faff';
  const subText = '#6888cc';

  useEffect(() => {
    if (!token) navigate('/');
    chargerArticles();
    chargerArticlesAmis();
  }, []);

  const chargerArticles = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/articles', { headers });
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const chargerArticlesAmis = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/articles/amis', { headers });
      setArticlesAmis(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const creerArticle = async () => {
    try {
      await axios.post('http://127.0.0.1:5000/articles', {
        titre, contenu,
        est_public: estPublic,
        commentaires_actives: commentairesActives
      }, { headers });
      setTitre('');
      setContenu('');
      setShowForm(false);
      chargerArticles();
    } catch (err) {
      console.error(err);
    }
  };

  const supprimerArticle = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/articles/${id}`, { headers });
      chargerArticles();
    } catch (err) {
      console.error(err);
    }
  };

  const ouvrirEdition = (article) => {
    setArticleEnEdition(article.id);
    setTitreMod(article.titre);
    setContenuMod(article.contenu);
  };

  const modifierArticle = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:5000/articles/${id}`, {
        titre: titreMod,
        contenu: contenuMod
      }, { headers });
      setArticleEnEdition(null);
      chargerArticles();
    } catch (err) {
      console.error(err);
    }
  };

  const deconnexion = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: dark
        ? 'linear-gradient(135deg, #0a0a1a 0%, #0d1b3e 50%, #0a0a1a 100%)'
        : 'linear-gradient(135deg, #e8f0ff 0%, #f0f4ff 100%)',
      fontFamily: 'Segoe UI, sans-serif',
      transition: 'all 0.3s ease'
    }}>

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
          }}>
            ✍️
          </div>
          <span style={{ color: textColor, fontWeight: '700', fontSize: '18px' }}>BlogSpace</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: subText, fontSize: '14px' }}>👤 {username}</span>
          <button onClick={() => navigate('/amis')} style={{
            background: 'rgba(26,74,255,0.15)',
            color: '#4a7aff', border: '1px solid rgba(26,74,255,0.3)',
            borderRadius: '20px', padding: '6px 16px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            👥 Amis
          </button>
          <button onClick={() => setDark(!dark)} style={{
            background: dark ? '#1a4aff' : '#0a0a2e',
            color: '#fff', border: 'none',
            borderRadius: '20px', padding: '6px 14px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            {dark ? 'Light' : 'Dark'}
          </button>
          <button onClick={deconnexion} style={{
            background: 'rgba(255,50,50,0.15)',
            color: '#ff6666', border: '1px solid rgba(255,50,50,0.3)',
            borderRadius: '20px', padding: '6px 14px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600'
          }}>
            Deconnexion
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>

        <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ color: textColor, fontWeight: '700', margin: 0, fontSize: '28px' }}>
              Bonjour, {username}
            </h1>
            <p style={{ color: subText, margin: '5px 0 0', fontSize: '14px' }}>
              {articles.length} article(s) publie(s)
            </p>
          </div>
          <button onClick={() => setShowForm(!showForm)} style={{
            background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
            color: '#fff', border: 'none',
            borderRadius: '12px', padding: '12px 24px',
            cursor: 'pointer', fontSize: '15px', fontWeight: '600',
            boxShadow: '0 10px 30px rgba(26,74,255,0.4)'
          }}>
            {showForm ? 'Annuler' : '+ Nouvel article'}
          </button>
        </div>

        {showForm && (
          <div style={{
            background: cardBg, borderRadius: '16px', padding: '30px',
            marginBottom: '30px',
            border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : 'rgba(26,74,255,0.15)'}`,
            boxShadow: dark ? '0 20px 60px rgba(0,0,0,0.3)' : '0 10px 40px rgba(26,74,255,0.1)'
          }}>
            <h4 style={{ color: textColor, marginTop: 0, fontWeight: '600' }}>Nouvel article</h4>
            <input
              type="text"
              placeholder="Titre de l article"
              value={titre}
              onChange={e => setTitre(e.target.value)}
              style={{
                width: '100%', padding: '12px 16px',
                background: inputBg,
                border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
                borderRadius: '10px', color: textColor,
                fontSize: '15px', outline: 'none',
                boxSizing: 'border-box', marginBottom: '12px'
              }}
            />
            <textarea
              placeholder="Contenu de l article..."
              rows="4"
              value={contenu}
              onChange={e => setContenu(e.target.value)}
              style={{
                width: '100%', padding: '12px 16px',
                background: inputBg,
                border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
                borderRadius: '10px', color: textColor,
                fontSize: '15px', outline: 'none',
                boxSizing: 'border-box', marginBottom: '16px',
                resize: 'vertical'
              }}
            />
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <label style={{ color: subText, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={estPublic} onChange={e => setEstPublic(e.target.checked)} />
                Public
              </label>
              <label style={{ color: subText, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={commentairesActives} onChange={e => setCommentairesActives(e.target.checked)} />
                Commentaires
              </label>
            </div>
            <button onClick={creerArticle} style={{
              background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
              color: '#fff', border: 'none',
              borderRadius: '10px', padding: '12px 30px',
              cursor: 'pointer', fontSize: '15px', fontWeight: '600',
              boxShadow: '0 10px 30px rgba(26,74,255,0.4)'
            }}>
              Publier
            </button>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button onClick={() => setOnglet('mes_articles')} style={{
            background: onglet === 'mes_articles' ? 'linear-gradient(135deg, #1a4aff, #4a7aff)' : 'rgba(26,74,255,0.1)',
            color: onglet === 'mes_articles' ? '#fff' : '#4a7aff',
            border: 'none', borderRadius: '20px', padding: '8px 20px',
            cursor: 'pointer', fontSize: '14px', fontWeight: '600'
          }}>
            Mes articles
          </button>
          <button onClick={() => setOnglet('articles_amis')} style={{
            background: onglet === 'articles_amis' ? 'linear-gradient(135deg, #1a4aff, #4a7aff)' : 'rgba(26,74,255,0.1)',
            color: onglet === 'articles_amis' ? '#fff' : '#4a7aff',
            border: 'none', borderRadius: '20px', padding: '8px 20px',
            cursor: 'pointer', fontSize: '14px', fontWeight: '600'
          }}>
            Articles des amis
          </button>
        </div>

        {onglet === 'mes_articles' && (
          articles.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: subText }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
              <p style={{ fontSize: '16px' }}>Aucun article pour l instant. Creez votre premier article !</p>
            </div>
          ) : (
            articles.map(article => (
              <div key={article.id} style={{
                background: cardBg, borderRadius: '16px', padding: '24px',
                marginBottom: '16px',
                border: `1px solid ${dark ? 'rgba(26,74,255,0.2)' : 'rgba(26,74,255,0.1)'}`,
                boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 5px 20px rgba(26,74,255,0.08)'
              }}>
                {articleEnEdition === article.id ? (
                  <div>
                    <input
                      type="text"
                      value={titreMod}
                      onChange={e => setTitreMod(e.target.value)}
                      style={{
                        width: '100%', padding: '10px 14px',
                        background: inputBg,
                        border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
                        borderRadius: '10px', color: textColor,
                        fontSize: '15px', outline: 'none',
                        boxSizing: 'border-box', marginBottom: '10px'
                      }}
                    />
                    <textarea
                      value={contenuMod}
                      onChange={e => setContenuMod(e.target.value)}
                      rows="3"
                      style={{
                        width: '100%', padding: '10px 14px',
                        background: inputBg,
                        border: `1px solid ${dark ? 'rgba(26,74,255,0.3)' : '#d0d8ff'}`,
                        borderRadius: '10px', color: textColor,
                        fontSize: '15px', outline: 'none',
                        boxSizing: 'border-box', marginBottom: '12px',
                        resize: 'vertical'
                      }}
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => modifierArticle(article.id)} style={{
                        background: 'linear-gradient(135deg, #1a4aff, #4a7aff)',
                        color: '#fff', border: 'none',
                        borderRadius: '8px', padding: '8px 20px',
                        cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                      }}>
                        Sauvegarder
                      </button>
                      <button onClick={() => setArticleEnEdition(null)} style={{
                        background: 'rgba(255,50,50,0.1)',
                        color: '#ff6666', border: '1px solid rgba(255,50,50,0.2)',
                        borderRadius: '8px', padding: '8px 20px',
                        cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                      }}>
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: textColor, margin: '0 0 8px', fontWeight: '600', fontSize: '18px' }}>
                        {article.titre}
                      </h3>
                      <p style={{ color: subText, margin: '0 0 12px', fontSize: '14px', lineHeight: '1.6' }}>
                        {article.contenu}
                      </p>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <span style={{
                          background: article.est_public ? 'rgba(26,74,255,0.15)' : 'rgba(255,150,0,0.15)',
                          color: article.est_public ? '#4a7aff' : '#ffaa00',
                          borderRadius: '20px', padding: '4px 12px', fontSize: '12px', fontWeight: '600'
                        }}>
                          {article.est_public ? 'Public' : 'Prive'}
                        </span>
                        <span style={{ color: subText, fontSize: '12px', display: 'flex', alignItems: 'center' }}>
                          {article.date_creation}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginLeft: '16px' }}>
                      <button onClick={() => ouvrirEdition(article)} style={{
                        background: 'rgba(26,74,255,0.15)',
                        color: '#4a7aff', border: '1px solid rgba(26,74,255,0.3)',
                        borderRadius: '10px', padding: '8px 16px',
                        cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                      }}>
                        Modifier
                      </button>
                      <button onClick={() => supprimerArticle(article.id)} style={{
                        background: 'rgba(255,50,50,0.1)',
                        color: '#ff6666', border: '1px solid rgba(255,50,50,0.2)',
                        borderRadius: '10px', padding: '8px 16px',
                        cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                      }}>
                        Supprimer
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )
        )}

        {onglet === 'articles_amis' && (
          articlesAmis.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: subText }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
              <p style={{ fontSize: '16px' }}>Aucun article de vos amis pour l instant.</p>
            </div>
          ) : (
            articlesAmis.map(article => (
              <div key={article.id} style={{
                background: cardBg, borderRadius: '16px', padding: '24px',
                marginBottom: '16px',
                border: `1px solid ${dark ? 'rgba(26,74,255,0.2)' : 'rgba(26,74,255,0.1)'}`,
                boxShadow: dark ? '0 10px 40px rgba(0,0,0,0.2)' : '0 5px 20px rgba(26,74,255,0.08)'
              }}>
                <h3 style={{ color: textColor, margin: '0 0 8px', fontWeight: '600', fontSize: '18px' }}>
                  {article.titre}
                </h3>
                <p style={{ color: subText, margin: '0 0 12px', fontSize: '14px', lineHeight: '1.6' }}>
                  {article.contenu}
                </p>
                <span style={{ color: subText, fontSize: '12px' }}>
                  {article.date_creation}
                </span>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}

export default Dashboard;