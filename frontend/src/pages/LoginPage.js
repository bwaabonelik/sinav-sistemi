import React, { useState } from 'react';
import axios from 'axios';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    console.log('Giriş denemesi:', { email, password });
    try {
      console.log('API çağrısı başlatılıyor...');
      const res = await axios.post('http://localhost:3001/api/auth/login', { email, password });
      console.log('API yanıtı:', res.data);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      
      // Sayfayı yenile ki App.js authentication state'i güncellenir
      console.log('Giriş başarılı, yönlendiriliyor...');
      if (res.data.user.role === 'admin') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error('Giriş hatası:', err);
      console.error('Hata detayı:', err.response?.data);
      setError(err.response?.data?.message || 'Backend sunucusuna bağlanılamıyor. Sunucu çalışıyor mu?');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16
    }}>
      <div style={{ 
        maxWidth: 450, 
        width: '100%',
        background: 'white',
        borderRadius: 20,
        padding: 40,
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        {/* Logo ve Başlık */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎯</div>
          <h1 style={{ 
            margin: 0, 
            color: '#2d3436',
            fontSize: '2rem',
            fontWeight: 'bold'
          }}>BWA Sınav Sistemi</h1>
          <p style={{ color: '#636e72', margin: '8px 0 0 0' }}>
            Hesabınıza giriş yapın
          </p>
        </div>
      
        {/* Demo Hesap Bilgileri */}
        <div style={{ 
          background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)', 
          color: 'white',
          padding: 20, 
          marginBottom: 24, 
          borderRadius: 12
        }}>
          <h4 style={{ margin: '0 0 12px 0', display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: 8 }}>🚀</span>
            Demo Hesaplar
          </h4>
          <div style={{ fontSize: '14px', marginBottom: 16, opacity: 0.9 }}>
            <div style={{ marginBottom: 8 }}>
              <strong>👨‍💼 Admin:</strong> admin@bwa.com / admin123
            </div>
            <div>
              <strong>👤 Kullanıcı:</strong> demo@test.com / demo123
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button 
              type="button" 
              onClick={() => {setEmail('admin@bwa.com'); setPassword('admin123');}}
              style={{ 
                flex: 1,
                background: 'rgba(255,255,255,0.2)', 
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)', 
                padding: '10px 16px', 
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
            >
              👨‍💼 Admin
            </button>
            <button 
              type="button" 
              onClick={() => {setEmail('demo@test.com'); setPassword('demo123');}}
              style={{ 
                flex: 1,
                background: 'rgba(255,255,255,0.2)', 
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)', 
                padding: '10px 16px', 
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
            >
              👤 Demo
            </button>
          </div>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 20 }}>
            <input 
              type="email" 
              placeholder="📧 E-posta adresiniz" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '16px 20px',
                border: '2px solid #e9ecef',
                borderRadius: 12,
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#74b9ff'}
              onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
            />
          </div>
          
          <div style={{ marginBottom: 24 }}>
            <input 
              type="password" 
              placeholder="🔒 Şifreniz" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '16px 20px',
                border: '2px solid #e9ecef',
                borderRadius: 12,
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#74b9ff'}
              onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
            />
          </div>
          
          <button 
            type="submit" 
            style={{ 
              width: '100%',
              background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
              color: 'white',
              border: 'none',
              padding: '16px 24px',
              borderRadius: 12,
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 4px 15px rgba(116, 185, 255, 0.4)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(116, 185, 255, 0.6)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(116, 185, 255, 0.4)';
            }}
          >
            🚀 Giriş Yap
          </button>
        </form>
        
        {error && (
          <div style={{ 
            color: '#d63031', 
            marginTop: 20,
            padding: 16,
            background: '#ffe0e0',
            borderRadius: 8,
            border: '1px solid #fab1a0',
            textAlign: 'center'
          }}>
            ❌ {error}
          </div>
        )}
        
        <div style={{ 
          marginTop: 32, 
          textAlign: 'center',
          padding: 20,
          background: '#f8f9fa',
          borderRadius: 12
        }}>
          <span style={{ color: '#636e72' }}>Hesabınız yok mu? </span>
          <a 
            href="/register" 
            style={{ 
              color: '#74b9ff', 
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            Kayıt Ol
          </a>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
