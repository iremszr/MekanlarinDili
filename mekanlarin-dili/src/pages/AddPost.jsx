import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddPost = () => {
  const [post, setPost] = useState({ title: "", content: "", imageUrl: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  
      await axios.post("http://localhost:5049/api/Posts", post);
      alert("Stil dosyası başarıyla kaydedildi!");
      navigate("/"); 
    } catch (error) {
      console.error("Ekleme hatası:", error);
      alert("Bir hata oluştu. Lütfen Backend'in (dotnet run) çalıştığından emin olun.");
    }
  };

  return (
    <div className="container mt-5 pb-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          
          <div className="text-center mb-4">
            <h3 className="fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>Yeni Stil Dosyası</h3>
            <div className="mx-auto mt-2" style={{ width: '50px', height: '2px', backgroundColor: '#333' }}></div>
          </div>

          <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
            
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted text-uppercase">Tasarım Başlığı</label>
              <input 
                type="text" 
                className="form-control form-control-lg border-0 bg-light" 
                style={{ fontSize: '0.9rem' }}
                placeholder="Örn: Modern Minimalizm: Sade Çizgiler"
                onChange={(e) => setPost({...post, title: e.target.value})} 
                required 
              />
            </div>

            
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted text-uppercase">Görsel URL</label>
              <input 
                type="text" 
                className="form-control form-control-lg border-0 bg-light" 
                style={{ fontSize: '0.9rem' }}
                placeholder="Unsplash fotoğraf linkini buraya yapıştırın..."
                onChange={(e) => setPost({...post, imageUrl: e.target.value})} 
              />
            </div>

            
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted text-uppercase">İçerik Detayları</label>
              <textarea 
                className="form-control border-0 bg-light" 
                rows="8" 
                style={{ fontSize: '0.9rem', resize: 'none' }}
                placeholder="Mekanın ruhunu, kullanılan dokuları ve stil detaylarını uzunca anlatın..."
                onChange={(e) => setPost({...post, content: e.target.value})} 
                required
              ></textarea>
            </div>

            
            <button type="submit" className="btn btn-dark w-100 py-2 fw-bold" style={{ borderRadius: '8px', letterSpacing: '1px' }}>
              STİL DOSYASINI YAYINLA
            </button>
          </form>
          
          <div className="text-center mt-4">
            <button onClick={() => navigate("/")} className="btn btn-link text-muted text-decoration-none small">
              ← Vazgeç ve Listeye Dön
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPost;