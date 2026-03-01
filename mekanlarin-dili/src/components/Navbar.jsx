import { Link } from 'react-router-dom';

export default function Navbar() {
  const linkStyle = {
    color: '#d5bdaf', 
    textDecoration: 'none',
    fontSize: '15px', 
    fontWeight: '600',
    letterSpacing: '1px',
    textTransform: 'uppercase'
  };

  return (
    <nav style={{ backgroundColor: '#3d3635', padding: '20px 40px', borderBottom: '4px solid #d5bdaf' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#f5ebe0', margin: 0, fontSize: '24px', fontWeight: 'bold', letterSpacing: '2px' }}>
          MEKANLARIN DİLİ
        </h1>
        <Link to="/login" style={{ 
          color: '#f5ebe0', textDecoration: 'none', padding: '8px 20px', 
          border: '1px solid #d5bdaf', borderRadius: '4px', fontSize: '13px' 
        }}>
          GİRİŞ YAP
        </Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
        <Link to="/" style={linkStyle}>Anasayfa</Link>
        <Link to="/kategoriler" style={linkStyle}>Kategoriler</Link>
        <Link to="/blog" style={linkStyle}>Blog</Link>
        <Link to="/iletisim" style={linkStyle}>İletişim</Link>
      </div>
    </nav>
  );
}