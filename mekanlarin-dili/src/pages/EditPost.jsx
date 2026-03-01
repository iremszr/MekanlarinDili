import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById, updatePost } from '../services/blogService';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [postData, setPostData] = useState({
    Title: '',
    Content: '',
    ImageUrl: '',
    Category: ''
  });

  useEffect(() => {
    getPostById(id).then(data => {
      setPostData({
        Title: data.Title || data.title,
        Content: data.Content || data.content,
        ImageUrl: data.ImageUrl || data.imageUrl,
        Category: data.Category || data.category
      });
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePost(id, postData);
      alert("Yazı başarıyla güncellendi!");
      navigate(`/post/${id}`); 
    } catch  {
      alert("Güncelleme sırasında bir hata oluştu.");
    }
  };

  const handleChange = (e) => {
    setPostData({ ...postData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ backgroundColor: '#fcf8f5', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontFamily: 'serif', color: '#4a3f35', textAlign: 'center', marginBottom: '30px' }}>YAZIYI DÜZENLE</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            name="Title" 
            value={postData.Title} 
            onChange={handleChange} 
            placeholder="Başlık" 
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} 
            required 
          />
          <input 
            name="Category" 
            value={postData.Category} 
            onChange={handleChange} 
            placeholder="Kategori (Modern, Bohem vb.)" 
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} 
          />
          <input 
            name="ImageUrl" 
            value={postData.ImageUrl} 
            onChange={handleChange} 
            placeholder="Görsel URL" 
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} 
          />
          <textarea 
            name="Content" 
            value={postData.Content} 
            onChange={handleChange} 
            placeholder="İçerik..." 
            rows="8" 
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd', resize: 'none' }} 
            required 
          />
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ flex: 1, backgroundColor: '#4a3f35', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>GÜNCELLE</button>
            <button type="button" onClick={() => navigate(-1)} style={{ flex: 1, backgroundColor: '#eee', color: '#4a3f35', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer' }}>İPTAL</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPost;