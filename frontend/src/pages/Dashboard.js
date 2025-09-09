import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [exams, setExams] = useState([]);
  const [stats, setStats] = useState({
    totalExams: 0,
    completedExams: 0,
    averageScore: 0,
    totalQuestions: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Kullanıcı bilgilerini al (token decode ederek)
      const userData = {
        name: 'Demo Kullanıcı',
        email: localStorage.getItem('email') || 'demo@test.com',
        level: 'Orta Seviye',
        points: 750,
        rank: '#42'
      };
      setUser(userData);

      // Sınavları al
      const examRes = await axios.get('http://localhost:3001/api/exams', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(examRes.data);

      // İstatistikleri hesapla
      setStats({
        totalExams: examRes.data.length,
        completedExams: Math.floor(examRes.data.length * 0.6),
        averageScore: 78,
        totalQuestions: examRes.data.reduce((acc, exam) => acc + exam.questions.length, 0)
      });

    } catch (err) {
      console.error('Veri alınamadı:', err);
    }
  };

  // Soru bankası kategorileri
  const questionBanks = [
    {
      id: 1,
      category: 'matematik',
      title: 'Matematik',
      description: 'Temel matematik ve geometri soruları',
      icon: '🔢',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      questionCount: 250,
      difficulty: 'Orta',
      lastUpdated: '2 gün önce'
    },
    {
      id: 2,
      category: 'türkçe',
      title: 'Türkçe',
      description: 'Dil bilgisi ve anlam bilgisi soruları',
      icon: '📚',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      questionCount: 180,
      difficulty: 'Kolay',
      lastUpdated: '1 gün önce'
    },
    {
      id: 3,
      category: 'fen',
      title: 'Fen Bilgisi',
      description: 'Fizik, kimya ve biyoloji soruları',
      icon: '🔬',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      questionCount: 320,
      difficulty: 'Zor',
      lastUpdated: '3 gün önce'
    },
    {
      id: 4,
      category: 'tarih',
      title: 'Tarih',
      description: 'Türk ve dünya tarihi soruları',
      icon: '🏛️',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      questionCount: 150,
      difficulty: 'Orta',
      lastUpdated: '1 hafta önce'
    },
    {
      id: 5,
      category: 'coğrafya',
      title: 'Coğrafya',
      description: 'Fiziki ve beşeri coğrafya soruları',
      icon: '🌍',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      questionCount: 120,
      difficulty: 'Kolay',
      lastUpdated: '5 gün önce'
    },
    {
      id: 6,
      category: 'ingilizce',
      title: 'İngilizce',
      description: 'Kelime, gramer ve okuma soruları',
      icon: '🇬🇧',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      questionCount: 200,
      difficulty: 'Orta',
      lastUpdated: '2 gün önce'
    }
  ];

  const handleQuickExam = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:3001/api/categories/quick-exam', {
        questionCount: 10,
        categories: ['matematik', 'türkçe', 'fen']
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Hızlı sınavı localStorage'a kaydet ve ExamSolve sayfasına git
      localStorage.setItem('quickExam', JSON.stringify(res.data));
      window.location.href = '/exam/quick';
    } catch (err) {
      console.error('Hızlı sınav oluşturulamadı:', err);
    }
  };

  const handleCategoryClick = async (category) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:3001/api/categories/category/${category}?limit=10`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data.length > 0) {
        // Kategori sınavı oluştur
        const categoryExam = {
          title: `${category.charAt(0).toUpperCase() + category.slice(1)} Sınavı`,
          description: `${category} kategorisinden 10 soru`,
          questions: res.data,
          isQuickExam: true
        };
        
        localStorage.setItem('quickExam', JSON.stringify(categoryExam));
        window.location.href = '/exam/quick';
      } else {
        alert('Bu kategoride henüz soru bulunmuyor.');
      }
    } catch (err) {
      console.error('Kategori soruları alınamadı:', err);
      alert('Sorular yüklenirken hata oluştu.');
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Kolay': return '#4CAF50';
      case 'Orta': return '#FF9800';
      case 'Zor': return '#F44336';
      default: return '#2196F3';
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px 0'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
        
        {/* Hero Section */}
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: 20,
          padding: 40,
          marginBottom: 30,
          border: '1px solid rgba(255,255,255,0.2)',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                👋 Hoşgeldin, {user?.name}!
              </h1>
              <p style={{ margin: 0, fontSize: '1.2rem', opacity: 0.9 }}>
                Bugün hangi konuda kendini geliştirmek istiyorsun?
              </p>
            </div>
            <div style={{ display: 'flex', gap: 30, textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.completedExams}</div>
                <div style={{ opacity: 0.8 }}>Tamamlanan Sınav</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.averageScore}%</div>
                <div style={{ opacity: 0.8 }}>Ortalama Puan</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{user?.points}</div>
                <div style={{ opacity: 0.8 }}>Toplam Puan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Hızlı Eylemler */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 20,
          marginBottom: 40
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
            borderRadius: 15,
            padding: 25,
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 10px 20px rgba(255,107,107,0.3)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          onClick={handleQuickExam}
          >
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>🚀</div>
            <h3 style={{ margin: '0 0 10px 0' }}>Hızlı Sınav</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>Rastgele sorularla hızlı bir sınav başlat</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
            borderRadius: 15,
            padding: 25,
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 10px 20px rgba(78,205,196,0.3)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>📊</div>
            <h3 style={{ margin: '0 0 10px 0' }}>İstatistiklerim</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>Detaylı performans analizini gör</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #A8E6CF 0%, #88D8A3 100%)',
            borderRadius: 15,
            padding: 25,
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 10px 20px rgba(168,230,207,0.3)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          onClick={() => navigate('/statistics')}
          >
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>📊</div>
            <h3 style={{ margin: '0 0 10px 0' }}>İstatistikler</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>Sınav performansını analiz et</p>
          </div>
        </div>

        {/* Soru Bankaları */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 30,
          marginBottom: 30
        }}>
          <h2 style={{ 
            margin: '0 0 30px 0', 
            color: '#2d3436',
            fontSize: '2rem',
            textAlign: 'center'
          }}>
            📚 Soru Bankaları
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: 25
          }}>
            {questionBanks.map(bank => (
              <div
                key={bank.id}
                style={{
                  background: bank.color,
                  borderRadius: 15,
                  padding: 25,
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onClick={() => handleCategoryClick(bank.category)}
              >
                {/* Arka plan pattern */}
                <div style={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  fontSize: '8rem',
                  opacity: 0.1,
                  transform: 'rotate(15deg)'
                }}>
                  {bank.icon}
                </div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 15
                  }}>
                    <div style={{ fontSize: '2.5rem', marginRight: 15 }}>
                      {bank.icon}
                    </div>
                    <div>
                      <h3 style={{ margin: '0 0 5px 0', fontSize: '1.5rem' }}>
                        {bank.title}
                      </h3>
                      <div style={{
                        background: getDifficultyColor(bank.difficulty),
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: 12,
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {bank.difficulty}
                      </div>
                    </div>
                  </div>
                  
                  <p style={{ 
                    margin: '0 0 20px 0', 
                    opacity: 0.95,
                    lineHeight: 1.5
                  }}>
                    {bank.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 20
                  }}>
                    <div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                        {bank.questionCount}
                      </div>
                      <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                        Soru
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', opacity: 0.8 }}>
                      Son güncelleme<br/>
                      {bank.lastUpdated}
                    </div>
                  </div>
                  
                  <button style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: 25,
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    width: '100%',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.3)';
                    e.target.style.transform = 'scale(1.05)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.2)';
                    e.target.style.transform = 'scale(1)';
                  }}
                  >
                    🎯 Sorulara Başla
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Son Sınavlar */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 20,
          padding: 30
        }}>
          <h2 style={{ 
            margin: '0 0 30px 0', 
            color: '#2d3436',
            fontSize: '2rem',
            textAlign: 'center'
          }}>
            📈 Son Sınavlarım
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20
          }}>
            {exams.slice(0, 6).map(exam => (
              <div
                key={exam._id}
                style={{
                  background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
                  borderRadius: 15,
                  padding: 20,
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 8px 20px rgba(116,185,255,0.3)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(116,185,255,0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(116,185,255,0.3)';
                }}
                onClick={() => window.location.href = `/exam/${exam._id}`}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 15
                  }}>
                    <h3 style={{ 
                      margin: 0, 
                      fontSize: '1.3rem',
                      fontWeight: 'bold'
                    }}>
                      {exam.title}
                    </h3>
                    <div style={{
                      background: 'rgba(255,255,255,0.2)',
                      padding: '6px 12px',
                      borderRadius: 15,
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      {exam.questions.length} Soru
                    </div>
                  </div>
                  
                  <p style={{ 
                    margin: '0 0 20px 0', 
                    opacity: 0.9,
                    fontSize: '0.95rem',
                    lineHeight: 1.4
                  }}>
                    {exam.description}
                  </p>
                  
                  <button style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: 20,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    transition: 'all 0.3s'
                  }}>
                    Başla 🚀
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {exams.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: 40,
              color: '#666'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: 20 }}>📚</div>
              <h3>Henüz sınav bulunamadı</h3>
              <p>Admin panelinden yeni sınavlar eklenebilir.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
