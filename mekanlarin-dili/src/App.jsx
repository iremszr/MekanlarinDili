import React, { useEffect, useState, useRef } from 'react';
import { Routes, Route, useNavigate, useParams, useLocation, Navigate } from 'react-router-dom';
import HomeSlider from './components/HomeSlider';
import Login from './pages/Login';
import Register from './pages/Register';
import Kategoriler from './pages/Kategoriler';
import Iletisim from './pages/Iletisim';
import BlogEkle from './pages/BlogEkle';
import { getPosts, deletePost } from './services/blogService';
 
const HomePage = ({ posts, setPosts, isLoggedIn, handleLogout, navigate, loading, styles, theme, toggleTheme }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const scrollRef = useRef(null);
  const location = useLocation();
 
  const currentFilter = location.state?.selectedCategory || 'all';
  const [activeIndex, setActiveIndex] = useState(0);
 
  const filteredPosts = currentFilter === 'all'
    ? posts
    : posts.filter(post => {
        const postCat = (post.category || post.Category || "").toString();
        return postCat.toLowerCase() === currentFilter.toLowerCase();
      });
 
  useEffect(() => {
    if (loading || filteredPosts.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % filteredPosts.length;
        if (scrollRef.current) {
          const cardWidth = 285;
          scrollRef.current.scrollTo({ left: nextIndex * cardWidth, behavior: 'smooth' });
        }
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [loading, filteredPosts.length]);
 
  const handleManualScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / 285);
      setActiveIndex(index);
    }
  };
 
  const scrollToCard = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: index * 285, behavior: 'smooth' });
      setActiveIndex(index);
    }
  };
 
  const handleDelete = async (postId) => {
    if (window.confirm("Bu yazıyı silmek istediğinize emin misiniz?")) {
      try {
        await deletePost(postId);
        setPosts(prev => prev.filter(p => (p.id || p.Id) !== postId));
        alert("Yazı başarıyla silindi.");
      } catch {
        alert("Silme işlemi başarısız.");
      }
    }
  };
 
  return (
    <div style={{ backgroundColor: theme === 'light' ? '#fcf8f5' : '#1a1a1a', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        .nav-item { position: relative; cursor: pointer; padding: 5px 10px; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 4px; transition: 0.3s; color: white; }
        .nav-item:hover { color: #d4a373 !important; transform: translateY(-2px); }
        .dropdown-container { position: relative; display: inline-block; }
        .dropdown-menu-custom { position: absolute; top: 100%; left: 0; background: ${theme === 'light' ? 'white' : '#333'}; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.15); min-width: 180px; z-index: 9999; padding: 10px 0; border: 1px solid #f0f0f0; }
        .dropdown-item-custom { padding: 10px 20px; color: ${theme === 'light' ? '#4a3f35' : '#ccc'}; font-size: 11px; font-weight: 700; text-align: left; cursor: pointer; border-bottom: 1px solid #f9f9f9; }
        .dropdown-item-custom:hover { background-color: ${theme === 'light' ? '#fcf8f5' : '#444'}; color: #d4a373; padding-left: 25px; }
        .card-slider-wrapper { width: 100%; display: flex; flex-direction: column; align-items: center; }
        .card-slider-container { display: flex; overflow-x: auto; gap: 25px; scrollbar-width: none; padding: 20px 0; width: 100%; justify-content: ${filteredPosts.length <= 3 ? 'center' : 'flex-start'}; scroll-snap-type: x mandatory; }
        .card-slider-container::-webkit-scrollbar { display: none; }
        .blog-card { min-width: 260px; max-width: 260px; border-radius: 18px; display: flex; flex-direction: column; background: ${theme === 'light' ? 'white' : '#333'}; padding: 15px; box-shadow: 0 8px 25px rgba(0,0,0,0.05); position: relative; flex-shrink: 0; transition: all 0.4s ease; cursor: pointer; scroll-snap-align: center; }
        .blog-card:hover { transform: translateY(-12px); box-shadow: 0 15px 35px rgba(0,0,0,0.1); }
        .card-img { width: 100%; height: 160px; object-fit: cover; border-radius: 14px; margin-bottom: 8px; }
        .card-meta { font-size: 10px; color: #b5a496; margin-bottom: 5px; font-weight: bold; text-align: left; }
        .card-title { font-size: 13px; margin: 5px 0; min-height: 40px; color: ${theme === 'light' ? '#4a3f35' : '#ccc'}; font-weight: 800; line-height: 1.3; text-align: left; }
        .clamp-text { font-size: 11px; color: ${theme === 'light' ? '#777' : '#aaa'}; line-height: 1.5; height: 3em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; margin-bottom: 15px; text-align: left; }
        .dots-container { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 10px; margin-bottom: 40px; }
        .indicator-dot { width: 9px; height: 9px; border-radius: 50%; border: 1.5px solid #4a3f35; cursor: pointer; transition: 0.3s; }
        .indicator-dot.active { background-color: #4a3f35; transform: scale(1.3); }
        .admin-actions { position: absolute; bottom: 12px; right: 12px; display: flex; gap: 6px; }
        .btn-adm { font-size: 9px; padding: 4px 10px; border-radius: 6px; border: none; font-weight: bold; cursor: pointer; }
        .btn-edt { background: #f3e9dc; color: #a68a64; }
        .btn-del { background: #fbe9e7; color: #d32f2f; }
      `}</style>
 
      <nav style={styles.header}>
        <div className="container">
          <div style={styles.topBar}>
            <h1 style={styles.brand} onClick={() => { navigate('/', { state: { selectedCategory: 'all' } }); }}>MEKANLARIN DİLİ</h1>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <button onClick={toggleTheme} style={{ backgroundColor: 'transparent', border: '1px solid white', color: 'white', padding: '6px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}>
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
              <button style={styles.loginBtn} onClick={() => isLoggedIn ? handleLogout() : navigate('/login')}>
                  {isLoggedIn ? 'ÇIKIŞ YAP' : 'GİRİŞ YAP'}
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '15px' }}>
            <span onClick={() => { navigate('/', { state: { selectedCategory: 'all' } }); }} className="nav-item">ANASAYFA</span>
            <div className="dropdown-container">
              <div className="nav-item" onClick={() => setActiveDropdown(activeDropdown === 'kat' ? null : 'kat')}>KATEGORİLER ▾</div>
              {activeDropdown === 'kat' && (
                <div className="dropdown-menu-custom">
                  {['Modern', 'Rustik', 'Endüstriyel', 'Bohem'].map(c => (
                    <div key={c} className="dropdown-item-custom" onClick={() => { navigate('/', { state: { selectedCategory: c } }); setActiveDropdown(null); }}>{c} Tasarımlar</div>
                  ))}
                </div>
              )}
            </div>
            <div className="dropdown-container">
              <div className="nav-item" onClick={() => setActiveDropdown(activeDropdown === 'blog' ? null : 'blog')}>BLOG EKLE ▾</div>
              {activeDropdown === 'blog' && (
                <div className="dropdown-menu-custom">
                  <div className="dropdown-item-custom" onClick={() => { if (!isLoggedIn) { alert("Lütfen giriş yapın."); navigate('/login'); } else { navigate('/blog-ekle'); } setActiveDropdown(null); }}>Yeni Yazı Ekle</div>
                </div>
              )}
            </div>
            <div className="dropdown-container">
              <div className="nav-item" onClick={() => setActiveDropdown(activeDropdown === 'iletisim' ? null : 'iletisim')}>İLETİŞİM ▾</div>
              {activeDropdown === 'iletisim' && (
                <div className="dropdown-menu-custom">
                  <div className="dropdown-item-custom" onClick={() => { navigate('/iletisim'); setActiveDropdown(null); }}>Bize Ulaşın</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
 
      <div className="container" style={{ textAlign: 'center', flex: 1, marginTop: '30px' }}>
        {currentFilter !== 'all' && (
          <div style={{ textAlign: 'left', marginBottom: '20px', paddingLeft: '20px' }}>
            <button onClick={() => { navigate('/', { state: { selectedCategory: 'all' } }); }} style={{ cursor: 'pointer', background: theme === 'light' ? '#fff' : '#444', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', color: theme === 'light' ? '#4a3f35' : '#ccc', fontSize: '12px', border: '1px solid #ddd' }}>← ANASAYFAYA DÖN</button>
          </div>
        )}
 
        {currentFilter === 'all' && <section style={styles.sliderWrapper}><HomeSlider /></section>}
        <main>
          <h3 style={{ fontFamily: 'serif', letterSpacing: '6px', color: theme === 'light' ? '#4a3f35' : '#ccc', textTransform: 'uppercase', marginBottom: '25px', fontSize: '15px' }}>
            {currentFilter === 'all' ? 'SON STİL DOSYALARI' : `${currentFilter.toUpperCase()} TASARIMLAR`}
          </h3>
         
          <div className="card-slider-wrapper">
            <div className="card-slider-container" ref={scrollRef} onScroll={handleManualScroll}>
              {loading ? (
                <div style={{ padding: '40px', fontWeight: 'bold' }}>YÜKLENİYOR...</div>
              ) : (
                filteredPosts.map((post) => (
                  <div key={post.id || post.Id} className="blog-card">
                    <img src={post.imageUrl || post.ImageUrl} alt="post" className="card-img" />
                    <div className="card-meta">{post.author || 'Admin'} • {post.date || '18.02.2026'}</div>
                    <h4 className="card-title">{post.title || post.Title}</h4>
                    <p className="clamp-text">{post.content || post.Content}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <button onClick={() => { if (!isLoggedIn) { navigate('/login'); } else { navigate(`/post/${post.id || post.Id}`, { state: { selectedCategory: currentFilter } }); } }} style={{ backgroundColor: '#4a3f35', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '10px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}>DEVAMINI OKU</button>
                      {isLoggedIn && (
                        <div className="admin-actions">
                          <button className="btn-adm btn-edt" onClick={(e) => { e.stopPropagation(); navigate(`/blog-duzenle/${post.id || post.Id}`); }}>DÜZENLE</button>
                          <button className="btn-adm btn-del" onClick={(e) => { e.stopPropagation(); handleDelete(post.id || post.Id); }}>SİL</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
           
            {!loading && filteredPosts.length > 0 && (
              <div className="dots-container">
                {filteredPosts.map((_, idx) => (
                  <div key={idx} className={`indicator-dot ${activeIndex === idx ? 'active' : ''}`} onClick={() => scrollToCard(idx)} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
 
      <footer style={{ backgroundColor: theme === 'light' ? '#4a3f35' : '#2a2a2a', padding: '40px 0 20px 0', marginTop: 'auto', textAlign: 'center' }}>
        <h2 style={{ color: 'white', letterSpacing: '6px', fontSize: '18px', fontFamily: 'serif' }}>MEKANLARIN DİLİ</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', margin: '20px 0' }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" width="22" alt="ig" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png" width="22" alt="pin" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" width="26" alt="yt" />
        </div>
        <p style={{ fontSize: '10px', color: 'white', opacity: '0.5' }}>© 2026 MEKANLARIN DİLİ. TÜM HAKLARI SAKLIDIR.</p>
      </footer>
    </div>
  );
};
 
const PostDetail = ({ posts, setPosts, isLoggedIn, navigate, theme }) => {
  const { id } = useParams();
  const location = useLocation();
  const backToFilter = location.state?.selectedCategory || 'all';
  const post = posts.find(p => String(p.id || p.Id) === String(id));
 
  const handleDeleteDetail = async (postId) => {
    if (window.confirm("Bu yazıyı silmek istediğinize emin misiniz?")) {
      try {
        await deletePost(postId);
        setPosts(prev => prev.filter(p => (p.id || p.Id) !== postId));
        alert("Yazı başarıyla silindi.");
        navigate('/', { state: { selectedCategory: backToFilter } });
      } catch {
        alert("Silme işlemi başarısız.");
      }
    }
  };
 
  if (!post) return <div style={{ textAlign: 'center', padding: '100px', fontWeight: 'bold' }}>YÜKLENİYOR...</div>;
 
  return (
    <div style={{ backgroundColor: theme === 'light' ? '#fcf8f5' : '#1a1a1a', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: theme === 'light' ? 'white' : '#333', padding: '45px', borderRadius: '25px', boxShadow: '0 5px 30px rgba(0,0,0,0.05)' }}>
        <button onClick={() => navigate('/', { state: { selectedCategory: backToFilter } })} style={{ marginBottom: '30px', cursor: 'pointer', background: theme === 'light' ? '#fcf8f5' : '#444', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', color: theme === 'light' ? '#4a3f35' : '#ccc', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #ddd' }}>← ANASAYFAYA DÖN</button>
        <img src={post.imageUrl || post.ImageUrl} style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', borderRadius: '20px', marginBottom: '35px' }} alt="post" />
        <div style={{ fontSize: '12px', color: '#b5a496', fontWeight: 'bold', marginBottom: '10px', textAlign: 'left' }}>{post.author || 'Admin'} • {post.date || '18.02.2026'}</div>
        <h1 style={{ color: theme === 'light' ? '#4a3f35' : '#ccc', fontFamily: 'serif', fontSize: '26px', marginBottom: '22px', textAlign: 'left' }}>{post.title || post.Title}</h1>
        <p style={{ lineHeight: '1.9', color: theme === 'light' ? '#555' : '#aaa', textAlign: 'justify', fontSize: '15px', whiteSpace: 'pre-line' }}>{post.content || post.Content}</p>
        {isLoggedIn && (
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '40px', borderTop: '1px solid #f0f0f0', paddingTop: '25px' }}>
            <button onClick={() => navigate(`/blog-duzenle/${post.id || post.Id}`)} style={{ padding: '10px 25px', borderRadius: '8px', border: 'none', background: '#f3e9dc', color: '#a68a64', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>DÜZENLE</button>
            <button onClick={() => handleDeleteDetail(post.id || post.Id)} style={{ padding: '10px 25px', borderRadius: '8px', border: 'none', background: '#fbe9e7', color: '#d32f2f', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>SİL</button>
          </div>
        )}
      </div>
    </div>
  );
};
 
 
export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('userToken'));
  const [theme, setTheme] = useState('light');
  const navigate = useNavigate();
 
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
 
  useEffect(() => {
    getPosts().then(data => {
      if (data && Array.isArray(data)) setPosts(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);
 
  const handleLogout = () => {
    localStorage.removeItem('userToken');
    setIsLoggedIn(false);
    navigate('/');
  };
 
  const styles = {
    header: { backgroundColor: theme === 'light' ? '#4a3f35' : '#2a2a2a', padding: '30px 0 15px 0', color: 'white' },
    topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 5%' },
    brand: { fontSize: '24px', letterSpacing: '6px', cursor: 'pointer', textTransform: 'uppercase', fontFamily: 'serif', fontWeight: '300' },
    loginBtn: { backgroundColor: 'transparent', border: '1px solid white', color: 'white', padding: '6px 15px', borderRadius: '5px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' },
    sliderWrapper: { maxWidth: '1100px', margin: '30px auto', borderRadius: '20px', overflow: 'hidden' }
  };
 
  return (
    <Routes>
      <Route path="/" element={<HomePage posts={posts} setPosts={setPosts} isLoggedIn={isLoggedIn} handleLogout={handleLogout} navigate={navigate} loading={loading} styles={styles} theme={theme} toggleTheme={toggleTheme} />} />
      <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
      <Route path="/register" element={<Register />} />
      <Route path="/post/:id" element={<PostDetail posts={posts} setPosts={setPosts} isLoggedIn={isLoggedIn} navigate={navigate} theme={theme} />} />
      <Route path="/blog-ekle" element={<BlogEkle theme={theme} />} />
      <Route path="/blog-duzenle/:id" element={<BlogEkle theme={theme} />} />
      <Route path="/iletisim" element={<Iletisim navigate={navigate} styles={styles} />} />
      <Route path="/kategoriler" element={<Kategoriler />} />
    </Routes>
  );
}
 
 