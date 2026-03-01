import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Kategoriler = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();

  const categories = [
    { name: 'Modern', displayName: 'Modern Tasatımlar' },
    { name: 'Bohem', displayName: 'Bohem Tasarımlar' },
    { name: 'Rustik', displayName: 'Rustik Tasarımlar' },
    { name: 'Endüstriyel', displayName: 'Endüstriyel Tasarımlar' }
  ];

  useEffect(() => {
    axios.get('http://localhost:5049/api/Posts')
      .then(res => {
        setPosts(res.data);
      })
      .catch(err => console.error("Veri hatası:", err));
  }, []);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    const filtered = posts.filter(post => {
      const dbCat = (post.category || post.Category || "").toString().trim().toLowerCase();
      return dbCat === categoryName.toLowerCase();
    });
    setFilteredPosts(filtered);
  };

  return (
    <div style={{ backgroundColor: '#fcf8f5', minHeight: '100vh', padding: '60px 20px' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'left', marginBottom: '30px' }}>
          <button 
            onClick={() => navigate('/')} 
            style={{ 
              backgroundColor: '#4a3f35', 
              border: 'none', 
              color: 'white', 
              padding: '12px 25px', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: 'bold', 
              fontSize: '12px',
              transition: '0.3s'
            }}
          >
            ← ANASAYFAYA GERİ DÖN
          </button>
        </div>

        <h2 style={{ textAlign: 'center', color: '#4a3f35', marginBottom: '40px', letterSpacing: '4px', fontFamily: 'serif' }}>STİL KATEGORİLERİ</h2>
        
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '50px', flexWrap: 'wrap' }}>
          {categories.map((cat, index) => (
            <button key={index} onClick={() => handleCategoryClick(cat.name)}
              style={{
                padding: '12px 25px', borderRadius: '30px', 
                border: '2.5px solid #4a3f35',
                backgroundColor: selectedCategory === cat.name ? '#4a3f35' : 'white',
                color: selectedCategory === cat.name ? 'white' : '#4a3f35', 
                cursor: 'pointer', fontWeight: 'bold', transition: '0.3s'
              }}>
              {cat.displayName}
            </button>
          ))}
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 400px))', 
          gap: '30px',
          justifyContent: 'center'
        }}>
          {filteredPosts.map(post => (
            <div key={post.id || post.Id} style={{ backgroundColor: 'white', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
              <img src={post.imageUrl || post.ImageUrl} style={{ width: '100%', height: '220px', objectFit: 'cover' }} alt="mekan" />
              <div style={{ padding: '25px' }}>
                <h3 style={{ color: '#4a3f35', margin: '0 0 10px 0', fontSize: '1.2rem', fontWeight: 'bold' }}>{post.title || post.Title}</h3>
                <p style={{ color: '#777', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {(post.content || post.Content)?.substring(0, 110)}...
                </p>
                <button 
                  onClick={() => navigate(`/post/${post.id || post.Id}`, { state: { selectedCategory: selectedCategory } })}
                  style={{ backgroundColor: '#4a3f35', color: 'white', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', width: '100%', marginTop: '20px', fontWeight: 'bold' }}
                >
                  DEVAMINI OKU...
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedCategory && filteredPosts.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '60px', fontSize: '1.1rem' }}>Bu kategoride henüz bir yazı bulunmuyor.</p>
        )}
      </div>
    </div>
  );
};

export default Kategoriler;