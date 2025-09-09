import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError('');
      try {
        // Örnek: Kullanıcıya ait sınav sonuçlarını backend'den çek
        // Gerçek API'de /api/results gibi bir endpoint olmalı
        // Şimdilik dummy veriyle gösterim
        setResults([
          { examTitle: 'Genel Deneme 1', score: 8, total: 10, date: '2025-09-09' },
          { examTitle: 'Matematik Deneme', score: 6, total: 10, date: '2025-09-08' }
        ]);
      } catch (err) {
        setError('Sonuçlar yüklenemedi');
      }
      setLoading(false);
    };
    fetchResults();
  }, []);

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h3>Geçmiş Sınav Sonuçlarınız</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Sınav</th>
            <th>Puan</th>
            <th>Tarih</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr key={i}>
              <td>{r.examTitle}</td>
              <td>{r.score} / {r.total}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Results;
