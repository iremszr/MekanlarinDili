import React from 'react';
import { useNavigate } from 'react-router-dom';

const Iletisim = () => {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#fcf8f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ 
        backgroundColor: '#4a3f35', 
        maxWidth: '400px', 
        width: '100%', 
        padding: '50px 30px', 
        borderRadius: '15px', 
        boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
        textAlign: 'center',
        color: 'white'
      }}>
        <h3 style={{ fontFamily: 'serif', letterSpacing: '6px', marginBottom: '40px', textTransform: 'uppercase', fontSize: '1.1rem' }}>İLETİŞİM</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', alignItems: 'flex-start', maxWidth: '280px', margin: '0 auto' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
             <img src="https://cdn-icons-png.flaticon.com/512/542/542689.png" width="18" style={{ filter: 'invert(1)' }} alt="mail" />
            <span style={{ fontSize: '13px', opacity: '0.9' }}>info@mekanlarindili.com</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" 
              width="18" 
              alt="instagram" 
            />
            <span style={{ fontSize: '13px', opacity: '0.9' }}>@mekanlarindili</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" width="20" alt="youtube" />
            <span style={{ fontSize: '13px', opacity: '0.9' }}>Mekanların Dili TV</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png" 
              width="18" 
              alt="pinterest" 
            />
            <span style={{ fontSize: '13px', opacity: '0.9' }}>pinterest.com/mekanlarindili</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            marginTop: '50px', 
            backgroundColor: 'white', 
            color: '#4a3f35', 
            border: 'none', 
            padding: '8px 20px', 
            borderRadius: '4px', 
            fontWeight: 'bold', 
            cursor: 'pointer', 
            fontSize: '9px', 
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            transition: '0.3s'
          }}
          onMouseOver={(e) => e.target.style.opacity = '0.8'}
          onMouseOut={(e) => e.target.style.opacity = '1'}
        >
          ANASAYFAYA DÖN
        </button>
      </div>
    </div>
  );
};

export default Iletisim;