import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setIsLoggedIn }) => {
  const [user, setUser] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handlePasswordChange = (e) => {
    setUser({ ...user, password: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5049/api/Auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });

      const textData = await response.text();

      if (!response.ok) {
        throw new Error(`Giriş başarısız! ${textData}`);
      }

      let token = "";
      try {
        const jsonData = JSON.parse(textData);
        token = jsonData.token || jsonData.accessToken || jsonData;
      } catch {
        token = textData;
      }

      if (token) {
        const cleanToken = token.replace(/^"|"$/g, '');
        localStorage.setItem('userToken', cleanToken);

        if (setIsLoggedIn) setIsLoggedIn(true);

        alert("Giriş başarılı!");
        navigate('/');
      }
    } catch (error) {
      console.error("Giriş hatası:", error);
      alert("Hata: " + error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>GİRİŞ YAP</h2>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>E-POSTA / KULLANICI ADI</label>
            <input
              type="text"
              style={styles.input}
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>ŞİFRE</label>
            <input
              type="password"
              style={styles.input}
              value={user.password}
              onChange={handlePasswordChange}
              required
            />
          </div>
          <button type="submit" style={styles.outlineBtn}>GİRİŞ YAP</button>

          <p style={styles.registerText} onClick={() => navigate('/register')}>
            Hesabınız yok mu? <b>Kayıt Olun</b>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#4a3f35', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px' },
  card: { backgroundColor: 'white', padding: '28px 20px', borderRadius: '30px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)', width: '100%', maxWidth: '320px', textAlign: 'center' },
  title: { color: '#4a3f35', fontFamily: 'serif', letterSpacing: '4px', marginBottom: '10px', fontSize: '20px', fontWeight: '300' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px', textAlign: 'left' },
  label: { fontSize: '10px', fontWeight: '800', color: '#4a3f35', letterSpacing: '0.5px' },
  input: { padding: '12px', border: '1px solid #f0f0f0', borderRadius: '10px', backgroundColor: '#fafafa', outline: 'none', fontSize: '13px', width: '100%', boxSizing: 'border-box' },
  outlineBtn: {
    padding: '11px',
    background: 'white',
    color: '#4a3f35',
    border: '2px solid #4a3f35',
    borderRadius: '10px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '12px',
    letterSpacing: '1px',
    marginTop: '4px'
  },
  registerText: { fontSize: '11px', color: '#b5a496', cursor: 'pointer', marginTop: '6px' }
};

export default Login;
