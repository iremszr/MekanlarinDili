import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNext = () => {
    if (step === 1 && (!formData.firstName || !formData.lastName)) {
      alert('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    setStep(2);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Şifreler birbiriyle eşleşmiyor!');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5049/api/Auth/register', {
        username: formData.email, 
        password: formData.password
      });

      if (response.status === 200 || response.status === 201) {
        alert('Kayıt başarılı! Giriş yapabilirsiniz.');
        navigate('/login');
      }
    } catch {
      alert('Kayıt sırasında bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>ÜYE OL</h2>
        
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressStep, backgroundColor: step >= 1 ? '#4a3f35' : '#ddd' }}></div>
          <div style={{ ...styles.progressStep, backgroundColor: step >= 2 ? '#4a3f35' : '#ddd' }}></div>
        </div>
        <p style={styles.stepTitle}>Adım {step} / 2</p>

        <form style={styles.form}>
          {step === 1 && (
            <>
              <div style={styles.inputGroup}>
                <label style={styles.label}>AD</label>
                <input
                  name="firstName"
                  style={styles.input}
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>SOYAD</label>
                <input
                  name="lastName"
                  style={styles.input}
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="button" style={styles.outlineBtn} onClick={handleNext}>
                İLERİ →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div style={styles.inputGroup}>
                <label style={styles.label}>E-POSTA</label>
                <input
                  type="email"
                  name="email"
                  style={styles.input}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>ŞİFRE</label>
                <input
                  type="password"
                  name="password"
                  style={styles.input}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>ŞİFRE TEKRAR</label>
                <input
                  type="password"
                  name="confirmPassword"
                  style={styles.input}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={styles.buttonGroup}>
                <button type="button" style={styles.backBtn} onClick={() => setStep(1)}>
                  ← GERİ
                </button>
                <button type="submit" style={styles.outlineBtn} onClick={handleRegister} disabled={loading}>
                  {loading ? 'KAYDEDİLİYOR...' : 'KAYIT OL'}
                </button>
              </div>
            </>
          )}

          <p style={styles.loginText} onClick={() => navigate('/login')}>
            Zaten hesabınız var mı? <b>Giriş Yapın</b>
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
  progressBar: { display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '8px' },
  progressStep: { width: '35px', height: '3px', borderRadius: '2px', transition: '0.3s' },
  stepTitle: { fontSize: '11px', color: '#b5a496', marginBottom: '16px' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px', textAlign: 'left' },
  label: { fontSize: '10px', fontWeight: '800', color: '#4a3f35', letterSpacing: '0.5px' },
  input: { padding: '12px', border: '1px solid #f0f0f0', borderRadius: '10px', backgroundColor: '#fafafa', outline: 'none', fontSize: '13px', width: '100%', boxSizing: 'border-box' },
  buttonGroup: { display: 'flex', gap: '10px', marginTop: '4px' },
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
    flex: 1
  },
  backBtn: { 
    padding: '11px', 
    background: 'none', 
    color: '#b5a496', 
    border: '1px solid #ddd', 
    borderRadius: '10px', 
    fontWeight: 'bold', 
    cursor: 'pointer',
    flex: 1,
    fontSize: '12px'
  },
  loginText: { fontSize: '11px', color: '#b5a496', cursor: 'pointer', marginTop: '6px' }
};

export default Register;