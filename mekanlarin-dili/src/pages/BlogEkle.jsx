import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const BlogEkle = ({ theme }) => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    imageUrl: '',
    content: ''
  });

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch  {
      return false;
    }
  };

  useEffect(() => {
    if (id) {
      console.log("Düzenlenecek ID:", id);
      axios.get(`http://localhost:5049/api/Posts/${id}`)
        .then(res => {
          
          setFormData({
            title: res.data.title || res.data.Title || '',
            category: res.data.category || res.data.Category || '',
            imageUrl: res.data.imageUrl || res.data.ImageUrl || '',
            content: res.data.content || res.data.Content || ''
          });
        })
        .catch(err => {
          console.error("Veri çekme hatası:", err);
        });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValidUrl(formData.imageUrl)) {
      alert("Geçersiz URL. Lütfen geçerli bir görsel URL'si girin.");
      return;
    }
    
    const token = localStorage.getItem('userToken'); 

    if (!token) {
      alert("Lütfen önce sisteme giriş yapın.");
      return;
    }

    try {
      const config = {
        headers: { 'Authorization': `Bearer ${token}` }
      };

      if (id) {
        const updateData = { id: Number(id), ...formData };
        await axios.put(`http://localhost:5049/api/Posts/${id}`, updateData, config);
        alert("Yazı başarıyla güncellendi!");
      } else {
        
        await axios.post('http://localhost:5049/api/Posts', formData, config);
        alert("Yazı başarıyla yayınlandı!");
      }
      
      navigate('/'); 
    } catch (error) {
      console.error("İşlem hatası:", error.response);
      alert("Bir hata oluştu. Lütfen bağlantınızı veya yetkinizi kontrol edin.");
    }
  };

  return (
    <div style={styles(theme).pageWrapper}>
      <div style={styles(theme).card}>
        
        <button onClick={() => navigate('/')} style={styles(theme).backBtn}>
          ← GERİ DÖN
        </button>

        <h2 style={styles(theme).headerTitle}>
          {id ? 'YAZIYI DÜZENLE' : 'YENİ YAZI'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={styles(theme).inputBox}>
            <label style={styles(theme).label}>YAZI BAŞLIĞI</label>
            <input 
              type="text" 
              name="title" 
              placeholder="Örn: Modern Bohem Tasarımlar" 
              value={formData.title} 
              onChange={handleChange} 
              style={styles(theme).input} 
              required 
            />
          </div>

          <div style={styles(theme).inputBox}>
            <label style={styles(theme).label}>KATEGORİ</label>
            <input 
              type="text" 
              name="category" 
              placeholder="Örn: Bohem, Modern, Rustik..." 
              value={formData.category} 
              onChange={handleChange} 
              style={styles(theme).input} 
              required 
            />
          </div>

          <div style={styles(theme).inputBox}>
            <label style={styles(theme).label}>GÖRSEL URL</label>
            <input 
              type="text" 
              name="imageUrl" 
              placeholder="https://algedra.com.tr/gorsel.jpg" 
              value={formData.imageUrl} 
              onChange={handleChange} 
              style={styles(theme).input} 
              required 
            />
          </div>

          <div style={styles(theme).inputBox}>
            <label style={styles(theme).label}>İÇERİK</label>
            <textarea 
              name="content" 
              placeholder="Yazı içeriğini buraya yazın..." 
              rows="5" 
              value={formData.content} 
              onChange={handleChange} 
              style={{ ...styles(theme).input, resize: 'none' }} 
              required
            ></textarea>
          </div>

          <div style={styles(theme).btnGroup}>
            <button type="submit" style={styles(theme).submitBtn}>
              {id ? 'GÜNCELLE' : 'YAYINLA'}
            </button>
            <button type="button" onClick={() => navigate('/')} style={styles(theme).cancelBtn}>
              İPTAL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


const styles = (theme) => ({
  pageWrapper: { backgroundColor: theme === 'light' ? '#fcf8f5' : '#1a1a1a', minHeight: '100vh', padding: '60px 20px', display: 'flex', alignItems: 'center' },
  card: { maxWidth: '480px', margin: '0 auto', backgroundColor: theme === 'light' ? 'white' : '#333', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', position: 'relative', width: '100%' },
  backBtn: { position: 'absolute', left: '20px', top: '20px', background: 'none', border: 'none', color: '#b5a496', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' },
  headerTitle: { textAlign: 'center', color: theme === 'light' ? '#4a3f35' : '#ccc', fontFamily: 'serif', letterSpacing: '2px', marginBottom: '30px', fontSize: '1.6rem' },
  inputBox: { marginBottom: '20px' },
  label: { display: 'block', fontWeight: 'bold', fontSize: '11px', color: theme === 'light' ? '#4a3f35' : '#ccc', marginBottom: '8px', letterSpacing: '1px' },
  input: { width: '100%', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '8px', backgroundColor: theme === 'light' ? '#fafafa' : '#444', fontSize: '14px', boxSizing: 'border-box', outline: 'none', color: theme === 'light' ? '#333' : '#ccc' },
  btnGroup: { display: 'flex', gap: '15px', marginTop: '10px' },
  submitBtn: { flex: 2, padding: '14px', border: 'none', background: '#4a3f35', color: 'white', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', transition: '0.3s' },
  cancelBtn: { flex: 1, padding: '14px', border: '1px solid #eee', background: theme === 'light' ? 'white' : '#444', color: theme === 'light' ? '#999' : '#ccc', borderRadius: '10px', cursor: 'pointer', fontSize: '14px' }
});

export default BlogEkle;