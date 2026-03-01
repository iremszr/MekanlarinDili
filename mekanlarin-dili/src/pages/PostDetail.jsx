import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById, deletePost } from '../services/blogService';

const PostDetail = ({ isLoggedIn }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPostById(id)
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#fcf8f5', color: '#4a3f35', fontStyle: 'italic' }}>
      Yükleniyor...
    </div>
  );

  if (!post) return (
    <div style={{ textAlign: 'center', padding: '100px', backgroundColor: '#fcf8f5', minHeight: '100vh' }}>
      <p>Yazı bulunamadı.</p>
      <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#4a3f35', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        ANASAYFAYA DÖN
      </button>
    </div>
  );

  const displayDate = post.Date || post.date || new Date().toISOString();

  return (
    <div style={{ backgroundColor: '#fcf8f5', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ 
        maxWidth: '850px', 
        margin: '0 auto', 
        backgroundColor: 'white', 
        borderRadius: '15px', 
        overflow: 'hidden', 
        boxShadow: '0 10px 40px rgba(0,0,0,0.05)' 
      }}>
        
        <img 
          src={post.ImageUrl || post.imageUrl} 
          alt={post.Title || post.title} 
          style={{ width: '100%', height: '450px', objectFit: 'cover' }} 
        />
        
        <div style={{ padding: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '11px', letterSpacing: '2px', marginBottom: '20px', textTransform: 'uppercase' }}>
            <span>{post.Category || post.category || "GENEL"}</span>
            <span>{new Date(displayDate).toLocaleDateString('tr-TR')}</span>
          </div>

          <h1 style={{ fontFamily: 'serif', color: '#4a3f35', fontSize: '2.2rem', marginBottom: '25px', lineHeight: '1.2' }}>
            {post.Title || post.title}
          </h1>
          
          <p style={{ color: '#555', lineHeight: '1.8', fontSize: '1.05rem', textAlign: 'justify', whiteSpace: 'pre-wrap' }}>
            {post.Content || post.content}
          </p>

          <div style={{ 
            marginTop: '50px', 
            borderTop: '1px solid #eee', 
            paddingTop: '30px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <button 
              onClick={() => navigate(-1)} 
              style={{ background: 'none', border: 'none', color: '#4a3f35', fontWeight: 'bold', cursor: 'pointer', fontSize: '11px' }}
            >
              ← GERİ DÖN
            </button>
        
            {isLoggedIn && (
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => navigate(`/edit-post/${id}`)}
                  style={{ backgroundColor: '#4a3f35', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontSize: '10px', fontWeight: 'bold' }}
                >
                  DÜZENLE
                </button>
                <button 
                  onClick={() => {
                    if(window.confirm("Bu yazıyı silmek istediğinize emin misiniz?")) {
                      deletePost(id).then(() => navigate('/'));
                    }
                  }}
                  style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontSize: '10px', fontWeight: 'bold' }}
                >
                  SİL
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;