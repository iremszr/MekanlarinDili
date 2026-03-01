import React from 'react';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: '#3d3635', 
      color: '#f5ebe0', 
      padding: '25px 20px', 
      marginTop: 'auto',
      textAlign: 'center',
      borderTop: '3px solid #d5bdaf'
    }}>
      <div style={{ marginBottom: '10px' }}>
        <h4 style={{ 
          letterSpacing: '2px', 
          marginBottom: '15px', 
          fontSize: '14px', 
          fontWeight: 'bold' 
        }}>
          MEKANLARIN DİLİ
        </h4>
        
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '25px', 
          fontSize: '16px', 
          marginBottom: '10px'
        }}>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={socialLinkStyle}>
            <i className="fab fa-instagram" style={{ marginRight: '8px' }}></i> Instagram
          </a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer" style={socialLinkStyle}>
            <i className="fab fa-pinterest" style={{ marginRight: '8px' }}></i> Pinterest
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" style={socialLinkStyle}>
            <i className="fab fa-youtube" style={{ marginRight: '8px' }}></i> YouTube
          </a>
        </div>
      </div>

      <hr style={{ border: '0.5px solid #5d524f', width: '30%', margin: '15px auto' }} />

      <p style={{ 
        fontSize: '10px', 
        opacity: '0.6', 
        letterSpacing: '1px',
        textTransform: 'uppercase'
      }}>
        © 2026 MEKANLARIN DİLİ. TÜM TELİF HAKLARI GİZLİDİR.
      </p>
    </footer>
  );
}

const socialLinkStyle = {
  color: '#f5ebe0',
  textDecoration: 'none',
  display: 'flex',
  alignItems: 'center',
  transition: '0.3s',
  opacity: '0.9'
};