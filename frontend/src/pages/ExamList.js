import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ExamList() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchExams = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3001/api/exams', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExams(res.data);
      } catch (err) {
        setError('Sınavlar yüklenemedi');
      }
      setLoading(false);
    };
    fetchExams();
  }, []);

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h3>Mevcut Sınavlar</h3>
      {exams.length === 0 ? (
        <p>Henüz sınav bulunmuyor.</p>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {exams.map(exam => (
            <div key={exam._id} style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px', background: 'white' }}>
              <h4>{exam.title}</h4>
              <p>Soru sayısı: {exam.questions.length}</p>
              <button onClick={() => navigate(`/exam/${exam._id}`)} style={{ background: '#4caf50', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                Sınava Başla
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExamList;
