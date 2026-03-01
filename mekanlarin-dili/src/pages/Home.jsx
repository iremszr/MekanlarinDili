import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css"; 
import "./App.css";

const Home = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [sliders, setSliders] = useState([]);

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const response = await axios.get("http://localhost:5049/api/Slider");
        setSliders(response.data);
      } catch (error) {
        console.error("Slider verileri yüklenemedi:", error);
      }
    };
    fetchSliders();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    setIsLoggedIn(false);
    alert("Oturum kapatıldı.");
    navigate("/");
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="logo">MEKANLARIN DİLİ</div>
        <div className="nav-links">
          <a href="#stiller">STİLLER</a>
          <a href="#dosyalar">DOSYALAR</a>
          <a href="#hakkimda">HAKKIMDA</a>
        </div>
        <div className="auth-section">
          {isLoggedIn ? (
            <>
              <button onClick={() => navigate("/add-post")} className="admin-btn">YAZI EKLE</button>
              <button onClick={handleLogout} className="logout-btn">ÇIKIŞ YAP</button>
            </>
          ) : (
            <button onClick={() => navigate("/login")} className="login-btn">GİRİŞ YAP</button>
          )}
        </div>
      </nav>

      <div className="hero-section">
        {sliders.length > 0 ? (
          <img src={sliders[0].imageUrl} alt="Mekan Tasarımı" className="hero-image" />
        ) : (
          <div className="hero-placeholder">
            <h1>MEKANLARIN DİLİ: STİL DOSYALARI</h1>
            <p>İç mimarlık dünyasına dair her şey...</p>
          </div>
        )}
      </div>

      <section id="stiller" className="content-section">
        <h2>Son Paylaşımlar</h2>
        
        <div className="posts-grid">
          
        </div>
      </section>
    </div>
  );
};

export default Home;