import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const isAdmin = userRole === 'admin';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('isPaid');
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav style={{ background: '#1976d2', color: 'white', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: 'none', color: 'white', marginRight: 16, cursor: 'pointer' }}>
          🏠 Dashboard
        </button>
        <button onClick={() => navigate('/statistics')} style={{ background: 'transparent', border: 'none', color: 'white', marginRight: 16, cursor: 'pointer' }}>
          📊 İstatistikler
        </button>
        <button onClick={() => navigate('/profile')} style={{ background: 'transparent', border: 'none', color: 'white', marginRight: 16, cursor: 'pointer' }}>
          👤 Profil
        </button>
        {isAdmin && (
          <button onClick={() => navigate('/admin')} style={{ background: 'transparent', border: 'none', color: 'white', marginRight: 16, cursor: 'pointer' }}>
            ⚙️ Admin Panel
          </button>
        )}
        <button onClick={() => navigate('/payment')} style={{ background: 'transparent', border: 'none', color: 'white', marginRight: 16, cursor: 'pointer' }}>
          💳 Ödeme
        </button>
      </div>
      <div>
        <span style={{ marginRight: 16 }}>{isAdmin ? 'Admin' : 'Kullanıcı'}</span>
        <button onClick={handleLogout} style={{ background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: 4, cursor: 'pointer' }}>
          Çıkış
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
